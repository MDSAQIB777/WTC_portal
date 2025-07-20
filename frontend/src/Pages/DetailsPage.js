import React, { useEffect, useState } from "react";
import "../styles/DetailsPage.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";
import { Cancel, CheckCircle } from "@mui/icons-material";

const DetailsPage = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState("personal");
  const { ticketId } = useParams();
  const [error, setError] = useState("");
  const [attendanceData, setAttendanceData] = useState([]);
  const [traineeData, setTraineeDetails] = useState({
    picture: "",
    name: "",
    father_name: "",
    mother_name: "",
    dob: "",
    date_of_appointment: "",
    end_date: "",
    category: "",
    blood_group: "",
    marital_status: "",
    employee_number: "",
    nationality: "",
    mode_of_appointment: "",
    email: "",
    phone_no: "",
    address: "",
    city: "",
    state: "",
    trainee_description: "",
    unit_custodian_otherdetail: "",
    training_period: "",
    remarks: "",
    application_id: "",
    training_description_days: {
      theory: 30,
      practical: 45,
    },
    status: "Completed",
  });

  const navigate = useNavigate();

  const isRecordCompleted = (record) => {
    return record.total_working_days && 
           record.total_working_days !== '' && 
           record.leave_taken !== '' && 
           record.official_holidays !== '';
  };

  const formatDateToDisplay = (dateStr) => {
    if (!dateStr) return '';
    dateStr = (new Date(dateStr).toLocaleDateString());
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  useEffect(() => {
    const fetchTrainee = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/users/getUserDetails?ticket_id=${ticketId}`
        );
        const record = response?.data?.details;
        if (!record) {
          alert("Ticket not found.");
          setError("Ticket Id is invalid");
          return;
        }
        const response2 = await axios.get(`http://localhost:5000/attendence/monthPrefill?ticket_id=${ticketId}`);
        setAttendanceData(response2.data);
        setTraineeDetails({
          picture: `http://localhost:5000/students_images/${record?.picture}`,
          name: record?.name || "",
          father_name: record?.father_name,
          mother_name: record?.mother_name,
          email: record?.email,
          phone_no: record?.phone_no,
          dob: record.dob ? formatDateToDisplay(record.dob) : "",
          employee_number: record?.employee_number,
          mode_of_appointment: record?.mode_of_appointment,
          category: record?.category,
          blood_group: record?.blood_group,
          marital_status: record?.marital_status,
          nationality: record?.nationality,
          trainee_description: record?.trainee_description,
          designation: record?.designation,
          training_period: record?.training_period,
          unit_custodian_otherdetail: record?.unit_custodian_otherdetails || "",
          remarks: record?.remarks,
          status: record?.status,
          date_of_appointment: record.date_of_appointment ? formatDateToDisplay(record.date_of_appointment) : "",
          end_date: record.end_date ? formatDateToDisplay(record.end_date) : "",
        });
      } catch (error) {
        console.log(error);
        setError("Something went wrong");
      }
    };

    fetchTrainee();
  }, [ticketId]);

  if (!ticketId || error) {
    return (
      <>
        <div className="errorBox">
          <h1 className="errorText">
            {error ? error : "TicketId is required"}
          </h1>
          <Button onClick={() => navigate("/filter")}>Go to filter page</Button>
        </div>
      </>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "personal":
        return (
          <>
            <div className="detail-item">
              <span className="detail-label">Father's Name</span>
              <span className="detail-value">{traineeData?.father_name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Mother's Name</span>
              <span className="detail-value">{traineeData?.mother_name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Date of Birth</span>
              <span className="detail-value">{traineeData?.dob}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone</span>
              <span className="detail-value">{traineeData?.phone_no}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email</span>
              <span className="detail-value">{traineeData?.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Category</span>
              <span className="detail-value">{traineeData?.category}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Blood Group</span>
              <span className="detail-value">{traineeData?.blood_group}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Marital Status</span>
              <span className="detail-value">
                {traineeData?.marital_status}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Nationality</span>
              <span className="detail-value">{traineeData?.nationality}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Employee No.</span>
              <span className="detail-value">
                {traineeData?.employee_number}
              </span>
            </div>
          </>
        );

      case "training":
        return (
          <>
            <div className="detail-item">
              <span className="detail-label">Ticket ID</span>
              <span className="detail-value">{ticketId}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Training Description</span>
              <span className="detail-value">
                {traineeData?.trainee_description}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Designation</span>
              <span className="detail-value">{traineeData?.designation}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Mode of Appointment</span>
              <span className="detail-value">
                {traineeData?.mode_of_appointment}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Unit/Custodian</span>
              <span className="detail-value">
                {traineeData?.unit_custodian_otherdetail}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Remarks</span>
              <span className="detail-value">{traineeData?.remarks}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Training Period</span>
              <span className="detail-value">
                {traineeData?.training_period}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Date of Appointment</span>
              <span className="detail-value">
                {traineeData?.date_of_appointment}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">End Date</span>
              <span className="detail-value">{traineeData?.end_date}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Status</span>
              <span className="detail-value">{traineeData?.status}</span>
            </div>
          </>
        );

      case "attendance":
        return (
          <>
            <TableContainer className="styled-table-container">
              <Table>
                <TableHead className="styled-table-head">
                  <TableRow>
                    <TableCell className="table-header">
                      <strong>Month</strong>
                    </TableCell>
                    <TableCell className="table-header">
                      <strong>Total Working Days</strong>
                    </TableCell>
                    <TableCell className="table-header">
                      <strong>Leave Taken</strong>
                    </TableCell>
                    <TableCell className="table-header">
                      <strong>Official Holidays</strong>
                    </TableCell>
                    <TableCell className="table-header">
                      <strong>Percentage</strong>
                    </TableCell>
                    <TableCell className="table-header">
                      <strong>Status</strong>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {attendanceData.map((row, index) => {
                    
                    return (
                      <TableRow key={index}>
                        <TableCell>{row.month}</TableCell>
                        <TableCell
                          className={`editable-cell`}
                        >
                        
                            {row.total_working_days || "-"}
                        
                        </TableCell>
                        <TableCell
                          className={`editable-cell`}
                        >
                          {row.leave_taken || "-"}
                        </TableCell>
                        <TableCell
                          className={`editable-cell`}
                        >
                          
                            {row.official_holidays || "-"}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={`${row.percentage || 0}%`}
                            className={`percentage-chip ${
                              row.percentage >= 75
                                ? "success"
                                : row.percentage >= 50
                                ? "warning"
                                : "error"
                            }`}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          {isRecordCompleted(row) ? (
                            <Chip
                              icon={<CheckCircle />}
                              label="Completed"
                              color="success"
                              size="small"
                            />
                          ) : (
                            <Chip
                              icon={<Cancel />}
                              label="Pending"
                              color="warning"
                              size="small"
                            />
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`details-page ${darkMode ? "dark" : ""}`}>
      <div className="details-header">
        <img
          src={traineeData?.picture}
          alt="Profile"
          className="header-image"
        />
        <div className="header-info">
          <h2>{traineeData?.name}</h2>
          <p>
            <strong>Email:</strong> {traineeData?.email}
          </p>
          <p>
            <strong>Phone:</strong> {traineeData?.phone_no}
          </p>
        </div>
      </div>

      <div className="tabs">
        {["personal", "training", "attendance"].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="details-container">
        <div className="detail-section">
          <h3>
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Information
          </h3>
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;
