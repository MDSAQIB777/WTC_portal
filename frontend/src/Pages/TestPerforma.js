// TestPerforma.js
import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';
import axios from 'axios';
import '../styles/TestPerforma.css';

const TestPerforma = ({ darkMode }) => {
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
    memoNo: ''
  });

  const fetchCertificateData = async (ticketId) => {
    try {
      const res = await axios.get(`http://localhost:5000/trainee/certificate-data?ticket_id=${ticketId}`);
      const data = res.data;

      setForm(prev => ({
        ...prev,
        name: data.name || '',
        appointmentDate: data.date_of_appointment?.split('T')[0] || '',
        appointmentTo: data.end_date?.split('T')[0] || '',
        designation: data.designation || '',
        station: data.station || '',
        department: data.department || '',
        testDate: data.test_date?.split('T')[0] || '',
        testCode: data.code_no_of_test_applied || '',
        oralMarksB: data.oral_marks_b || '',
        totalMarks: data.total_marks || '',
        result: data.result || ''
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

    // Save original classes and styles
    const originalClass = certificate.className;
    const originalStyle = certificate.getAttribute('style');

    // Apply light mode override
    certificate.classList.remove('dark-mode');
    certificate.classList.add('light-export');
    certificate.style.backgroundColor = '#fff';
    certificate.style.color = '#000';

    // Add extra tweaks for consistent light theme
    const bTags = certificate.querySelectorAll('b');
    bTags.forEach(b => b.style.color = '#000');

    setTimeout(() => {
      const opt = {
        margin: 0,
        filename: 'certificate.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      };

      html2pdf().set(opt).from(certificate).save().then(() => {
        // Revert everything
        certificate.className = originalClass;
        certificate.setAttribute('style', originalStyle);
        bTags.forEach(b => b.style.color = ''); // Reset <b> color
      });
    }, 100); // Delay ensures the DOM updates before capture
  };

  return (
    <div className={`certificate-page ${darkMode ? 'dark-mode' : ''}`}>
      <div className="left-panel">
        <h3 style={{ color: darkMode ? 'white' : 'inherit' }}>Enter Ticket ID & Fields</h3>
        {Object.keys(form).map((key) => (
          <div key={key} style={{ marginBottom: '10px' }}>
            {['date', 'testDate', 'appointmentDate', 'appointmentTo'].includes(key) ? (
              <>
                <label
                  style={{
                    fontSize: '11px',
                    color: darkMode ? '#ccc' : '#555',
                    display: 'block',
                    marginBottom: '2px'
                  }}
                >
                  {key.replace(/([A-Z])/g, ' $1').toUpperCase()}
                </label>
                <input
                  type="date"
                  name={key}
                  value={form[key]}
                  onChange={handleChange}
                  className={`form-input ${darkMode ? 'dark-input' : 'light-input'}`}
                />
              </>
            ) : (
              <input
                type="text"
                name={key}
                value={form[key]}
                onChange={handleChange}
                placeholder={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                className={`form-input ${darkMode ? 'dark-input' : 'light-input'}`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="right-panel">
        <div className="download-btn-container">
          <button onClick={handleDownloadPDF} className="download-btn">Download PDF</button>
        </div>
        <div
          className="certificate"
          id="certificate-content"
          style={{
            backgroundColor: darkMode ? '#1e1e1e' : '#fff',
            color: darkMode ? '#fff' : '#000',
            '--b-color': darkMode ? '#fff' : '#000',
            padding: '20px',
            minHeight: '100%',
            height: '100%',
            borderRadius: '8px'
          }}
        >
          <h2 style={{ color: darkMode ? '#fff' : '#000' }}><b>NORTHERN RAILWAY</b></h2>
          <h3><b>SUPERVISORS TRAINING CENTRE<br />CHARBAGH, LUCKNOW</b></h3>

          <div className="row">
            <span><b>L.P.NO:</b> {form.lpNo}</span>
            <span><b>DATE:</b> {form.date}</span>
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
            <span><b>DATE OF APPOINTMENT {form.appointmentDate} TO</b></span>
          </div>
          <div className="row">
            <span><b>SSK/BTMMM {form.appointmentTo}</b></span>
          </div>
          <div className="row">
            <span><b>STATION TESTED:</b> {form.stationTested}</span>
            <span><b>DATE TEST ON:</b> {form.testDate}</span>
          </div>
          <div className="row">
            <span><b>DISTINGUISHING NO:</b> {form.distinguishingNo}</span>
            <span><b>CODE NO. OF TEST APPLIED:</b> {form.testCode}</span>
          </div>
          <div className="row">
            <span><b>TRADE TESTING INCHARGE: SSE</b> {form.incharge}</span>
            <span><b>DESIGNATION:</b> {form.inchargeDesignation}</span>
          </div>

          <hr style={{ borderTop: '3px solid black' }} />
          <div className="row">
            <span><b>PARTICULAR OF TRADE TEST (A)<br />60-MARKS (PASS MARKS-36)<br />(S-CASTE- 30)</b></span>
            <span><b>RESULT OF ORAL TEST (B)<br />40-MARKS (PASS MARKS-15)</b></span>
          </div>
          <hr style={{ borderTop: '3px solid black' }} />

          <div className="row">
            <span><b>PARTICULAR OF TRADE TEST<br />TRADE TEST MARKS (A):</b> {form.tradeMarksA}</span>
            <span><b>TOTAL MARK (A+B):</b> {form.totalMarks}<br /><b>(Total marks for passing: 60% min.)</b><br /><b>RESULT:</b> {form.result}</span>
          </div>

          <div className="cert-signatures">
            <span><b>SIGNATURE OF SHOP SUPDT./<br />INSPECTOR</b></span>
            <span><b>SIGNATURE TRADE TESTING<br />OFFICER</b></span>
          </div>

          <div className="cert-footer">
            <div className="row">
              <span><b>SUPERVISOR PRACTICAL TEST</b><br /><b>MEMO NO.</b> {form.memoNo}</span>
            </div>
            <div className="row">
              <span><b>SCRUTINISED & FORWARDED IN ORIGINAL TO CHAIRMAN TRADE TEST PANEL FOR APPROVAL</b></span>
            </div>
            <div className="row">
              <span><b>STATION - </b>LUCKNOW</span>
              <span><b>SIGNATURE & DESIGNATION<br />OF DISTRICT OFFICER</b></span>
            </div>
            <div className="remarks-center">
              <b>REMARKS OF THE TRADE TEST PANEL</b>
            </div>
            <div className="row">
              <span><b>STATION - </b>LUCKNOW</span>
              <span><b>CHAIRMAN MEMBER TRADE TEST PANEL</b></span>
            </div>
            <div className="row">
              <span><b>DATED</b></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPerforma;