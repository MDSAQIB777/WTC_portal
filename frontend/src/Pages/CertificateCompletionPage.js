/* Certificate of Completion   By -Muklendra Pratap Rao */

import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/CertificateCompletionPage.css";
import railwayLogo from "../assets/railway_red_logo.png";
import sign1 from "../assets/sign1.png";
import sign2 from "../assets/sign2.png";
import axios from "axios";
import { toast } from "react-toastify";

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
    

    try {
      const response = await axios.get(`http://localhost:5000/users/getUserDetails?ticket_id=${ticketNo}`);
      const record = response.data
      if (!record) {
        alert("Ticket not found.");
        return;
      }
      
      setData({
        serial: record.serial || "",
        name: record.name || "",
        designation: record.designation || "",
        staffId: record.staffId || "",
        unit: record.unit_custodian_otherdetails || "",
        course: record.trainee_description || "",
        from: record.date_of_appointment.split("T")[0], // Assuming date_of_appointment is in ISO format
        to: record.end_date.split("T")[0], // Assuming end_date is in ISO format
        date: record.date ? record.date.split("T")[0] : new Date().toISOString().split("T")[0], // Default to today if date is not available
      });
  
      if (record.picture) {
        setPhoto(`http://localhost:5000/students_images/${record.picture}`);
      }
    } catch (error) {
       setData({
        serial:  "",
        name:  "",
        designation: "",
        staffId:  "",
        unit: "",
        course:"",
        from: "",
        to:"",
        date:new Date().toISOString().split("T")[0], // Default to today if date is not available
      });

      setPhoto(null);
  
      console.error("Error fetching details:", error);
      toast.error("Error fetching details. Please check the ticket number.");
      return;
      
    }


  };

  const generatePDF = async () => {
    //Check if all fields are filled
    if (!data.serial || !data.name || !data.designation || !data.staffId || !data.unit || !data.course || !data.from || !data.to || !data.date) {
      toast.error("Please fill all the fields before generating the certificate.");
      return;
    }
    const fromDate = new Date(data.from);
    const toDate = new Date(data.to);
    const issueDate = new Date(data.date);

    //Check end date is not after issue date
    if (toDate > issueDate) {
      toast.error("Training end date must be on or before the issue date.");
      return;
    }

    //Check if date of appointment is before end date
    if (fromDate >= toDate) {
      toast.error("Appointment date must be before Training end date.");
      return;
    }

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
          { label: "Serial No.", name: "serial" },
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

        <button onClick={generatePDF}>Download Certificate</button>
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
                प्रमाणित किया जाता है कि श्री <strong>{data.name === "" ? "______________" : data.name}</strong> पद <strong>{data.designation === "" ? "_____________________" : data.designation}</strong> स्टाफ सं.{" "}
                <strong>{data.staffId === "" ? "_____" : data.staffId}</strong> कार्य स्थल / यूनिट <strong>{data.unit === "" ? "________________________" : data.unit}</strong> ने इस
                संस्थान में <strong>{data.course === "" ? "___________________" : data.course}</strong> कोर्स प्रशिक्षण कार्यक्रम में दिनांक{" "}
                <strong>{data.from  === "" ? "YYYY-MM-DD" : data.from}</strong> से दिनांक <strong>{data.to === "" ? "YYYY-MM-DD" : data.to}</strong> तक सफलतापूर्वक भाग लिया है।
              </p>

              <p><strong>दिनांक:</strong> {data.date  === "" ? "YYYY-MM-DD" : data.date}</p>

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
