import re
import pandas as pd
from transformers import pipeline
from tqdm import tqdm  # for progress bar

# ------------------------ CONFIG ------------------------
CHAT_FILE = "/Users/karthikeyan/Documents/MyCode/Python code/OCR/_chat 2.txt"  # Path to your exported WhatsApp chat
MODEL_NAME = "j-hartmann/emotion-english-distilroberta-base"
# --------------------------------------------------------

# 1. Load chat
with open(CHAT_FILE, "r", encoding="utf-8") as f:
    lines = f.readlines()

# 2. Extract messages (updated regex for your format)
pattern = r"\[(\d{2}/\d{2}/\d{2}), (\d{1,2}:\d{2}:\d{2}\s?[APMapm]{0,2})\] (.*?): (.*)"
data = []

for line in lines:
    match = re.match(pattern, line)
    if match:
        date, time, sender, message = match.groups()
        data.append({"date": date, "time": time, "sender": sender, "message": message})

df = pd.DataFrame(data)
print(f"Total messages to analyze: {len(df)}")

# 3. Initialize Hugging Face emotion pipeline
classifier = pipeline("text-classification", model=MODEL_NAME, return_all_scores=True)

# 4. Analyze emotions with progress bar
emotions = []
scores = []

for msg in tqdm(df['message'], desc="Analyzing messages", unit="msg"):
    results = classifier(msg)
    top = max(results[0], key=lambda x: x['score'])
    emotions.append(top['label'])
    scores.append(top['score'])

df['emotion'] = emotions
df['score'] = scores

# 5. Summary
summary = df['emotion'].value_counts()
print("\nEmotion Summary:\n", summary)

# 6. Top 5 messages with strongest confidence
print("\nTop 5 messages with strongest confidence:")
print(df.sort_values("score", ascending=False).head(5)[["sender","message","emotion","score"]])

# 7. Visualization
import matplotlib.pyplot as plt
colors = {
    "joy": "gold", "love": "pink", "anger": "red", 
    "sadness": "blue", "fear": "purple", "surprise": "orange", "neutral":"gray"
}
df['emotion'].value_counts().plot(kind="bar", color=[colors[i] for i in df['emotion'].value_counts().index])
plt.title("Emotion Distribution in Chat")
plt.xlabel("Emotion")
plt.ylabel("Number of Messages")
plt.show()
