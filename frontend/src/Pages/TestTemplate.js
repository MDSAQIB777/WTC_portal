                        /**Test Template made by Muklendra Pratap Rao */

import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/TestTemplate.css";
import axios from 'axios';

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

  const [errors, setErrors] = useState({
    pincode: ""
  });

  const handleStudentChange = (index, field, value) => {
    const updated = [...students];
    updated[index][field] = value;
    setStudents(updated);
  };

  const handleFetchStudent = async (index) => {
    const ticket = students[index].ticketNo.trim();
    if (!ticket) return alert("❌ Please enter a ticket number.");

    try {
      const response = await axios.get(`http://localhost:5000/users/getUserDetails?ticket_id=${ticket}`);
      const data = response.data?.details;

      if (!data.name) return alert("❌ Ticket number not found.");

      const updated = [...students];
      updated[index] = {
        ...updated[index],
        name: data.name || '',
        trade: data.designation || '',
      };
      setStudents(updated);

      if (index === 0) {
        setFormData((prev) => ({
          ...prev,
          name: data.name || '',
          trade: data.designation || '',
          ticketNo: ticket,
          address: data.address || '',
          cityState: data.city || '',
          pincode: data.pincode || '',
        }));
      }
    } catch (error) {
      console.error("API error:", error);
      alert("❌ Failed to fetch data for this ticket.");
    }
  };

  const handleAddStudent = () => {
    if (students.length >= 10) {
      alert("❌ Maximum 10 students allowed.");
      return;
    }
    setStudents([...students, { name: "", ticketNo: "", trade: "" }]);
  };

  const handleDeleteStudent = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    if (name === "pincode") {
      if (!/^\d*$/.test(value)) return; // Only allow digits

      if (value.length > 6) return; // Restrict to 6 digits max

      // Set error message
      if (value.length === 6 || value.length === 0) {
        setErrors((prev) => ({ ...prev, pincode: "" }));
      } else {
        setErrors((prev) => ({ ...prev, pincode: "❌ पिनकोड 6 अंकों का होना चाहिए।" }));
      }
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generatePDF = async () => {
    if (formData.pincode.length !== 6) {
      alert("❌ कृपया 6 अंकों का वैध पिनकोड दर्ज करें।");
      return;
    }

    const canvas = await html2canvas(letterRef.current, {
      scale: 1.5,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/jpeg", 1.5);
    const pdf = new jsPDF({
      orientation: "p",
      unit: "pt",
      format: "a4",
      compress: true,
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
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
        <h3 className="underlined-title">👨‍🎓 Add Students</h3>
        <div className="student-container">
          {students.map((student, idx) => (
            <div key={idx} className="student-card">
              <div className="student-inputs">
                <input
                  type="text"
                  placeholder="🎫 टिकट नंबर"
                  value={student.ticketNo}
                  onChange={(e) => handleStudentChange(idx, "ticketNo", e.target.value)}
                />
                <button className="fetch-btn" onClick={() => handleFetchStudent(idx)}>🔍Fetch</button>
                <input
                  type="text"
                  placeholder="👤 नाम"
                  value={student.name}
                  onChange={(e) => handleStudentChange(idx, "name", e.target.value)}
                />
                <input
                  type="text"
                  placeholder="🛠️ ट्रेड"
                  value={student.trade}
                  onChange={(e) => handleStudentChange(idx, "trade", e.target.value)}
                />
              </div>
              <button className="delete-btn" onClick={() => handleDeleteStudent(idx)}>🗑️ Remove</button>
            </div>
          ))}
        </div>

        {students.length < 10 && (
          <button className="add-btn" onClick={handleAddStudent}>➕ Add Student</button>
        )}
        <hr />

        {/* Static Details */}
        <div className="form-group">
          <label>क्रमांक (Serial No)</label>
          <input
            type="text"
            name="serialNo"
            value={formData.serialNo}
            onChange={handleFormChange}
          />
        </div>

        <div className="form-group">
          <label>पता (Address)</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleFormChange}
          />
        </div>

        <div className="form-group">
          <label>शहर/राज्य (City/State)</label>
          <input
            type="text"
            name="cityState"
            value={formData.cityState}
            onChange={handleFormChange}
          />
        </div>

        <div className="form-group">
          <label>पिनकोड (Pincode)</label>
          <input
            type="text"
            name="pincode"
            inputMode="numeric"
            pattern="[0-9]*"
            value={formData.pincode}
            onChange={handleFormChange}
            style={{ borderColor: errors.pincode ? "red" : undefined }}
          />
          {errors.pincode && (
            <p style={{ color: "red", fontSize: "0.875rem", marginTop: "4px" }}>{errors.pincode}</p>
          )}
        </div>

        <div className="form-group">
          <label>दिनांक (Today)</label>
          <input
            type="date"
            name="todayDate"
            value={formData.todayDate}
            onChange={handleFormChange}
          />
        </div>

        <div className="form-group">
          <label>दिनांक (Interview)</label>
          <input
            type="date"
            name="interviewDate"
            value={formData.interviewDate}
            onChange={handleFormChange}
          />
        </div>

        <div className="form-group">
          <label>दिनांक (Return)</label>
          <input
            type="date"
            name="returnDate"
            value={formData.returnDate}
            onChange={handleFormChange}
          />
        </div>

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
