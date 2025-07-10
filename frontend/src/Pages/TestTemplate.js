/* Test Template   By -Muklendra Pratap Rao */

import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/TestTemplate.css";

const TestTemplate = () => {
  const letterRef = useRef();

  const [formData, setFormData] = useState({
    date: "",
    serialNo: "",
    ticketNo: "",
    name: "",
    trade: "",
  });

  const demoData = {
    TKT1001: {
      serialNo: "CB/2025/001",
      name: "राहुल कुमार",
      trade: "Electrician",
      date: "2025-07-10",
    },
    TKT1002: {
      serialNo: "CB/2025/002",
      name: "सीमा वर्मा",
      trade: "Welder",
      date: "2025-07-11",
    },
    TKT1003: {
      serialNo: "CB/2025/003",
      name: "अजय यादव",
      trade: "Fitter",
      date: "2025-07-12",
    },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFetch = () => {
    const ticket = formData.ticketNo.trim();
    if (demoData[ticket]) {
      setFormData((prev) => ({
        ...prev,
        ...demoData[ticket],
        ticketNo: ticket,
      }));
    } else {
      alert("Ticket number not found.");
    }
  };

  const generatePDF = async () => {
    const canvas = await html2canvas(letterRef.current, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "pt", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Letter_${formData.ticketNo}.pdf`);
  };

  // ✅ Format date from "YYYY-MM-DD" → "DD-MM-YYYY"
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="test-template-layout">
      {/* === Left Form === */}
      <div className="form-section">
        <h2>Fill Details</h2>

        {/* Ticket No + Fetch */}
        <div className="form-group ticket-fetch">
          <label>टिकट नंबर (Ticket No)</label>
          <div className="ticket-row">
            <input
              type="text"
              name="ticketNo"
              value={formData.ticketNo}
              onChange={handleChange}
              placeholder="e.g. TKT1001"
            />
          </div>
          <button onClick={handleFetch}>Fetch</button>
        </div>

        {/* Other fields */}
        {[
          { label: "दिनांक (Today)", name: "date", type: "date" },
          { label: "दिनांक (Interview)", name: "date", type: "date" },
          { label: "दिनांक (Return)", name: "date", type: "date" },
          { label: "क्रमांक (Serial No)", name: "serialNo" },
          { label: "नाम (Name)", name: "name" },
          { label: "ट्रेड (Trade)", name: "trade" },
        ].map((field) => (
          <div className="form-group" key={field.name}>
            <label>{field.label}</label>
            <input
              type={field.type || "text"}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
            />
          </div>
        ))}

        <button onClick={generatePDF}>Generate</button>
      </div>

      {/* === Right Letter === */}
      <div className="test-template" ref={letterRef}>
        <h2 className="center title">
          पर्यवेक्षक प्रशिक्षण केंद्र , उ.रे., चारबाग , लखनऊ
        </h2>

        <div className="template-meta">
          <span>सं.: {formData.serialNo || "xxxx"}</span>
          <span>दिनांक: {formatDate(formData.date) || "xxxxx"}</span>
        </div>

        <div className="template-address">
          <div>xxxxx</div>
          <div>xxxxx,</div>
          <div>xxxxx</div>
        </div>

        <p className="subject-line">
          <span className="subject">विषय:</span>
          <span className="subject-sub">
            {" "}
            प्रयोगात्मक परीक्षा एवं फाइनल इंटरव्यू के सम्बन्ध में ।
          </span>
        </p>

        <p className="template-body">
          उपरोक्त विषय में अधोलिखित सी.जी. प्रशिक्षु / प्रशिक्षुओं की
          प्रयोगात्मक परीक्षा आपके अधीन सम्पादित होनी है तथा इनका फाइनल इंटरव्यू
          संबन्धित अधिकारी द्वारा लिया जाना है।<br />
          निम्नांकित प्रशिक्षु को दिनांक{" "}
          {formatDate(formData.date) || "xxxxx"} से आपके अधीन प्रयोगात्मक परीक्षा
          तथा फाइनल इंटरव्यू के लिए भेजा जा रहा है।<br />
          अतः निम्न सी.जी.प्रशिक्षु / प्रशिक्षुओं का प्रयोगात्मक परीक्षा तथा
          फाइनल इंटरव्यू सम्पादित कराकर परीक्षा परिणाम सील बंद लिफाफे में इस
          कार्यालय दिनांक {formatDate(formData.date) || "xxxxx"} तक को भेजने का
          कष्ट करें।
        </p>

        <table className="template-table">
          <thead>
            <tr>
              <th>क्र.सं.</th>
              <th>नाम/ श्री/ श्रीमती/ कु.</th>
              <th>टि.नं.</th>
              <th>ट्रेड</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1.</td>
              <td>{formData.name || "xxxxxx"}</td>
              <td>{formData.ticketNo || "xxxxx"}</td>
              <td>{formData.trade || "xxxxxx"}</td>
            </tr>
          </tbody>
        </table>

        <p className="template-body">
          इस हेतु सक्षम अधिकारी का अनुमोदन प्राप्त है।
        </p>

        <div className="template-signature">
          <h3 className="temp-direct">कृते निदेशक</h3>
          पर्यवेक्षक प्रशिक्षण केंद्र, <br />
          उ.रे., चारबाग, लखनऊ।
        </div>
      </div>
    </div>
  );
};

export default TestTemplate;
