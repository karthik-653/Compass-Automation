import fitz  # PyMuPDF
from PIL import Image, ImageOps, ImageFilter
import numpy as np
import easyocr
import pytesseract
import re
import json
import os
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import uvicorn

# ---------------------- CONFIG ----------------------
OCR_LANGUAGES = ['en']
DPI = 300
USE_TESSERACT = False
ALLOWLIST = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz/-. "
# ----------------------------------------------------


def pdf_to_images(pdf_path, dpi=DPI):
    doc = fitz.open(pdf_path)
    images = []
    for page_num in range(len(doc)):
        page = doc[page_num]
        pix = page.get_pixmap(dpi=dpi)
        img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
        images.append(img)
    return images


def preprocess_image(img):
    img = img.convert("L")
    img = ImageOps.autocontrast(img)
    img = img.filter(ImageFilter.SHARPEN)
    return img


def ocr_easyocr(img, allowlist=ALLOWLIST):
    reader = easyocr.Reader(OCR_LANGUAGES, gpu=False)
    img_np = np.array(img)
    return reader.readtext(img_np, detail=0, allowlist=allowlist)


def ocr_tesseract(img):
    return pytesseract.image_to_string(
        img, lang='eng',
        config=f'-c tessedit_char_whitelist={ALLOWLIST} --psm 6'
    )

# --- helper for billing only ---
def normalize_amount(raw: str):
    """
    Normalize OCR amount strings for billing only.
    Fixes common OCR errors:
      - "5 341.87" -> "341.87"
      - "S89.34" or "$89.34" -> "89.34"
    Keeps real numbers like "554" intact.
    """
    if not raw:
        return None
    s = raw.strip()

    # remove hidden unicode spaces
    s = re.sub(r'[\u200b\u200c\u200d\u00A0]', '', s)

    # "5 341.87" or "S 341.87" or "$ 341.87"
    s = re.sub(r'^[5S\$]\s+(?=\d)', '', s)

    # "S89.34" or "$89.34"
    s = re.sub(r'^[S\$](?=\d)', '', s, flags=re.IGNORECASE)

    # remove commas and inner spaces (thousand separators)
    s = s.replace(',', '')
    s = re.sub(r'\s+', '', s)

    # extract a number
    m = re.search(r'\d+(?:\.\d{2})?', s)
    if not m:
        return None
    return m.group(0)


def extract_text_from_pdf(pdf_path):
    images = pdf_to_images(pdf_path)
    all_text = []
    for img in images:
        img_preprocessed = preprocess_image(img)
        if USE_TESSERACT:
            text = ocr_tesseract(img_preprocessed)
            text = [line.strip() for line in text.splitlines() if line.strip()]
        else:
            text = ocr_easyocr(img_preprocessed)
        all_text.extend(text)

    seen, final_text = set(), []
    for line in all_text:
        if line not in seen:
            seen.add(line)
            final_text.append(line)
    return final_text


def extract_fields(text_lines):
    # Combine text for some regex searches
    joined_text = " ".join(text_lines)

    # --- Policy No ---
    policyno_match = re.search(r"\b\d{6,7}-\d{4}\b", joined_text)
    policyno = policyno_match.group(0) if policyno_match else None
    scheme = policyno.split("-")[0][:6] if policyno else None

    # --- Batch No ---
    batch_match = re.search(r"Batch\s*[:\-]?\s*(\d{3,})", joined_text, re.IGNORECASE)
    batchno = batch_match.group(1) if batch_match else None

    # --- Initialize ---
    chequeno = None
    billing = None
    groupname = None
    company = None

    # Normalize lines for easier matching
    lines = [line.strip().replace("\n"," ") for line in text_lines]

    for i, line in enumerate(lines):
        # --- Check Number ---
        if not chequeno and re.search(r"Check\s*Number", line, re.IGNORECASE):
            # next line might contain number
            if i+1 < len(lines):
                match = re.search(r"\d{4,12}", lines[i+1])
                if match:
                    chequeno = match.group(0)
            # also try same line
            if not chequeno:
                match = re.search(r"Check\s*Number\s*[:\-]?\s*(\d{4,12})", line, re.IGNORECASE)
                if match:
                    chequeno = match.group(1)

        if not billing and re.search(r"(BillingAmount|Reported Amount)", line, re.IGNORECASE):
            # next line
            if i+1 < len(lines):
                candidate = lines[i+1].strip()
                normalized = normalize_amount(candidate)
                if normalized:
                    billing = normalized
            # same line
            if not billing:
                match = re.search(r"(BillingAmount|Reported Amount)\s*[:\-]?\s*(.+)", line, re.IGNORECASE)
                if match:
                    candidate = match.group(2)
                    normalized = normalize_amount(candidate)
                    if normalized:
                        billing = normalized

        # --- Group Name ---
        if not groupname and re.search(r"Group\s*Name", line, re.IGNORECASE):
            if i+1 < len(lines):
                groupname = lines[i+1].strip()
            else:
                match = re.search(r"Group\s*Name\s*[:\-]?\s*(.+)", line, re.IGNORECASE)
                if match:
                    groupname = match.group(1).strip()

        # --- Company from Envelope / CheckImage ---
        if not company and re.search(r"(Envelope|CheckImage)", line, re.IGNORECASE):
            if i+1 < len(lines):
                possible = re.findall(r"[A-Z]{3,}", lines[i+1])
                if possible:
                    company = possible[0]

    # fallback for company
    if not company:
        for line in lines:
            if line.isupper() and len(line) > 2:
                company = line
                break

    return {
        "scheme": scheme,
        "policyno": policyno,
        "chequeno": chequeno,
        "Batchno": batchno,
        "Groupname": groupname,
        "BillingAmount": billing,
        "company": company
    }

# ---------------------- API ----------------------
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Or specify your frontend URL, e.g. ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/run-ocr")
async def run_ocr(file: UploadFile = File(...)):
    # Save uploaded file to a temp location
    temp_path = f"/tmp/{file.filename}"
    with open(temp_path, "wb") as f:
        f.write(await file.read())

    try:
        text_lines = extract_text_from_pdf(temp_path)
        result = extract_fields(text_lines)

        # --- DEBUG: print full OCR text and extracted JSON ---
        print("\n=== FULL OCR TEXT ===")
        for line in text_lines:
            print(line)
        print("\n=== EXTRACTED FIELDS JSON ===")
        print(json.dumps(result, indent=4))

        os.remove(temp_path)

        return {
            "status": "success",
            "data": result,
            "full_text": text_lines  # also send full OCR text to frontend if needed
        }
    except Exception as e:
        if os.path.exists(temp_path):
            os.remove(temp_path)
        print(f"OCR Error: {str(e)}")
        return {"status": "error", "message": str(e)}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
