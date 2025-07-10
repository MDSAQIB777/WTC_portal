/* Certificate of Completion   By -Muklendra Pratap Rao */

import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/CertificateCompletionPage.css";
import railwayLogo from "../assets/railway_red_logo.png";
import sign1 from "../assets/sign1.png";
import sign2 from "../assets/sign2.png";
import man4 from "../assets/man4.jpg";
import man5 from "../assets/man5.jpg";

const CertificateCompletionPage = () => {
  const certRef = useRef();

  const [ticketNo, setTicketNo] = useState("");
  const [data, setData] = useState({
    serial: "",
    name: "",
    designation: "",
    staffId: "",
    unit: "",
    course: "",
    from: "",
    to: "",
    date: "",
  });

  const [photo, setPhoto] = useState(null);

  const translateTextToHindi = async (text) => {
    try {
      const res = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: text,
          source: "en",
          target: "hi",
          format: "text",
        }),
      });
      const result = await res.json();
      return result.translatedText;
    } catch (err) {
      console.error("Translation error:", err);
      return text; // fallback to original
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPhoto(imageUrl);
    }
  };

  const handleFetchDetails = async () => {
    const demoDatabase = {
      TKT12345: {
        serial: "DEV/5268",
        name: "Rajat Sharma",
        designation: "Developer",
        staffId: "5487",
        unit: "Dev Unit",
        course: "Welder Refresher",
        from: "2025-05-20",
        to: "2025-06-30",
        date: "2025-07-08",
        image: man4,
      },
      TKT67890: {
        serial: "DEV/9821",
        name: "Priyansh Verma",
        designation: "Technician",
        staffId: "4210",
        unit: "Signal Dept",
        course: "Signal Repair",
        from: "2025-06-01",
        to: "2025-06-15",
        date: "2025-07-01",
        image: man5,
      },
    };

    const record = demoDatabase[ticketNo.trim()];
    if (!record) {
      alert("Ticket not found.");
      return;
    }

    // Translate name and course
    const [translatedName, translatedCourse] = await Promise.all([
      translateTextToHindi(record.name),
      translateTextToHindi(record.course),
    ]);

    setData({
      serial: record.serial,
      name: translatedName,
      designation: record.designation,
      staffId: record.staffId,
      unit: record.unit,
      course: translatedCourse,
      from: record.from,
      to: record.to,
      date: record.date,
    });

    if (record.image) {
      setPhoto(record.image);
    }
  };

  const generatePDF = async () => {
    const canvas = await html2canvas(certRef.current, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("landscape", "mm", "a3");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Certificate_${data.name}.pdf`);
  };

  return (
    <div className="certificate-container">
      {/* Form Section */}
      <div className="form-section">
        <h2>Fill Certificate Details</h2>

        <div className="input-box">
          <label>Ticket No.</label>
          <input
            type="text"
            value={ticketNo}
            onChange={(e) => setTicketNo(e.target.value)}
          />
          <button onClick={handleFetchDetails}>Fetch</button>
        </div>

        {[ 
          { label: "क्रमांक", name: "serial" },
          { label: "Name", name: "name" },
          { label: "Designation", name: "designation" },
          { label: "Staff ID", name: "staffId" },
          { label: "Unit", name: "unit" },
          { label: "Course", name: "course" },
          { label: "Training From", name: "from", type: "date" },
          { label: "Training To", name: "to", type: "date" },
          { label: "Issue Date", name: "date", type: "date" },
        ].map((field) => (
          <div key={field.name} className="input-box">
            <label>{field.label}</label>
            <input
              type={field.type || "text"}
              name={field.name}
              value={data[field.name]}
              onChange={handleChange}
            />
          </div>
        ))}

        <div className="input-box">
          <label>Upload Passport Photo</label>
          <input type="file" accept="image/*" onChange={handlePhotoUpload} />
        </div>

        <button onClick={generatePDF}>Generate Certificate</button>
      </div>

      {/* Certificate Preview */}
      <div className="certificate-preview" ref={certRef}>
        <div className="certificate-border-outer">
          <div className="certificate-border-middle">
            <div className="certificate-border-inner">
              <img src={railwayLogo} className="railway-logo" alt="Railway Logo" />
              <div className="photo-box">
                {photo ? <img src={photo} alt="Uploaded" /> : <p>Passport size Photograph</p>}
              </div>

              <h2 className="center-title">पर्यवेक्षक प्रशिक्षण केंद्र</h2>
              <p className="center-sub">चारबाग, लखनऊ – 226005</p>
              <h3 className="certificate-title">प्रशिक्षण प्रमाण – पत्र</h3>

              <p><strong>क्रमांक:</strong> {data.serial}</p>
              <p>
                प्रमाणित किया जाता है कि श्री <strong>{data.name}</strong> पद <strong>{data.designation}</strong> स्टाफ सं.{" "}
                <strong>{data.staffId}</strong> कार्य स्थल / यूनिट <strong>{data.unit}</strong> ने इस
                संस्थान में <strong>{data.course}</strong> कोर्स प्रशिक्षण कार्यक्रम में दिनांक{" "}
                <strong>{data.from}</strong> से दिनांक <strong>{data.to}</strong> तक सफलतापूर्वक भाग लिया है।
              </p>

              <p><strong>दिनांक:</strong> {data.date}</p>

              <div className="signature-section">
                <div>
                  <img src={sign1} alt="Signature" className="sign" />
                  <p>(आलोक दीक्षित)</p>
                  <strong>पाठ्यक्रम समन्वयक</strong>
                </div>

                <div className="footer-seal">
                  <strong>Institute Seal</strong>
                  <p className="italic">The certificate is valid with Institute Seal only.</p>
                </div>

                <div>
                  <img src={sign2} alt="Signature" className="sign" />
                  <p>(अहमद नदीम सिद्दीकी)</p>
                  <strong>निदेशक</strong>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateCompletionPage;
