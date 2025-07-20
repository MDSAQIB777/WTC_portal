                            /*Test Performa Page Mohammad Saqib */
import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';
import axios from 'axios';
import '../styles/TestPerforma.css';

const TestPerforma = () => {
  const [form, setForm] = useState({
    ticketId: '',
    lpNo: '',
    date: '',
    name: '',
    station: '',
    designation: '',
    department: '',
    appointmentDate: '',
    appointmentTo: '',
    stationTested: '',
    testDate: '',
    distinguishingNo: '',
    testCode: '',
    incharge: '',
    inchargeDesignation: '',
    tradeMarksA: '',
    oralMarksB: '',
    totalMarks: '',
    result: '',
    memoNo: '',
    dated: ''
  });

  const formatToDDMMYYYY = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date)) return ""; // handle invalid date

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month is 0-indexed
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };


  const fetchCertificateData = async (ticketId) => {
    try {
      const response = await axios.get(`http://localhost:5000/users/getUserDetails?ticket_id=${ticketId}`);
      const data = response.data?.details;

      setForm(prev => ({
        ...prev,
        name: data.name || '',
        appointmentDate: data.date_of_appointment|| '',
        appointmentTo: data.end_date|| '',
        designation: data.designation || '',
        station: data.station || '',
        department: data.department || '',
        testDate: data.test_date || '',
        testCode: data.code_no_of_test_applied || '',
        oralMarksB: data.oral_marks_b || '',
        totalMarks: data.total_marks || '',
        result: data.result || '',
      }));
    } catch (err) {
      console.error("Error fetching certificate data:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    if (name === 'ticketId') {
      fetchCertificateData(value);
    }
  };

  const handleDownloadPDF = () => {
    const certificate = document.getElementById('certificate-content');
    const opt = {
      margin: 0,
      filename: 'certificate.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(certificate).save();
  };

  return (
    <div className="certificate-page">
      <div className="left-panel">
        <h3>Enter Ticket ID & Fields</h3>
        {Object.keys(form).map((key) => (
          <div key={key} style={{ marginBottom: '10px' }}>
            {['date', 'testDate', 'appointmentDate', 'appointmentTo', 'dated'].includes(key) ? (
              <>
                <label style={{ fontSize: '11px', color: '#ccc', display: 'block', marginBottom: '2px' }}>
                  {key.replace(/([A-Z])/g, ' $1').toUpperCase()}
                </label>
                <input
                  type="date"
                  name={key}
                  value={form[key]}
                  onChange={handleChange}
                />
              </>
            ) : (
              <input
                type="text"
                name={key}
                value={form[key]}
                onChange={handleChange}
                placeholder={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              />
            )}
          </div>
        ))}
      </div>

      <div className="right-panel">
        <div className="download-btn-container">
          <button onClick={handleDownloadPDF} className="download-btn">Download PDF</button>
        </div>
        <div className="certificate" id="certificate-content">
          <h2><b>NORTHERN RAILWAY</b></h2>
          <h3><b>SUPERVISORS TRAINING CENTRE<br/>CHARBAGH, LUCKNOW</b></h3>

          <div className="row">
            <span><b>L.P.NO:</b> {form.lpNo}</span>
            <span><b>DATE:</b> {formatToDDMMYYYY(form.date)}</span>
          </div>
          <div className="row">
            <span><b>NAME:</b> {form.name}</span>
            <span><b>STATION:</b> {form.station}</span>
          </div>
          <div className="row">
            <span><b>DESIGNATION:</b> {form.designation}</span>
            <span><b>DEPARTMENT:</b> {form.department}</span>
          </div>
          <div className="row">
            <span><b>DATE OF APPOINTMENT</b> {formatToDDMMYYYY(form.appointmentDate)} <b>TO</b></span>
            <span><b>STATION TESTED:</b> {form.stationTested}</span>
          </div>
          <div className="row" style={{ position: 'relative', left: '103px' }}>
            <span><b>SSK/BTMMM</b> {formatToDDMMYYYY(form.appointmentTo)}</span>
          </div>
          <div className="row">

            <span><b>DATE TEST ON:</b> {formatToDDMMYYYY(form.testDate)}</span>
            <span><b>DISTINGUISHING NO:</b> {form.distinguishingNo}</span>
          </div>
          <div className="row">
            <span><b>CODE NO. OF TEST APPLIED:</b> {form.testCode}</span>
          </div>
          <div className="row">
            <span><b>TRADE TESTING INCHARGE: </b> {form.incharge}</span>
            <span><b>DESIGNATION:</b> {form.inchargeDesignation}</span>
          </div>

          <hr style={{ borderTop: '3px solid black' }} />
          <div className="row">
            <span><b>PARTICULAR OF TRADE TEST (A)<br/>60-MARKS (PASS MARKS-36)<br/>(S-CASTE- 30)</b></span>
            <span><b>RESULT OF ORAL TEST (B)<br/>40-MARKS (PASS MARKS-15)</b></span>
          </div>
          <hr style={{ borderTop: '3px solid black' }} />

          <div className="row">
            <span style={{ width: '175px' }}><b>PARTICULAR OF TRADE TEST <br />TRADE TEST MARKS (A):</b>
              <span style={{ fontWeight: 'normal', position: 'relative', right: '-2px' }}> {form.tradeMarksA}</span>
            </span>
            <span><b>TOTAL MARK (A+B):</b> {form.totalMarks}<br /><b>(Total marks for passing: 60% min.)</b><br /><b>RESULT:</b> {form.result}</span>
          </div>

          <div className="row" style={{ position: 'relative', top: '30px' }}>
            <span><b>SIGNATURE OF SHOP SUPDT./<br /><p style={{ position: 'relative', left: '115px', bottom: '10px', fontSize: '14px' }}>INSPECTOR</p></b></span>
            <span><b>SIGNATURE TRADE TESTING<br /><p style={{ position: 'relative', left: '60px', bottom: '10px', fontSize: '14px' }}>OFFICER</p></b></span>
          </div>

          <div className="cert-footer">
            <div className="row">
              <span><b>SUPERVISOR PRACTICAL TEST</b><br/><b>MEMO NO.</b> {form.memoNo}</span>
            </div>
            <div className="row">
              <span><b>SCRUTINISED & FORWARDED IN ORIGINAL TO CHAIRMAN TRADE TEST PANEL FOR APPROVAL</b></span>
            </div>
            <div className="row">
              <span><b>STATION - </b> LUCKNOW</span>
              <span><b>SIGNATURE & DESIGNATION<br />OF DISTRICT OFFICER</b></span>
            </div>
            <div className="remarks-center">
              <b>REMARKS OF THE TRADE TEST PANEL</b>
            </div>
            <div className="row">
              <span><b>STATION - </b> LUCKNOW</span>
              <span style={{ position: 'relative', left: '40px' }}><b>CHAIRMAN MEMBER TRADE <br />TEST PANEL</b></span>
            </div>
            <div className="row">
              <span><b>DATED:</b> {formatToDDMMYYYY(form.dated)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPerforma;