                            /*Sessional Page Mohammad Saqib */

import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';
import '../styles/SessionalPerforma.css';
import axios from 'axios';

const SessionalPerforma = () => {
  const [form, setForm] = useState({
    lpNo: '',
    name: '',
    station: '',
    designation: '',
    department: '',
    trade: '',
    ticketNo: '',
    trainingStart: '',
    trainingEnd: '',
    testDate: '',
    tradeTestingOfficer: '',
    tradeTestRemarks: '',
    totalMarksObtained: '',
    marksClassTest: '',
    marksAttendance: '',
    marksParticipation: '',
    totalMarks: ''
  });

  const formatDate = (dateStr) => {
    return dateStr ? new Date(dateStr).toLocaleDateString() : '';
  }

  const handleFetchData = async () => {
    if (!form.ticketNo) {
      alert('Please enter Ticket Number');
      return;
    }

    try {
      const response = await axios.get(`http://localhost:5000/users/getUserDetails?ticket_id=${form.ticketNo}`);
      const data = response.data?.details;
      const classTest = parseFloat(data.marksClassTest) || 0;
      const attendance = parseFloat(data.marksAttendance) || 0;
      const participation = parseFloat(data.marksParticipation) || 0;

      const total = classTest + attendance + participation;
      setForm(prev => ({
        ...prev,
        lpNo: data.lpNo || '',
        name: data.name || '',
        station: data.station || '',
        designation: data.designation || '',
        department: data.unit_custodian_otherdetails || '',
        trade: data.trade || '',
        trainingStart: formatDate(data.date_of_appointment),
        trainingEnd: formatDate(data.end_date),
        testDate: data.testDate || '',
        tradeTestingOfficer: data.tradeTestingOfficer || '',
        marksClassTest: data.marksClassTest || '',
        marksAttendance: data.marksAttendance || '',
        marksParticipation: data.marksParticipation || '',
        totalMarks: total
      }));

    } catch (error) {
      console.error("Error fetching data:", error);
      alert("❌ Failed to fetch data for this ticket.");
    }
  };

  const formatToDDMMYYYY = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date)) return ""; // handle invalid date

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month is 0-indexed
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Update form first
    setForm(prev => {
      const updatedForm = { ...prev, [name]: value };

      // Recalculate totalMarks if any relevant field changes
      const classTest = parseFloat(
        name === "marksClassTest" ? value : updatedForm.marksClassTest
      ) || 0;
      const attendance = parseFloat(
        name === "marksAttendance" ? value : updatedForm.marksAttendance
      ) || 0;
      const participation = parseFloat(
        name === "marksParticipation" ? value : updatedForm.marksParticipation
      ) || 0;

      // Only recalculate if one of the mark fields is updated
      if (
        name === "marksClassTest" ||
        name === "marksAttendance" ||
        name === "marksParticipation"
      ) {
        updatedForm.totalMarks = classTest + attendance + participation;
      }

      return updatedForm;
    });
  };


  const handleDownloadPDF = () => {
    const content = document.getElementById('sessional-performa-content');
    const opt = {
      margin: [0.2, 0.2], // tight margins (in inches)
      filename: 'sessional_performa.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 1, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(content).save();
  };

  return (
    <div className="certificate-page">
      <div className="left-panel">
        <h3>Enter Details</h3>

        <div className="form-group">
          <label>TICKET NO.</label>
          <input type="text" name="ticketNo" value={form.ticketNo} onChange={handleChange} placeholder="Ticket No" />
          <button className="fetch-btn" type="button" onClick={handleFetchData}>Fetch Details</button>
        </div>

        {Object.keys(form).filter(key => key !== 'ticketNo' && key !== 'totalMarks').map((key) => (
          <div className="form-group" key={key}>
            <label>{key.replace(/([A-Z])/g, ' $1').toUpperCase()}</label>
            <input
              type={
                key.toLowerCase().includes("date") ||
                  key === "trainingStart" ||
                  key === "trainingEnd"
                  ? "date"
                  : "text"
              }
              name={key}
              value={form[key]}
              onChange={handleChange}
              placeholder={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            />

          </div>
        ))}
      </div>

      <div className="right-panel">
        <div className="download-btn-container">
          <button onClick={handleDownloadPDF} className="download-btn">Download PDF</button>
        </div>

        <div className="certificate" id="sessional-performa-content">
          <h2 className="cert-title"><b>NORTHERN RAILWAY</b></h2>
          <h3 className="cert-title"><b>SUPERVISORS TRAINING CENTRE<br />CHARBAGH, LUCKNOW</b></h3>

          <div className="cert-flex">
            <div className="cert-left">
              <div className="row"><span><b>L. NO.:</b> {form.lpNo}</span></div>
              <div className="row"><span><b>NAME:</b> {form.name}</span></div>
              <div className="row"><span><b>DESIGNATION:</b> {form.designation}</span></div>
              <div className="row"><span><b>TRADE:</b> {form.trade}</span></div>
              <div className="row"><span><b>TICKET NO.:</b> {form.ticketNo}</span></div>
              <div className="row"><span><b>DATE OF TRAINING START:</b> {formatToDDMMYYYY(form.trainingStart)}</span></div>
              <div className="row"><span><b>DATE OF TRAINING COMPLETION:</b> {formatToDDMMYYYY(form.trainingEnd)}</span></div>
              <div className="row"><span><b>DATE TRADE TEST ON:</b> {formatToDDMMYYYY(form.testDate)}</span></div>
              <div className="row"><span><b>TRADE TESTING OFFICER:</b> {form.tradeTestingOfficer}</span></div>
            </div>

            <div className="cert-right" style={{position: 'relative', bottom: '6px',right: '35px'}}>
              <div className="row" style={{position:'relative',top:'30px'}}><span><b>STATION:</b> {form.station}</span></div>
              <div className="row" style={{position:'relative',top:'30px'}}><span><b>DEPARTMENT:</b> {form.department}</span></div>
            </div>
          </div>

          <hr />

          <div className="row">
            <span><b>PARTICULAR OF TRADE TEST</b><br /><b>TOTAL MARKS: 300</b></span>
            <span style={{ position: 'relative', width: 'fit-content' }}>
              <b>
                (PASS MARKS - 180 FOR GENERAL & OBC CANDIDATES)
                <br />
                <span style={{ marginLeft: '70px' }}>(150 FOR SC/ST CANDIDATES)</span>
              </b>
            </span>
          </div>
          <hr />

          <div className="row"><span><b>PARTICULAR OF TRADE TEST (If any):</b> {form.tradeTestRemarks}</span></div>
          <div className="row"><span><b>TOTAL MARKS OBTAINED:</b> {form.totalMarksObtained}</span></div>
          <div className="spacer-100px" />
          <div className="cert-signatures">
            <span><b style={{ display: 'block', width: 'fit-content', position: 'relative', left: '-50px' }} >SIGNATURE OF SHOP SUPDT<br /><p style={{ position: 'relative', right: '60px' }}>(With Seal)</p></b></span>
            <span><b style={{ position: 'relative', left: '-50px' }}>SIGNATURE OF OFFICER INCHARGE<br /><p style={{ position: 'relative', right: '90px' }}>(With Seal)</p></b></span>
          </div>
          <hr />
          <div className="row" style={{ position: "relative", left: "250px", textDecoration: "underline" }}>
            <b>RESULT OF SESSIONAL PERFORMANCE</b>
          </div>

          <table className="marks-table">
            <thead>
              <tr>
                <th>S.NO.</th>
                <th style={{ textAlign: 'left' }}>PARTICULARS</th>
                <th>TOTAL MARKS</th>
                <th>MARK OBTAINED</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1.</td><td style={{ textAlign: 'left' }}><b>CLASS TEST</b></td><td>50</td><td>{form.marksClassTest}</td></tr>
              <tr><td>2.</td><td style={{ textAlign: 'left' }}><b>ATTENDANCE %</b> </td><td>20</td><td>{form.marksAttendance}</td></tr>
              <tr><td>3.</td><td style={{ textAlign: 'left' }}><b>CLASSROOM PARTICIPATION</b></td><td>30</td><td>{form.marksParticipation}</td></tr>
              <tr><td colSpan="2" style={{ textAlign: 'end' }}><b><b>GRAND TOTAL</b></b></td><td><b>100</b></td><td><b>{form.totalMarks}</b></td></tr>
            </tbody>
          </table>
          <div className="last-sign">
            <div><b style={{position:'relative',top:'20px'}}>DIRECTOR/STC/CB</b></div>
            <div><b style={{position:'relative',top:'20px'}}>Chief Inst./WTC/CB</b></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SessionalPerforma;
