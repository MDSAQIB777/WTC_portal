                   /*
                     Certificate generation Page made by Muklendra Pratap Rao
                     Updated by Mohammad Sahil
                   */

import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/CertificateCompletionPage.css";
import railwayLogo from "../assets/railway_red_logo.png";
import sign1 from "../assets/sign1.svg";
import sign2 from "../assets/sign2.svg";
import axios from "axios";
import { toast } from "react-toastify";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

const CertificateCompletionPage = () => {
  const certRef = useRef();
  const [ticketNo, setTicketNo] = useState("");
  const [bulkFrom, setBulkFrom] = useState("");
  const [bulkTo, setBulkTo] = useState("");
  const [mode, setMode] = useState("single");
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
    setData((prevData) => ({ ...prevData, [name]: value }));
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
      const response = await axios.get(
        `http://localhost:5000/users/getUserDetails?ticket_id=${ticketNo}`
      );
      const record = response.data?.details;
      if (!record) {
        alert("Ticket not found.");
        return;
      }

      setData({
        serial: record.serial || "",
        staffId: record.employee_number,
        name: record.name || "",
        designation: record.designation || "",
        staffId: record.staffId || "",
        unit: record.unit_custodian_otherdetails || "",
        course: record.trainee_description || "",
        from: record.date_of_appointment || "",
        to: record.end_date || "",
        date: record.date
          ? record.date.split("T")[0]
          : new Date().toISOString().split("T")[0],
      });

      if (record.picture) {
        setPhoto(`http://localhost:5000/students_images/${record.picture}`);
      }
    } catch (error) {
      setData({
        serial: "",
        name: "",
        designation: "",
        staffId: "",
        unit: "",
        course: "",
        from: "",
        to: "",
        date: new Date().toISOString().split("T")[0],
      });
      setPhoto(null);
      console.error("Error fetching details:", error);
      toast.error("Error fetching details. Please check the ticket number.");
    }
  };

  const formatDateToDisplay = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date)) return "";
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };

  const generatePDF = async () => {
    const { serial, name, designation, staffId, unit, course, from, to, date } = data;
    if (!serial || !name || !designation || !staffId || !unit || !course || !from || !to || !date) {
      toast.error("Please fill all the fields before generating the certificate.");
      return;
    }

    const canvas = await html2canvas(certRef.current, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/jpeg", 1.0);
    const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
    pdf.addImage(imgData, "JPEG", 0, 0, pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight());
    pdf.save(`Certificate_${name}.pdf`);
  };


  const generateMultiplePDFs = async (users) => {
  if (!users || users.length === 0) {
    toast.error("No user data available to generate certificates.");
    return;
  }

  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

  for (let i = 0; i < users.length; i++) {
    const user = users[i];

    // Update state to reflect current user
    setData({
      serial: user.ticket_id.split("_")[1],
      name: user.name,
      designation: user.designation,
      staffId: user.employee_number,
      unit: user.unit_custodian_otherdetails,
      course: user.trainee_description,
      from: user.date_of_appointment,
      to: user.end_date,
      date: new Date().toISOString().split("T")[0],
    });

    if (user.picture) {
        setPhoto(`http://localhost:5000/students_images/${user.picture}`);
      }

    // Wait for React to update the DOM
    await new Promise(resolve => setTimeout(resolve, 300));

    const canvas = await html2canvas(certRef.current, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/jpeg", 1.0);

    if (i > 0) pdf.addPage();
    pdf.addImage(imgData, "JPEG", 0, 0, pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight());
  }

  const fileName = users.length === 1
    ? `Certificate_${users[0].name}.pdf`
    : `All_Certificates.pdf`;

  pdf.save(fileName);
};

  

  // Uncomment This while using backend data by api

  const handleMultipleDownload = async () => {
    const from = parseInt(bulkFrom),
      to = parseInt(bulkTo);
    const selectedCourse = filters.trainee_description?.split(" ")[0] || ""; // the selected description from dropdown or radio

    console.log("Selected Course:", selectedCourse);
    if (!selectedCourse)
      return toast.error("Please select a trainee description.");
    if (!bulkFrom || !bulkTo)
      return toast.error("Enter both Serial No. From and To values.");

    try {
      const response = await axios.get(
        `http://localhost:5000/users/getUserDetailsByTicketRange?prefix=${selectedCourse}&startTicketId=${from}&endTicketId=${to}`
      );

      if (response.status === 200) {
        const users = response?.data?.users;

        await generateMultiplePDFs(users);
        toast.success("Bulk Download Completed");
        return;
      }

      toast.error(
        response?.data?.message || "Error in downloading multiple certificate"
      );
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // const handleMultipleDownload = async () => {
  //   if (!bulkFrom || !bulkTo)
  //     return toast.error("Enter both Serial No. From and To values.");

  //   const from = parseInt(bulkFrom);
  //   const to = parseInt(bulkTo);
  //   const selectedCourse = filters.trainee_description?.trim(); // the selected description from dropdown or radio

  //   if (!selectedCourse)
  //     return toast.error("Please select a trainee description.");

  //   let foundAny = false;

  //   for (let serial = from; serial <= to; serial++) {
  //     const record = mockUserData[serial];
  //     if (!record) continue;

  //     // ✅ Only allow if trainee_description matches
  //     if (record.trainee_description !== selectedCourse) continue;

  //     foundAny = true;

  //     const tempData = {
  //       serial: record.serial || "",
  //       name: record.name || "",
  //       designation: record.designation || "",
  //       staffId: record.staffId || "",
  //       unit: record.unit_custodian_otherdetails || "",
  //       course: record.trainee_description || "",
  //       from: record.date_of_appointment || "",
  //       to: record.end_date || "",
  //       date: record.date
  //         ? record.date.split("T")[0]
  //         : new Date().toISOString().split("T")[0],
  //     };

  //     setPhoto(record.picture || "https://via.placeholder.com/100");
  //     setData(tempData);
  //     await new Promise((res) => setTimeout(res, 1000)); // Give time for render

  //     const canvas = await html2canvas(certRef.current, {
  //       scale: 2,
  //       useCORS: true,
  //     });
  //     const imgData = canvas.toDataURL("image/jpeg", 1.0);
  //     const pdf = new jsPDF({
  //       orientation: "landscape",
  //       unit: "mm",
  //       format: "a4",
  //     });
  //     pdf.addImage(
  //       imgData,
  //       "JPEG",
  //       0,
  //       0,
  //       pdf.internal.pageSize.getWidth(),
  //       pdf.internal.pageSize.getHeight()
  //     );
  //     pdf.save(`Certificate_${tempData.name || serial}.pdf`);
  //   }

  //   if (!foundAny) {
  //     toast.error("No records matched the selected Trainee Description.");
  //   } else {
  //     toast.success("Bulk Download Completed");
  //   }
  // };
  // Disabled for future

  // const handleMultiplePrint = async () => {
  //   if (!bulkFrom || !bulkTo) return toast.error("Enter both Serial No. From and To values.");
  //   const from = parseInt(bulkFrom), to = parseInt(bulkTo);
  //   for (let serial = from; serial <= to; serial++) {
  //     try {
  //       const res = await axios.get(`http://localhost:5000/users/getUserDetailsBySerial?serial=${serial}`);
  //       const record = res.data?.details;
  //       if (!record) continue;

  //       const tempData = {
  //         serial: record.serial || "",
  //         name: record.name || "",
  //         designation: record.designation || "",
  //         staffId: record.staffId || "",
  //         unit: record.unit_custodian_otherdetails || "",
  //         course: record.trainee_description || "",
  //         from: record.date_of_appointment || "",
  //         to: record.end_date || "",
  //         date: record.date ? record.date.split("T")[0] : new Date().toISOString().split("T")[0],
  //       };
  //       if (filters.trainee_description) tempData.course = filters.trainee_description;

  //       setData(tempData);
  //       setPhoto(record.picture ? `http://localhost:5000/students_images/${record.picture}` : null);
  //       await new Promise((res) => setTimeout(res, 1000));

  //       const canvas = await html2canvas(certRef.current, { scale: 2, useCORS: true });
  //       const dataUrl = canvas.toDataURL();
  //       const win = window.open("");
  //       win.document.write(`<img src="${dataUrl}" onload="window.print(); window.close()" />`);
  //     } catch (err) {
  //       console.error("Error printing for serial:", serial, err);
  //     }
  //   }
  //   toast.success("All Certificates Sent to Print");
  // };

  const [filters, setFilters] = useState({
    trainee_description: "",
  });

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="certificate-container">
      <div className="form-section">
        <h2>Fill Certificate Details</h2>
        {/* Mode Selection */}
        <div className="input-box">
          <label>Mode:</label>
          <div className="radio-row">
            <label>
              <input
                type="radio"
                value="single"
                checked={mode === "single"}
                onChange={() => setMode("single")}
              />
              Single
            </label>
            <label>
              <input
                type="radio"
                value="multiple"
                checked={mode === "multiple"}
                onChange={() => setMode("multiple")}
              />
              Multiple
            </label>
          </div>
        </div>

        {/* Single Mode Behavior */}
        {mode === "single" && (
          <>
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
              "serial",
              "name",
              "designation",
              "staffId",
              "unit",
              "course",
              "from",
              "to",
              "date",
            ].map((field, i) => (
              <div className="input-box" key={i}>
                <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                <input
                  type={
                    ["from", "to", "date"].includes(field) ? "date" : "text"
                  }
                  name={field}
                  value={data[field]}
                  onChange={handleChange}
                />
              </div>
            ))}

            <div className="input-box">
              <label>Upload Passport Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
              />
            </div>

            <button onClick={generatePDF}>
              Download Certificate
            </button>
          </>
        )}

        {/* Multiple Mode Behavior */}
        {mode === "multiple" && (
          <>
            <h3>Bulk Certificate Options</h3>
            <FormControl
              fullWidth
              size="small"
              style={{ marginBottom: "10px" }}
            >
              <InputLabel>Trainee Description</InputLabel>
              <Select
                label="Trainee Description"
                value={filters.trainee_description || ""}
                onChange={(e) =>
                  handleFilterChange("trainee_description", e.target.value)
                }
              >
                <MenuItem value="">Select Trainee Description</MenuItem>
                <MenuItem value="CG Apprentice Technician III">
                  CG Apprentice Technician III
                </MenuItem>
                <MenuItem value="RRB Apprentice Technician III">
                  RRB Apprentice Technician III
                </MenuItem>
                <MenuItem value="RRC Assistant Workshop">
                  RRC Assistant Workshop
                </MenuItem>
                <MenuItem value="CG Assistant Workshop">
                  CG Assistant Workshop
                </MenuItem>
                <MenuItem value="GDCE App. Tech. III">
                  GDCE App. Tech. III
                </MenuItem>
                <MenuItem value="Refresher Course for Welders">
                  Refresher Course for Welders
                </MenuItem>
                <MenuItem value="Refresher Course for Artisans">
                  Refresher Course for Artisans
                </MenuItem>
                <MenuItem value="Special Course on MIG/MAG Welding & Air Plasma Cutting">
                  Special Course on MIG/MAG Welding & Air Plasma Cutting
                </MenuItem>
                <MenuItem value="Basic Welding Training for Beginners">
                  Basic Welding Training for Beginners
                </MenuItem>
                <MenuItem value="Pre-selection Coaching for JE Selection">
                  Pre-selection Coaching for JE Selection
                </MenuItem>
                <MenuItem value="RRC Act Apprentice 1961">
                  RRC Act Apprentice 1961
                </MenuItem>
                <MenuItem value="Act Junior Apprentices">
                  Act Junior Apprentices
                </MenuItem>
                <MenuItem value="Rail Kaushal Vikas Yojana">
                  Rail Kaushal Vikas Yojana
                </MenuItem>
                <MenuItem value="Summer Vocation Training">
                  Summer Vocation Training
                </MenuItem>
              </Select>
            </FormControl>

            {/* From and To fixes */}
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
              <div
                className="input-box"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <label htmlFor="bulkFrom">From</label>
                <input
                  type="variable"
                  id="bulkFrom"
                  value={bulkFrom}
                  onChange={(e) => setBulkFrom(e.target.value)}
                  placeholder="Enter start serial"
                />
              </div>

              <div
                className="input-box"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <label htmlFor="bulkTo">To</label>
                <input
                  type="variable"
                  id="bulkTo"
                  value={bulkTo}
                  onChange={(e) => setBulkTo(e.target.value)}
                  placeholder="Enter end serial"
                />
              </div>
            </div>

            <div className="button-group">
              <button onClick={handleMultipleDownload}>
                Multiple Download
              </button>
              {/* <button onClick={handleMultiplePrint}>Print All</button> */}{" "}
              {/* Print All Disabled */}
            </div>
          </>
        )}
      </div>

      <div className="certificate-preview" ref={certRef}>
        <div className="certificate-border-outer">
          <div className="certificate-border-middle">
            <div className="certificate-border-inner">
              <img
                src={railwayLogo}
                className="railway-logo"
                alt="Railway Logo"
              />
              <div className="photo-box">
                {photo ? (
                  <img src={photo} alt="Uploaded" />
                ) : (
                  <p className="photo-title">Passport size Photograph</p>
                )}
              </div>
              <h2 className="center-title">पर्यवेक्षक प्रशिक्षण केंद्र</h2>
              <p className="center-sub">चारबाग, लखनऊ – 226005</p>
              <h3 className="certificate-title">प्रशिक्षण प्रमाण – पत्र</h3>
              <p>
                <strong>क्रमांक:</strong> {data.serial}
              </p>{" "}
              <br />
              <p>
                प्रमाणित किया जाता है कि श्री{" "}
                <strong>{data.name || "______________"}</strong> पद{" "}
                <strong>{data.designation || "_____________________"}</strong>{" "}
                {data.staffId ? "स्टाफ सं." : ""}{" "}
                <strong>{data.staffId}</strong> कार्य स्थल / यूनिट{" "}
                <strong>{data.unit || "________________________"}</strong> ने इस
                संस्थान में{" "}
                <strong>{data.course || "___________________"}</strong> कोर्स
                प्रशिक्षण कार्यक्रम में दिनांक{" "}
                <strong>
                  {data.from ? formatDateToDisplay(data.from) : "DD-MM-YYYY"}
                </strong>{" "}
                से दिनांक{" "}
                <strong>
                  {data.to ? formatDateToDisplay(data.to) : "DD-MM-YYYY"}
                </strong>{" "}
                तक सफलतापूर्वक भाग लिया है।
              </p>{" "}
              <br />
              <p>
                <strong>दिनांक:</strong>{" "}
                {data.date ? formatDateToDisplay(data.date) : "DD-MM-YYYY"}
              </p>
              <div className="signature-section">
                <div>
                  <img src={sign1} alt="Signature" className="sign-1" />
                  <p>(आलोक दीक्षित)</p>
                  <strong>पाठ्यक्रम समन्वयक</strong>
                </div>

                <div className="footer-seal">
                  <strong>Institute Seal</strong>
                  <p className="italic">
                    The certificate is valid with Institute Seal only.
                  </p>
                </div>

                <div>
                  <img src={sign2} alt="Signature" className="sign-2" />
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
