// Test Template Page   By- Muklendra Pratap Rao

import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/TestTemplate.css";


const TestTemplate = () => {
  const letterRef = useRef();

  const [formData, setFormData] = useState({
    todayDate: "",
    interviewDate: "",
    returnDate: "",
    serialNo: "",
    ticketNo: "",
    name: "",
    trade: "",
    address: "",
    cityState: "",
    pincode: "",
  });

  const [students, setStudents] = useState([{ name: "", ticketNo: "", trade: "" }]);

  const demoData = {
    TKT1001: {
      serialNo: "CB/2025/001",
      name: "राहुल कुमार",
      trade: "Electrician",
      todayDate: "2025-07-10",
      interviewDate: "2025-07-11",
      returnDate: "2025-07-12",
      address: "गली नंबर 5, अशोक नगर",
      cityState: "लखनौ, उत्तर प्रदेश",
      pincode: "226001",
    },
    TKT1002: {
      serialNo: "CB/2025/002",
      name: "सीमा वर्मा",
      trade: "Welder",
      todayDate: "2025-07-11",
      interviewDate: "2025-07-12",
      returnDate: "2025-07-13",
      address: "45/बी, गोमती नगर",
      cityState: "लखनौ, उत्तर प्रदेश",
      pincode: "226010",
    },
    TKT1003: {
      serialNo: "CB/2025/003",
      name: "अजय यादव",
      trade: "Fitter",
      todayDate: "2025-07-12",
      interviewDate: "2025-07-13",
      returnDate: "2025-07-14",
      address: "12, एलडीए कॉलोनी",
      cityState: "कानपुर, उत्तर प्रदेश",
      pincode: "208001",
    },
  };

  const handleStudentChange = (index, field, value) => {
    const updated = [...students];
    updated[index][field] = value;
    setStudents(updated);
  };

  const handleFetchStudent = (index) => {
    const ticket = students[index].ticketNo.trim();
    const data = demoData[ticket];
    if (!data) return alert("❌ Ticket number not found.");

    const updated = [...students];
    updated[index] = {
      ...updated[index],
      name: data.name,
      trade: data.trade,
    };
    setStudents(updated);

    if (index === 0) {
      setFormData({
        ...data,
        ticketNo: ticket,
        name: data.name,
        trade: data.trade,
      });
    }
  };

  const handleAddStudent = () => {
    if (students.length >= 10) {
      alert("❌ Maximum 10 students allowed.");
      return;
    }
    setStudents([...students, { name: "", ticketNo: "", trade: "" }]);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generatePDF = async () => {
    const canvas = await html2canvas(letterRef.current, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "pt", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Letter_${formData.ticketNo}.pdf`);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "xxxxx";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="test-template-layout">
      <div className="form-section">
        <h2 className="underlined-title">Fill Details</h2>

      <h3 className="underlined-title">👨‍🎓 Add Students (max 10)</h3>
        {students.map((student, idx) => (
          <div key={idx} className="form-group student-entry">
            <input
              type="text"
              placeholder="टिकट नंबर"
              value={student.ticketNo}
              onChange={(e) => handleStudentChange(idx, "ticketNo", e.target.value)}
            />
            <button onClick={() => handleFetchStudent(idx)}>Fetch</button>
            <input
              type="text"
              placeholder="नाम"
              value={student.name}
              onChange={(e) => handleStudentChange(idx, "name", e.target.value)}
            />
            <input
              type="text"
              placeholder="ट्रेड"
              value={student.trade}
              onChange={(e) => handleStudentChange(idx, "trade", e.target.value)}
            />
          </div>
        ))}

        <hr/>

        {students.length < 10 && (
          <button onClick={handleAddStudent}>➕ Add Student</button>
        )}

      

        {/* Static Details */}
        {[
          { label: "क्रमांक (Serial No)", name: "serialNo" },
          { label: "पता (Address)", name: "address" },
          { label: "शहर/राज्य (City/State)", name: "cityState" },
          { label: "पिनकोड (Pincode)", name: "pincode" },
          { label: "दिनांक (Today)", name: "todayDate", type: "date" },
          { label: "दिनांक (Interview)", name: "interviewDate", type: "date" },
          { label: "दिनांक (Return)", name: "returnDate", type: "date" },
        ].map((field) => (
          <div className="form-group" key={field.name}>
            <label>{field.label}</label>
            <input
              type={field.type || "text"}
              name={field.name}
              value={formData[field.name]}
              onChange={handleFormChange}
            />
          </div>
        ))}

        <button onClick={generatePDF}>Generate PDF</button>
      </div>

      {/* === Preview Section === */}
      <div className="test-template" ref={letterRef}>
        <h2 className="center title">पर्यवेक्षक प्रशिक्षण केंद्र , उ.रे., चारबाग , लखनऊ</h2>
        <div className="template-meta">
          <span>सं.: {formData.serialNo || "xxxx"}</span>
          <span>दिनांक: {formatDate(formData.todayDate)}</span>
        </div>
        <div className="template-address">
          <div className="address">{formData.address || "xxxxx"}</div>
          <div className="city-state">{formData.cityState || "xxxxx"}</div>
          <div className="pincode">{formData.pincode || "xxxxx"}</div>
        </div>

        <p className="subject-line">
          <span className="subject">विषय:</span>
          <span className="subject-sub"> प्रयोगात्मक परीक्षा एवं फाइनल इंटरव्यू के सम्बन्ध में ।</span>
        </p>

        <p className="template-body">
          उपरोक्त विषय में अधोलिखित सी.जी. प्रशिक्षु / प्रशिक्षुओं की प्रयोगात्मक परीक्षा आपके अधीन सम्पादित होनी है तथा इनका फाइनल इंटरव्यू संबन्धित अधिकारी द्वारा लिया जाना है।<br />
          निम्नांकित प्रशिक्षु को दिनांक {formatDate(formData.interviewDate)} से आपके अधीन प्रयोगात्मक परीक्षा तथा फाइनल इंटरव्यू के लिए भेजा जा रहा है।<br />
          अतः निम्न सी.जी.प्रशिक्षु / प्रशिक्षुओं का प्रयोगात्मक परीक्षा तथा फाइनल इंटरव्यू सम्पादित कराकर परीक्षा परिणाम सील बंद लिफाफे में इस कार्यालय दिनांक {formatDate(formData.returnDate)} तक को भेजने का कष्ट करें।
        </p>

        <table className="template-table">
          <thead>
            <tr>
              <th>क्र.सं.</th>
              <th>नाम</th>
              <th>टिकट नंबर</th>
              <th>ट्रेड</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i}>
                <td>{i + 1}.</td>
                <td>{s.name || "xxxxxx"}</td>
                <td>{s.ticketNo || "xxxxx"}</td>
                <td>{s.trade || "xxxxxx"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="template-body">इस हेतु सक्षम अधिकारी का अनुमोदन प्राप्त है।</p>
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
