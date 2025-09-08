// src/GMEWMockApp.jsx
import React, { useState, useEffect } from "react";
import "./styles.css";

// Mock data based on the images
const MOCK_WORK_ITEMS = [
  {
    confirmNumber: "44333396",
    functionType: "Cash Application",
    documentType: "Batch Checks (Compass/GF)",
    businessDate: "Mon, Aug 25 2025",
    creationDate: "2025-08-25",
    category: "Policy",
    priority: "S-Normal",
    assignedId: "y606 Sharmaa, Abhinav",
    billRunDate: "",
    transAmount: 32301,
    adminSystem: "No Admin System",
    expirationDate: "",
    currentStatus: "Indexed",
    currentReason: "Indexed",
    policyNo: "LB00843201",
    docGroupingType: "",
    docGroupingNumber: "",
    legalEntity: "",
    docGroupingDate: "",
    policyStatus: "Lockbox",
    policyName: "",
  },
  {
    confirmNumber: "44333402",
    functionType: "Cash Application",
    documentType: "Batch Checks (Compass/GF)",
    businessDate: "Mon, Aug 25 2025",
    creationDate: "2025-08-25",
    category: "Policy",
    priority: "S-Normal",
    assignedId: "y606 Sharmaa, Abhinav",
    billRunDate: "",
    transAmount: 578,
    adminSystem: "No Admin System",
    expirationDate: "",
    currentStatus: "Indexed",
    currentReason: "Indexed",
    policyNo: "LB00843201",
    docGroupingType: "",
    docGroupingNumber: "",
    legalEntity: "",
    docGroupingDate: "",
    policyStatus: "Lockbox",
    policyName: "",
  },
  {
    confirmNumber: "44333444",
    functionType: "Cash Application",
    documentType: "Batch Checks (Compass/GF)",
    businessDate: "Mon, Aug 25 2025",
    creationDate: "2025-08-25",
    category: "Policy",
    priority: "S-Normal",
    assignedId: "y606 Sharmaa, Abhinav",
    billRunDate: "",
    transAmount: 123,
    adminSystem: "No Admin System",
    expirationDate: "",
    currentStatus: "Indexed",
    currentReason: "Indexed",
    policyNo: "LB00807009",
    docGroupingType: "",
    docGroupingNumber: "",
    legalEntity: "",
    docGroupingDate: "",
    policyStatus: "Lockbox",
    policyName: "",
  },
];

const MOCK_NOTES = {
  44333396: [
    {
      date: "2025-08-26 10:15:22",
      noteType: "System Generated",
      message:
        "Prem-Vendor Abhinav Sharmaa - General Sharmaa, Abhinav has assigned this item 44333396 on 2025-08-26 as part of a bulk assign",
    },
    {
      date: "2025-08-25 16:22:10",
      noteType: "User",
      message:
        "Prem-Vendor System - Payment processing initiated for confirm 44333396",
    },
  ],
  44333402: [
    {
      date: "2025-08-26 11:30:15",
      noteType: "System Generated",
      message:
        "Prem-Vendor Abhinav Sharmaa - General Sharmaa, Abhinav has assigned this item 44333402 on 2025-08-26 as part of a bulk assign",
    },
    {
      date: "2025-08-25 14:45:33",
      noteType: "User",
      message:
        "Prem-Vendor System - Document indexed successfully for confirm 44333402",
    },
  ],
  44333444: [
    {
      date: "2025-08-26 09:37:40",
      noteType: "System Generated",
      message:
        "Prem-Vendor Abhinav Sharmaa - General Sharmaa, Abhinav has assigned this item 44333444 on 2025-08-26 as part of a bulk assign",
    },
    {
      date: "2025-08-26 09:37:40",
      noteType: "User",
      message:
        "Prem-Vendor Abhinav Sharmaa - General Assign to: Sharmaa, Abhinav - y606",
    },
    {
      date: "2025-08-25 15:38:20",
      noteType: "System Generated",
      message:
        "Prem-Vendor Vipin Chauhan - General Chauhan, Vipin has assigned this item 44333444 on 2025-08-25 as part of a bulk assign",
    },
    {
      date: "2025-08-25 15:38:20",
      noteType: "User",
      message:
        "Prem-Vendor Vipin Chauhan - General Assign to: Kannojia, Deepak - ja26",
    },
    {
      date: "2025-08-25 15:16:44",
      noteType: "System Generated",
      message:
        "Prem-Vendor Vipin Chauhan - General Chauhan, Vipin has assigned this item 44333444 on 2025-08-25 as part of a bulk assign",
    },
    {
      date: "2025-08-25 15:16:44",
      noteType: "User",
      message:
        "Prem-Vendor Vipin Chauhan - General Assign to: Deepesh, Deepesh - vo48",
    },
  ],
};

const MOCK_INVENTORY_HISTORY = {
  44333396: [
    {
      dateTime: "2025-08-25 12:20:45",
      userName: "Kumar, Raj - K234",
      queueName: "Workflow Co-ordinator / Team: Imaging Center",
      status: "Indexed / Reason: Indexed",
      errorOrigin: "",
    },
    {
      dateTime: "2025-08-25 11:45:22",
      userName: "SYSTEMID, ECFUNNEL - ECFunnel",
      queueName: "Workflow Co-ordinator / Team: System",
      status: "Create / Reason: Import Created",
      errorOrigin: "",
    },
  ],
  44333402: [
    {
      dateTime: "2025-08-25 13:10:15",
      userName: "Singh, Priya - P567",
      queueName: "Workflow Co-ordinator / Team: Imaging Center",
      status: "Indexed / Reason: Indexed",
      errorOrigin: "",
    },
    {
      dateTime: "2025-08-25 12:35:08",
      userName: "SYSTEMID, ECFUNNEL - ECFunnel",
      queueName: "Workflow Co-ordinator / Team: System",
      status: "Create / Reason: Import Created",
      errorOrigin: "",
    },
  ],
  44333444: [
    {
      dateTime: "2025-08-25 11:16:33",
      userName: "Kashyap, Deepak - J530",
      queueName: "Workflow Co-ordinator / Team: Imaging Center",
      status: "Indexed / Reason: Indexed",
      errorOrigin: "",
    },
    {
      dateTime: "2025-08-25 10:18:13",
      userName: "Chauhan, Vintika - va16",
      queueName: "Workflow Co-ordinator / Team: Imaging Center",
      status: "Indexed / Reason: Indexed",
      errorOrigin: "Chauhan, Vintika - va16",
    },
    {
      dateTime: "2025-08-25 10:04:19",
      userName: "SYSTEMID, ECFUNNEL - ECFunnel",
      queueName: "Workflow Co-ordinator / Team: System",
      status: "Create / Reason: Import Created",
      errorOrigin: "",
    },
  ],
};

// Map confirmNumber to mock PDF filenames in public/cheques
const MOCK_PDF_PATHS = {
  44333396: "/cheques/lsfOTm.pdf",
  44333402: "/cheques/MeNolF.pdf",
  44333444: "/cheques/PluzCq.pdf",
  QzbDZs: "/cheques/QzbDZs.pdf",
  sjNNor: "/cheques/sjNNor.pdf",
};

export default function GMEWMockApp() {
  const [activeMainTab, setActiveMainTab] = useState("InBasket");
  const [activeSubTab, setActiveSubTab] = useState("Inventory");
  const [selectedWorkItem, setSelectedWorkItem] = useState(null); // No default selection
  const [showSelectedNote, setShowSelectedNote] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [newNote, setNewNote] = useState("Payment applied");
  const [queue, setQueue] = useState("Prem-Vendor");
  const [filter, setFilter] = useState("Check");
  const [maxWorkItems, setMaxWorkItems] = useState(500);
  const [policyNumber, setPolicyNumber] = useState("LB00807009");
  const [participantNumber, setParticipantNumber] = useState("0000000");
  const [accountNumber, setAccountNumber] = useState("0000");
  const [memberNumber, setMemberNumber] = useState("000000200");
  const [policyHolderName, setPolicyHolderName] = useState("Lockbox");
  const [memberLastName, setMemberLastName] = useState("");
  const [memberFirstName, setMemberFirstName] = useState("");
  const [memberSSN, setMemberSSN] = useState("");
  const [miscTeam, setMiscTeam] = useState("Premium Vendor");
  const [miscStatus, setMiscStatus] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");
  const [miscReason, setMiscReason] = useState("");
  const [miscErrorOrigin, setMiscErrorOrigin] = useState("");
  const [miscTranCount] = useState(1);
  const [miscErrTranCount] = useState(0);
  const [groupingType, setGroupingType] = useState("");
  const [groupingNumber, setGroupingNumber] = useState("");
  const [expandedFolders, setExpandedFolders] = useState(new Set());
  const [isSendingOCR, setIsSendingOCR] = useState(false);
  const [ocrMessage, setOcrMessage] = useState("");

  const handleNoteClick = (note) => {
    setSelectedNote(note);
    setShowSelectedNote(true);
  };

  const closeSelectedNote = () => {
    setShowSelectedNote(false);
    setSelectedNote(null);
  };

  const addNote = () => {
    if (newNote.trim()) {
      // In a real app, this would add to the notes array
      console.log("Adding note:", newNote);
      setNewNote("");
    }
  };

  const handleSubmit = () => {
    if (activeSubTab === "Misc") {
      if (miscTeam === "Premium Vendor" && miscStatus === "Processed") {
        setSubmitMessage("Item submitted successfully.");
        console.log("Submitted with Team=Premium Vendor, Status=Processed");
      } else {
        setSubmitMessage(
          "Please set Team to 'Premium Vendor' and Status to 'Processed' before submitting."
        );
      }
    } else {
      setSubmitMessage("");
    }
  };

  const toggleFolder = (confirmNumber) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(confirmNumber)) {
      newExpanded.delete(confirmNumber);
    } else {
      newExpanded.add(confirmNumber);
    }
    setExpandedFolders(newExpanded);
  };

  const openPDF = (confirmNumber) => {
    // Create a dummy PDF content
    const pdfContent = `
      <html>
        <head><title>Confirm #: ${confirmNumber}</title></head>
        <body style="font-family: Arial, sans-serif; padding: 20px;">
          <h1>Document: Confirm # ${confirmNumber}</h1>
          <p>This is a dummy PDF document for confirm number ${confirmNumber}.</p>
          <p>Document Type: Batch Checks (Compass/GF)</p>
          <p>Function Type: Cash Application</p>
          <p>Business Date: Mon, Aug 25 2025</p>
          <p>Amount: $${
            MOCK_WORK_ITEMS.find((item) => item.confirmNumber === confirmNumber)
              ?.transAmount || "N/A"
          }</p>
          <hr>
          <p><em>This is a mock document for demonstration purposes.</em></p>
        </body>
      </html>
    `;

    const newWindow = window.open("", "_blank");
    newWindow.document.write(pdfContent);
    newWindow.document.close();
  };

  const sendToOCR = async (confirmNumber) => {
    const pdfPath = MOCK_PDF_PATHS[confirmNumber];
    if (!pdfPath) {
      setOcrMessage("❌ No mock PDF mapped for this confirm number.");
      return;
    }
    try {
      setIsSendingOCR(true);
      setOcrMessage(""); // clear old

      const response = await fetch(pdfPath);
      if (!response.ok) throw new Error("PDF not found");
      const blob = await response.blob();
      const formData = new FormData();
      formData.append(
        "file",
        new File([blob], `${confirmNumber}.pdf`, { type: "application/pdf" })
      );

      const ocrResp = await fetch("http://localhost:8000/run-ocr", {
        method: "POST",
        body: formData,
      });
      const data = await ocrResp.json();

      setIsSendingOCR(false);

      if (data.status === "success") {
        setOcrMessage("✅ Data extracted, sending to GWEW...");
        console.log("OCR Result:", data.data);
      } else {
        setOcrMessage("❌ OCR Error: " + data.message);
      }
    } catch (err) {
      setIsSendingOCR(false);
      setOcrMessage("❌ Error sending to OCR: " + err.message);
    }
  };

  return (
    <div className="gmew-app">
      {/* Browser Header Simulation */}
      <div className="browser-header">
        <div className="browser-tabs">
          <div className="tab active">Ops</div>
          <div className="tab">Workflow</div>
          <div className="tab">Mail - Premium Statements</div>
          <div className="tab">Group Premium Administrat</div>
          <div className="tab">Group Premium Administrat</div>
        </div>
        <div className="browser-url">
          gwew.us.sunlife/newworkflowExtjs/index.html
        </div>
        <div className="browser-bookmarks">
          <span className="bookmark">GWEW</span>
          <span className="bookmark">Premium Admin - 0...</span>
          <span className="bookmark">Hub</span>
          <span className="bookmark">Home</span>
          <span className="bookmark">Salesforce - Unlimit...</span>
          <span className="bookmark">A Sun Life | Applause...</span>
          <span className="bookmark">Ops</span>
          <span className="bookmark">Sun Life Group Insu...</span>
          <span className="bookmark">JIRA</span>
          <span className="bookmark">KMT updated</span>
          <span className="bookmark">All Bookmarks</span>
        </div>
      </div>

      {/* Application Header */}
      <div className="app-header">
        <div className="user-info">User: Abhinav Sharmaa (y606)</div>
        <div className="app-name">Application: Atlas</div>
      </div>

      {/* Main Navigation */}
      <div className="main-nav">
        <button
          className={`nav-btn ${
            activeMainTab === "Action Request" ? "active" : ""
          }`}
          onClick={() => setActiveMainTab("Action Request")}
        >
          Action Request
        </button>
        <button
          className={`nav-btn ${activeMainTab === "Search" ? "active" : ""}`}
          onClick={() => setActiveMainTab("Search")}
        >
          Search
        </button>
        <button
          className={`nav-btn ${activeMainTab === "InBasket" ? "active" : ""}`}
          onClick={() => setActiveMainTab("InBasket")}
        >
          InBasket
        </button>
        <button
          className={`nav-btn ${activeMainTab === "Monitors" ? "active" : ""}`}
          onClick={() => setActiveMainTab("Monitors")}
        >
          Monitors
        </button>
        <button
          className={`nav-btn ${
            activeMainTab === "Supervisor" ? "active" : ""
          }`}
          onClick={() => setActiveMainTab("Supervisor")}
        >
          Supervisor
        </button>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {activeMainTab === "InBasket" && (
          <>
            {/* Queue and Filter Section */}
            <div className="queue-filter-section">
              <div className="queue-filter-row">
                <div className="filter-group">
                  <label>Queue:</label>
                  <select
                    value={queue}
                    onChange={(e) => setQueue(e.target.value)}
                  >
                    <option>Prem-Vendor</option>
                    <option>Premium Admin QC Team</option>
                    <option>Premium Administration</option>
                    <option>Prospect User</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label>Filter:</label>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option>Check</option>
                    <option>All</option>
                    <option>Pending</option>
                  </select>
                </div>
                <div className="filter-actions">
                  <button className="btn-secondary">Edit Filters</button>
                  <div className="confirm-input">
                    <label>Confirm #:</label>
                    <input type="text" placeholder="Enter confirm number" />
                  </div>
                  <button className="btn-secondary">Create Thread</button>
                  <button className="btn-primary">Accept work</button>
                </div>
              </div>
            </div>

            {/* Bulk Item Processing */}
            <div className="bulk-processing">
              <h3>Bulk Item Processing</h3>
              <div className="bulk-controls">
                <div className="control-group">
                  <label>Max Number of Work Items To Return:</label>
                  <select
                    value={maxWorkItems}
                    onChange={(e) => setMaxWorkItems(e.target.value)}
                  >
                    <option>100</option>
                    <option>250</option>
                    <option>500</option>
                    <option>1000</option>
                  </select>
                </div>
                <div className="bulk-actions">
                  <button className="btn-primary">Query</button>
                  <button className="btn-secondary">Advanced Sort</button>
                </div>
              </div>
            </div>

            {/* Work Items Table */}
            <div className="work-items-table">
              <table>
                <thead>
                  <tr>
                    <th>Confirm #</th>
                    <th>Function Type</th>
                    <th>Document Type</th>
                    <th>Business Date</th>
                    <th>Creation Date</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Assigned ID</th>
                    <th>Bill Run Date</th>
                    <th>Trans $ Amt</th>
                    <th>Admin System</th>
                    <th>Expiration Date</th>
                    <th>Current Status</th>
                    <th>Current Reason</th>
                    <th>Policy No</th>
                    <th>Doc Grouping Type</th>
                    <th>Doc Grouping Number</th>
                    <th>Legal Entity</th>
                    <th>Doc Grouping Date</th>
                    <th>Policy Status</th>
                    <th>Policy Na</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_WORK_ITEMS.map((item, index) => (
                    <tr
                      key={item.confirmNumber}
                      className={
                        selectedWorkItem?.confirmNumber === item.confirmNumber
                          ? "selected"
                          : ""
                      }
                      onClick={() => {
                        setSelectedWorkItem(item);
                        // Reset to default tab when selecting a new item
                        setActiveSubTab("Inventory");
                      }}
                      style={{ cursor: "pointer" }}
                    >
                      <td>{item.confirmNumber}</td>
                      <td>{item.functionType}</td>
                      <td>{item.documentType}</td>
                      <td>{item.businessDate}</td>
                      <td>{item.creationDate}</td>
                      <td>{item.category}</td>
                      <td>{item.priority}</td>
                      <td>{item.assignedId}</td>
                      <td>{item.billRunDate}</td>
                      <td>${item.transAmount.toLocaleString()}</td>
                      <td>{item.adminSystem}</td>
                      <td>{item.expirationDate}</td>
                      <td>{item.currentStatus}</td>
                      <td>{item.currentReason}</td>
                      <td>{item.policyNo}</td>
                      <td>{item.docGroupingType}</td>
                      <td>{item.docGroupingNumber}</td>
                      <td>{item.legalEntity}</td>
                      <td>{item.docGroupingDate}</td>
                      <td>{item.policyStatus}</td>
                      <td>{item.policyName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination and Status */}
            <div className="table-footer">
              <div className="pagination">
                <span>Page 1 of 1</span>
                <div className="pagination-arrows">
                  <button disabled>‹</button>
                  <button disabled>›</button>
                </div>
              </div>
              <div className="record-count">Displaying 1 to 3 of 3 records</div>
            </div>

            {/* Status Bar */}
            <div className="status-bar">
              3 filtered item(s) at last refresh in Prem-Vendor Queue
              <div className="status-actions">
                <button className="btn-secondary">Item totals</button>
                <button className="btn-secondary">Select Item</button>
              </div>
            </div>
          </>
        )}

        {/* Work Item Detail Section - Only show when a row is actually selected */}
        {selectedWorkItem && (
          <div className="work-item-detail">
            <h3>
              Work Item Detail - Confirm # {selectedWorkItem.confirmNumber}
            </h3>
            <div className="detail-grid">
              <div className="detail-column">
                <div className="detail-field">
                  <label>Function Type:</label>
                  <select value={selectedWorkItem.functionType} readOnly>
                    <option>Cash Application</option>
                  </select>
                </div>
                <div className="detail-field">
                  <label>Document Type:</label>
                  <select value={selectedWorkItem.documentType} readOnly>
                    <option>Batch Checks (Compass/GF)</option>
                  </select>
                </div>
                <div className="detail-field">
                  <label>Trans $ Amount:</label>
                  <input
                    type="text"
                    value={selectedWorkItem.transAmount}
                    readOnly
                  />
                </div>
                <div className="detail-field">
                  <label>Confirm Number:</label>
                  <div className="input-with-button">
                    <input
                      type="text"
                      value={selectedWorkItem.confirmNumber}
                      readOnly
                    />
                    <button className="btn-secondary">Search</button>
                  </div>
                </div>
              </div>
              <div className="detail-column">
                <div className="detail-field">
                  <label>Priority:</label>
                  <select value="5 - Normal" readOnly>
                    <option>5 - Normal</option>
                  </select>
                </div>
                <div className="detail-field">
                  <label>Business Date:</label>
                  <input type="text" value="08/25/2025" readOnly />
                </div>
                <div className="detail-field">
                  <label>Queue:</label>
                  <input type="text" value="Prem-Vendor" readOnly />
                </div>
                <div className="detail-field">
                  <label>Control Number:</label>
                  <div className="input-with-button">
                    <input type="text" placeholder="" />
                    <button className="btn-secondary">Search</button>
                  </div>
                </div>
              </div>
              <div className="detail-column">
                <div className="detail-field">
                  <label>Last Queue:</label>
                  <span>Workflow Co-ordinator</span>
                </div>
                <div className="detail-field">
                  <label>Age:</label>
                  <span>2</span>
                </div>
                <div className="detail-field">
                  <label>Item Opened At:</label>
                  <span>07:37 PM</span>
                </div>
                <div className="detail-field">
                  <label>Elapsed Time:</label>
                  <span>0h 2m 52s</span>
                </div>
                <div className="detail-field">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      defaultChecked={activeSubTab === "Inventory"}
                    />
                    X-Ray
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" />
                    Secured
                  </label>
                </div>
              </div>
            </div>

            {/* Sub Tabs */}
            <div className="sub-tabs">
              <button
                className={`sub-tab ${
                  activeSubTab === "Inventory" ? "active" : ""
                }`}
                onClick={() => setActiveSubTab("Inventory")}
              >
                Inventory
              </button>
              <button
                className={`sub-tab ${
                  activeSubTab === "Index" ? "active" : ""
                }`}
                onClick={() => setActiveSubTab("Index")}
              >
                Index
              </button>
              <button
                className={`sub-tab ${
                  activeSubTab === "Notes" ? "active" : ""
                }`}
                onClick={() => setActiveSubTab("Notes")}
              >
                Notes
              </button>
              <button
                className={`sub-tab ${activeSubTab === "Misc" ? "active" : ""}`}
                onClick={() => setActiveSubTab("Misc")}
              >
                Misc.
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              {activeSubTab === "Inventory" && selectedWorkItem && (
                <div className="inventory-content">
                  <div className="file-explorer">
                    <div className="explorer-header">
                      <span className="explorer-title">📁 Documents</span>
                    </div>
                    <div className="directory-list">
                      {(() => {
                        const item = selectedWorkItem;
                        const date = new Date(item.creationDate);
                        const formattedDate = date.toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        });
                        const formattedTime = date.toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        });
                        const folderName = `${item.confirmNumber} - ${formattedDate} ${formattedTime}`;
                        const isExpanded = expandedFolders.has(
                          item.confirmNumber
                        );

                        return (
                          <div>
                            <div
                              className="directory-item"
                              onClick={() => toggleFolder(item.confirmNumber)}
                            >
                              <div className="item-icon">📁</div>
                              <div className="item-name">{folderName}</div>
                              <div
                                className={`item-arrow ${
                                  isExpanded ? "expanded" : ""
                                }`}
                              >
                                {isExpanded ? "▼" : "▶"}
                              </div>
                            </div>
                            {isExpanded && (
                              <div className="folder-contents">
                                <div
                                  className="pdf-file"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openPDF(item.confirmNumber);
                                  }}
                                >
                                  <div className="item-icon">📄</div>
                                  <div className="item-name">
                                    Confirm #: {item.confirmNumber}.pdf
                                  </div>
                                </div>
                                <div className="send-to-ocr-section">
                                  <button
                                    className="btn-primary send-to-ocr-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      sendToOCR(item.confirmNumber);
                                    }}
                                  >
                                    Extract Data
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              )}

              {activeSubTab === "Index" && (
                <div className="index-content">
                  <div className="index-fields">
                    <div className="field-row">
                      <div className="field-group">
                        <label>Category:</label>
                        <select defaultValue="Policy Participant Account">
                          <option>Policy Participant Account</option>
                        </select>
                      </div>
                      <div className="field-group">
                        <button className="btn-secondary">Find</button>
                        <button className="btn-secondary">Clear</button>
                        <button className="btn-secondary">Add</button>
                        <button className="btn-secondary">Update</button>
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-group">
                        <label>Policy Number:</label>
                        <input
                          type="text"
                          value={selectedWorkItem?.policyNo || policyNumber}
                          onChange={(e) => setPolicyNumber(e.target.value)}
                        />
                      </div>
                      <div className="field-group">
                        <label>Participant Number:</label>
                        <input
                          type="text"
                          value={participantNumber}
                          onChange={(e) => setParticipantNumber(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-group">
                        <label>Account Number:</label>
                        <input
                          type="text"
                          value={accountNumber}
                          onChange={(e) => setAccountNumber(e.target.value)}
                        />
                      </div>
                      <div className="field-group">
                        <label>Member Number:</label>
                        <input
                          type="text"
                          value={memberNumber}
                          onChange={(e) => setMemberNumber(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-group">
                        <label>PolicyHolder Name:</label>
                        <input
                          type="text"
                          value={policyHolderName}
                          onChange={(e) => setPolicyHolderName(e.target.value)}
                        />
                      </div>
                      <div className="field-group">
                        <label>Member Last Name:</label>
                        <input
                          type="text"
                          value={memberLastName}
                          onChange={(e) => setMemberLastName(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-group">
                        <label>Member First Name:</label>
                        <input
                          type="text"
                          value={memberFirstName}
                          onChange={(e) => setMemberFirstName(e.target.value)}
                        />
                      </div>
                      <div className="field-group">
                        <label>Member SSN:</label>
                        <input
                          type="text"
                          value={memberSSN}
                          onChange={(e) => setMemberSSN(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSubTab === "Notes" && (
                <div className="notes-content">
                  <div className="notes-panels">
                    <div className="notes-left-panel">
                      <h4>Notes</h4>
                      <div className="notes-filters">
                        <div className="filter-group">
                          <label>Reason:</label>
                          <select>
                            <option></option>
                          </select>
                        </div>
                        <div className="filter-group">
                          <label>Note Type:</label>
                          <select defaultValue="All">
                            <option>All</option>
                            <option>System Generated</option>
                            <option>User</option>
                          </select>
                        </div>
                        <button className="btn-secondary">Reset</button>
                      </div>
                      <div className="notes-list">
                        {(MOCK_NOTES[selectedWorkItem.confirmNumber] || []).map(
                          (note, index) => (
                            <div
                              key={index}
                              className="note-entry"
                              onClick={() => handleNoteClick(note)}
                            >
                              <div className="note-header">
                                <span className="note-date">{note.date}</span>
                                <span
                                  className={`note-type ${
                                    note.noteType === "System Generated"
                                      ? "system"
                                      : "user"
                                  }`}
                                >
                                  {note.noteType}
                                </span>
                              </div>
                              <div className="note-message">{note.message}</div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                    <div className="notes-right-panel">
                      <h4>Add Note</h4>
                      <textarea
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        placeholder="Enter your note here..."
                      />
                      <button className="btn-primary" onClick={addNote}>
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeSubTab === "Misc" && (
                <div className="misc-content">
                  <div className="misc-fields">
                    <div className="field-row">
                      <div className="field-group">
                        <label>Team:</label>
                        <select
                          value={miscTeam}
                          onChange={(e) => setMiscTeam(e.target.value)}
                        >
                          <option>Premium Admin QC Team</option>
                          <option>Premium Administration</option>
                          <option>Premium Vendor</option>
                          <option>Prospect User</option>
                        </select>
                      </div>
                      <div className="field-group">
                        <label>Status:</label>
                        <select
                          value={miscStatus}
                          onChange={(e) => {
                            const next = e.target.value;
                            setMiscStatus(next);
                            setMiscReason(next || "");
                          }}
                        >
                          <option></option>
                          <option>ISO</option>
                          <option>MGO</option>
                          <option>NIGO</option>
                          <option>Processed</option>
                          <option>QC Correction</option>
                          <option>Returned</option>
                          <option>Unapplied</option>
                        </select>
                      </div>
                      <div className="field-group">
                        <label>Reason:</label>
                        <input type="text" value={miscReason} readOnly />
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-group">
                        <label>Tran Count:</label>
                        <input type="text" value={miscTranCount} readOnly />
                      </div>
                      <div className="field-group">
                        <label>Err Tran Count:</label>
                        <input type="text" value={miscErrTranCount} readOnly />
                      </div>
                      <div className="field-group">
                        <label>Error Origin:</label>
                        <input
                          type="text"
                          value={miscErrorOrigin}
                          onChange={(e) => setMiscErrorOrigin(e.target.value)}
                        />
                      </div>
                      <button className="btn-secondary">Add More</button>
                    </div>

                    <div className="inventory-history">
                      <h4>History</h4>
                      <table className="history-table">
                        <thead>
                          <tr>
                            <th>Date/Time</th>
                            <th>Message</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(
                            MOCK_INVENTORY_HISTORY[
                              selectedWorkItem.confirmNumber
                            ] || []
                          ).map((entry, i) => (
                            <tr key={i}>
                              <td>{entry.dateTime}</td>
                              <td>{`User Name: ${
                                entry.userName
                              } | Queue Name: ${entry.queueName} | Status: ${
                                entry.status
                              } | Error Origin: ${
                                entry.errorOrigin || "N/A"
                              }`}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="document-grouping">
                      <h4>Document Grouping</h4>
                      <div className="field-row">
                        <div className="field-group">
                          <label>Grouping Type:</label>
                          <select
                            value={groupingType}
                            onChange={(e) => setGroupingType(e.target.value)}
                          >
                            <option></option>
                            <option>Invoice</option>
                            <option>Deposit</option>
                            <option>Batch</option>
                          </select>
                        </div>
                        <div className="field-group">
                          <label>Grouping Number:</label>
                          <input
                            type="text"
                            value={groupingNumber}
                            onChange={(e) => setGroupingNumber(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                    {submitMessage && (
                      <div className="field-row">
                        <div className="field-group">
                          <span>{submitMessage}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons Footer */}
        <div className="action-footer">
          <button className="btn-secondary">Cancel</button>
          <button className="btn-secondary">Model Work Item</button>
          <button className="btn-secondary">Clear</button>
          <button className="btn-secondary">Return</button>
          <button className="btn-secondary" onClick={handleSubmit}>
            Submit
          </button>
          <button className="btn-secondary">Route To</button>
          <button className="btn-secondary">Assign To</button>
          <button className="btn-secondary">Terminate</button>
          <button className="btn-secondary">Save and Keep</button>
        </div>
      </div>

      {/* Selected Note Popup */}
      {showSelectedNote && selectedNote && (
        <div className="selected-note-overlay" onClick={closeSelectedNote}>
          <div
            className="selected-note-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Selected Note</h3>
            <div className="note-details">
              <div>
                <strong>Date:</strong> {selectedNote.date}
              </div>
              <div>
                <strong>Note Type:</strong> {selectedNote.noteType}
              </div>
              <div>
                <strong>Message:</strong> {selectedNote.message}
              </div>
            </div>
            <button className="btn-primary" onClick={closeSelectedNote}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* OCR Loading Overlay */}
      {(isSendingOCR || ocrMessage) && (
        <div className="ocr-loading-overlay">
          <div className="ocr-loading-popup">
            {isSendingOCR && (
              <>
                <div className="spinner"></div>
                <span>Extracting the data from PDF... Please wait ⏳</span>
              </>
            )}
            {!isSendingOCR && ocrMessage && <span>{ocrMessage}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
