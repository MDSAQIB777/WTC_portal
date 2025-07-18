import React, { useState } from 'react';
import '../styles/DetailsPage.css';

const DetailsPage = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState('personal');
const queryParams = new URLSearchParams(window.location.search);
  const ticketId = queryParams.get('ticketId') || 'defaultTicketId';
  console.log('Ticket ID:', ticketId);

  const traineeData = {
    picture: "https://cdn-icons-png.flaticon.com/512/147/147144.png",
    name: 'Amit Kumar',
    father_name: 'Ravi Kumar',
    mother_name: 'Suman Devi',
    dob: '1998-05-15',
    date_of_appointment: '2020-08-01',
    end_date: '2024-08-01',
    category: 'General',
    blood_group: 'B+',
    marital_status: 'Unmarried',
    employee_number: 'EMP123456',
    nationality: 'Indian',
    mode_of_appointment: 'Regular',
    email: 'amit.kumar@example.com',
    phone_no: '9876543210',
    address: '123, Gandhi Nagar',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    trainee_description: 'Electrician Course, Batch A',
    unit_custodian_otherdetail: 'Workshop Unit 3',
    training_period: 'Jan 2024 - Jun 2024',
    remarks: 'Satisfactory',
    ticket_id: 'WTC1234',
    application_id: 'APP9876',
    training_description_days: {
      theory: 30,
      practical: 45
    },
    status: 'Completed'
  };

  const totalDays = traineeData.training_description_days.theory + traineeData.training_description_days.practical;
  const progressPercent = (totalDays / 100) * 100;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <>
            <div className="detail-item"><span className="detail-label">Father's Name</span><span className="detail-value">{traineeData.father_name}</span></div>
            <div className="detail-item"><span className="detail-label">Mother's Name</span><span className="detail-value">{traineeData.mother_name}</span></div>
            <div className="detail-item"><span className="detail-label">Date of Birth</span><span className="detail-value">{traineeData.dob}</span></div>
            <div className="detail-item"><span className="detail-label">Phone</span><span className="detail-value">{traineeData.phone_no}</span></div>
            <div className="detail-item"><span className="detail-label">Email</span><span className="detail-value">{traineeData.email}</span></div>
          </>
        );
      case 'employment':
        return (
          <>
            <div className="detail-item"><span className="detail-label">Employee No.</span><span className="detail-value">{traineeData.employee_number}</span></div>
            <div className="detail-item"><span className="detail-label">Date of Appointment</span><span className="detail-value">{traineeData.date_of_appointment}</span></div>
            <div className="detail-item"><span className="detail-label">End Date</span><span className="detail-value">{traineeData.end_date}</span></div>
            <div className="detail-item"><span className="detail-label">Mode of Appointment</span><span className="detail-value">{traineeData.mode_of_appointment}</span></div>
            <div className="detail-item"><span className="detail-label">Category</span><span className="detail-value">{traineeData.category}</span></div>
            <div className="detail-item"><span className="detail-label">Blood Group</span><span className="detail-value">{traineeData.blood_group}</span></div>
            <div className="detail-item"><span className="detail-label">Marital Status</span><span className="detail-value">{traineeData.marital_status}</span></div>
            <div className="detail-item"><span className="detail-label">Nationality</span><span className="detail-value">{traineeData.nationality}</span></div>
          </>
        );
      case 'address':
        return (
          <>
            <div className="detail-item"><span className="detail-label">Address</span><span className="detail-value">{traineeData.address}</span></div>
            <div className="detail-item"><span className="detail-label">City</span><span className="detail-value">{traineeData.city}</span></div>
            <div className="detail-item"><span className="detail-label">State</span><span className="detail-value">{traineeData.state}</span></div>
          </>
        );
      case 'training':
        return (
          <>
            <div className="detail-item"><span className="detail-label">Ticket ID</span><span className="detail-value">{traineeData.ticket_id}</span></div>
            <div className="detail-item"><span className="detail-label">Training Description</span><span className="detail-value">{traineeData.trainee_description}</span></div>
            <div className="detail-item"><span className="detail-label">Training Period</span><span className="detail-value">{traineeData.training_period}</span></div>
            <div className="detail-item"><span className="detail-label">Unit/Custodian</span><span className="detail-value">{traineeData.unit_custodian_otherdetail}</span></div>
            <div className="detail-item"><span className="detail-label">Remarks</span><span className="detail-value">{traineeData.remarks}</span></div>
            <div className="detail-item"><span className="detail-label">Status</span><span className="detail-value status-badge">{traineeData.status}</span></div>
            <div className="detail-item">
              <span className="detail-label">Training Progress</span>
              <div className="detail-value training-progress"><div className="progress-fill" style={{ width: `${progressPercent}%` }}></div></div>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`details-page ${darkMode ? 'dark' : ''}`}>
      <div className="details-header">
        <img src={traineeData.picture} alt="Profile" className="header-image" />
        <div className="header-info">
          <h2>{traineeData.name}</h2>
          <p><strong>Email:</strong> {traineeData.email}</p>
          <p><strong>Phone:</strong> {traineeData.phone_no}</p>
        </div>
      </div>

      <div className="tabs">
        {['personal', 'employment', 'address', 'training'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="details-container">
        <div className="detail-section">
          <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Information</h3>
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;