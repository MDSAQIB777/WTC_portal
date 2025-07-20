                        /**Training Perios made by Harsh Singh */
/*Updated by Ayush Pal */
import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/CertificateTp.css";
import logo from "../assets/northern_logo.jpeg";

const CertificateTp = () => {
  const certRef = useRef();

  const [data, setData] = useState({
    issueDate: "",
    address: "",
    referenceNo: "",
    subjectLine: "",
  });

  const [apprentices, setApprentices] = useState([]);
  const [newApprentice, setNewApprentice] = useState({
    name: "",
    serialNo: "",
    tradeName: "",
    fromDate: "",
    toDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNewApprenticeChange = (e) => {
    const { name, value } = e.target;
    setNewApprentice((prev) => ({ ...prev, [name]: value }));
  };

  const addApprentice = () => {
    if (!newApprentice.name.trim()) return;
    setApprentices((prev) => [...prev, newApprentice]);
    setNewApprentice({
      name: "",
      serialNo: "",
      tradeName: "",
      fromDate: "",
      toDate: "",
    });
  };

  const removeApprentice = (index) => {
    const updated = apprentices.filter((_, idx) => idx !== index);
    setApprentices(updated);
  };

  const generatePDF = async () => {
    if (!certRef.current) return;
    const canvas = await html2canvas(certRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("portrait", "pt", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Certificate_${data.address || "unknown"}.pdf`);
  };
 
  return (
    <div className="certificate-tp-container">
      {/* FORM SECTION */}
      <div className="certificate-tp-form-section">
        <h2>Training Period Details</h2>
        
        <div className="certificate-tp-input-group">
          <label>Issue Date</label>
          <input
            type="date"
            name="issueDate"
            value={data.issueDate}
            onChange={handleChange}
          />
        </div>
        
        <div className="certificate-tp-input-group">
          <label>Address</label>
          <textarea
            id="textarea"
            name="address"
            value={data.address}
            onChange={handleChange}
          />
        </div>
        
        <div className="certificate-tp-input-group">
          <label>Reference No.</label>
          <input
            type="text"
            name="referenceNo"
            value={data.referenceNo}
            onChange={handleChange}
          />
        </div>
        
        <div className="certificate-tp-input-group">
          <label>Subject</label>
          <input
            type="text"
            name="subjectLine"
            value={data.subjectLine}
            onChange={handleChange}
          />
        </div>

        <h3>Apprentices</h3>
        
        <div className="certificate-tp-input-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={newApprentice.name}
            onChange={handleNewApprenticeChange}
          />
        </div>
        
        <div className="certificate-tp-input-group">
          <label>T. No.</label>
          <input
            type="text"
            name="serialNo"
            value={newApprentice.serialNo}
            onChange={handleNewApprenticeChange}
          />
        </div>
        
        <div className="certificate-tp-input-group">
          <label>Trade Name</label>
          <input
            type="text"
            name="tradeName"
            value={newApprentice.tradeName}
            onChange={handleNewApprenticeChange}
          />
        </div>
        
        <div className="certificate-tp-input-group">
          <label>From Date</label>
          <input
            type="date"
            name="fromDate"
            value={newApprentice.fromDate}
            onChange={handleNewApprenticeChange}
          />
        </div>
        
        <div className="certificate-tp-input-group">
          <label>To Date</label>
          <input
            type="date"
            name="toDate"
            value={newApprentice.toDate}
            onChange={handleNewApprenticeChange}
          />
        </div>

        <button 
          className="certificate-tp-add-btn" 
          onClick={addApprentice}
        >
          Add Apprentice
        </button>

        <div className="certificate-tp-apprentice-list">
          {apprentices.map((app, idx) => (
            <div key={idx} className="certificate-tp-apprentice-item">
              <span>{app.name || 'New Apprentice'}</span>
              <button 
                id="certificate-tp-remove-btn"
                onClick={() => removeApprentice(idx)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <button 
          className="certificate-tp-generate-btn"
          onClick={generatePDF}
        >
          Generate Certificate PDF
        </button>
      </div>

      {/* CERTIFICATE PREVIEW */}
      <div className="certificate-tp-preview" ref={certRef}>
        <div className="certificate-tp-letter-header">
          <div className="certificate-tp-logo-area">
            <img src={logo} alt="Northern Railway Logo" />
          </div>
          <div className="certificate-tp-center-title">NORTHERN RAILWAY</div>
          <div className="certificate-tp-right-header">
            Office of the Director<br />
            <strong>Supervisors' Training Centre</strong><br />
            Northern Railway<br />
            Charbagh, Lucknow  226005
          </div>
        </div>

        <hr className="certificate-tp-separator" />

        <div className="certificate-tp-letter-info">
          <span><strong>No.</strong> {data.referenceNo || "STC/CG/16"}</span>
          <span className="certificate-tp-date">
            <strong>DATE:</strong>{" "}
            {data.issueDate
              ? new Date(data.issueDate).toLocaleDateString("en-GB")
              : "XX/XX/XXXX"}
          </span>
        </div>

        <div className="certificate-tp-letter-body">
          <p className="certificate-tp-address">
            {data.address ? (
              <>
                {data.address.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    <br />
                  </React.Fragment>
                ))}
              </>
            ) : (
              <>
                XXXXXX<br />
                XXXXXX<br />
                XXXXXX
              </>
            )}
          </p>

          <p className="certificate-tp-subject">
            <strong>
              Sub: Practical Training of{" "}
              <span>{data.subjectLine || "C.G. Apprentices"}</span> on Shop Floor/Job Training.
            </strong>
          </p>

          <p className="certificate-tp-intro">
            Undernoted{" "}
            <strong>{data.subjectLine || "CG Apprentices"}</strong>{" "}
            are directed to you for trade related on job Practical Training for the
            period mentioned against them. Please send their attendance to this office on 14<sup>th</sup> of every month
            during training and arrange to spare them after completion of the training period.
          </p>

          <table className="certificate-tp-table">
            <thead>
              <tr>
                <th>S.N.</th>
                <th>NAME/ Sh./Km/Smt.</th>
                <th>T.No.</th>
                <th>TRADE</th>
                <th>FROM</th>
                <th>TO</th>
              </tr>
            </thead>
            <tbody>
              {apprentices.length > 0 ? (
                apprentices.map((app, idx) => (
                  <tr key={idx}>
                    <td>{idx + 1}.</td>
                    <td>{app.name || "________"}</td>
                    <td>{app.serialNo || "________"}</td>
                    <td>{app.tradeName || "________"}</td>
                    <td>{app.fromDate || "________"}</td>
                    <td>{app.toDate || "________"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td>1.</td>
                  <td>________</td>
                  <td>________</td>
                  <td>________</td>
                  <td>________</td>
                  <td>________</td>
                </tr>
              )}
            </tbody>
          </table>

          <p className="certificate-tp-approval">
            This has approval of the competent authority.
          </p>

          <div className="certificate-tp-signature">
            <div>
              <strong>For Director</strong>
            </div>
          </div>

          <p className="certificate-tp-copy-note">
            <strong>Copy to:</strong> Ch. OS/Time Office/ STC for n/action please.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CertificateTp;