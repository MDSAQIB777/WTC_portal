import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Box,
  Divider,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar
} from '@mui/material';
import {
  CalendarToday,
  Save,
  GetApp,
  Person,
  CheckCircle,
  Cancel,
  Warning,
  Edit,
  PictureAsPdf
} from '@mui/icons-material';
import "../styles/AttendancePage.css";

const AttendanceManagementSystem = () => {
  const [ticketId, setTicketId] = useState('');
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [employeeData, setEmployeeData] = useState(null);
  const [attendanceData, setAttendanceData] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [validationErrors, setValidationErrors] = useState({});

  // Mock data for demonstration
  const mockEmployeeData = {
    ticket_id: 'RRB_b798f',
    name: 'John Doe',
    appointment_month: 'January 2023',
    designation: 'Supervisor Trainee',
    unit: 'Northern Railway'
  };

  const mockAttendanceData = [
    {
      month: 'January 2023',
      total_working_days: '24',
      leave_taken: '0',
      official_holidays: '2',
      percentage: 100
    },
    {
      month: 'February 2023',
      total_working_days: '28',
      leave_taken: '2',
      official_holidays: '3',
      percentage: 93
    },
    {
      month: 'March 2023',
      total_working_days: '26',
      leave_taken: '1',
      official_holidays: '2',
      percentage: 96
    },
    {
      month: 'April 2023',
      total_working_days: '25',
      leave_taken: '0',
      official_holidays: '3',
      percentage: 100
    },
    {
      month: 'May 2023',
      total_working_days: '',
      leave_taken: '',
      official_holidays: '',
      percentage: 0
    }
  ];

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 's' && isEditing) {
        e.preventDefault();
        handleSaveChanges();
      }
      if (e.key === 'Escape' && isEditing) {
        handleCancelEdit();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isEditing]);

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleTicketSubmit = async () => {
    if (!ticketId.trim()) {
      setMessage({ type: 'error', text: 'Please enter a valid Ticket ID' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });
    setEmployeeData(null);
    setAttendanceData([]);

    try {
      // API call to fetch employee data
      // GET /attendance/monthProfile?ticket_id=RRB_b798f
      const response = await fetch(`/attendance/monthProfile?ticket_id=${ticketId}`);
      
      if (response.ok) {
        const data = await response.json();
        setEmployeeData(mockEmployeeData); // Replace with actual employee data from API
        setAttendanceData(data); // Use actual attendance data from API
        setOriginalData(JSON.parse(JSON.stringify(data)));
        setMessage({ type: 'success', text: 'Employee data loaded successfully' });
      } else {
        throw new Error('Failed to fetch data');
      }
    } catch (error) {
      // Simulate API call for demo
      setTimeout(() => {
        setEmployeeData(mockEmployeeData);
        setAttendanceData(mockAttendanceData);
        setOriginalData(JSON.parse(JSON.stringify(mockAttendanceData)));
        setMessage({ type: 'success', text: 'Employee data loaded successfully' });
        setLoading(false);
      }, 1500);
      return;
    }
    
    setLoading(false);
  };

  const validateAttendanceEntry = (monthIndex, field, value) => {
    const errors = { ...validationErrors };
    const key = `${monthIndex}-${field}`;
    
    // Remove existing error
    delete errors[key];
    
    if (value === '') {
      errors[key] = 'This field is required';
    } else {
      const numValue = parseInt(value);
      if (isNaN(numValue) || numValue < 0) {
        errors[key] = 'Must be a non-negative number';
      } else if (numValue > 31) {
        errors[key] = 'Cannot exceed 31 days';
      } else if (field === 'leave_taken' || field === 'official_holidays') {
        const totalDays = parseInt(attendanceData[monthIndex].total_working_days) || 0;
        if (numValue > totalDays) {
          errors[key] = `Cannot exceed total working days (${totalDays})`;
        }
      }
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAttendanceChange = (monthIndex, field, value) => {
    // Only allow numeric input and empty string
    if (value !== '' && !/^\d+$/.test(value)) {
      return;
    }
    
    const updatedData = [...attendanceData];
    updatedData[monthIndex][field] = value;
    
    // Calculate percentage if all fields are filled
    const { total_working_days, leave_taken, official_holidays } = updatedData[monthIndex];
    if (total_working_days && leave_taken !== '' && official_holidays !== '') {
      const totalDays = parseInt(total_working_days);
      const leaveDays = parseInt(leave_taken);
      const holidayDays = parseInt(official_holidays);
      const attended_days = totalDays - leaveDays;
      const percentage = totalDays > 0 ? Math.round((attended_days / totalDays) * 100) : 0;
      updatedData[monthIndex].percentage = Math.max(0, Math.min(100, percentage));
    }
    
    setAttendanceData(updatedData);
    validateAttendanceEntry(monthIndex, field, value);
  };

  const hasUnsavedChanges = () => {
    return attendanceData.some((item, index) => {
      const original = originalData[index];
      return (
        item.total_working_days !== original.total_working_days ||
        item.leave_taken !== original.leave_taken ||
        item.official_holidays !== original.official_holidays
      );
    });
  };

  const handleEditToggle = () => {
    if (isEditing && hasUnsavedChanges()) {
      setConfirmDialog(true);
    } else {
      setIsEditing(!isEditing);
      if (!isEditing) {
        setValidationErrors({});
      }
    }
  };

  const handleCancelEdit = () => {
    setAttendanceData(JSON.parse(JSON.stringify(originalData)));
    setIsEditing(false);
    setValidationErrors({});
    setConfirmDialog(false);
    showSnackbar('Changes cancelled', 'info');
  };

  const handleSaveChanges = async () => {
    // Validate all fields
    let hasErrors = false;
    attendanceData.forEach((item, index) => {
      ['total_working_days', 'leave_taken', 'official_holidays'].forEach(field => {
        if (!validateAttendanceEntry(index, field, item[field])) {
          hasErrors = true;
        }
      });
    });

    if (hasErrors) {
      showSnackbar('Please fix validation errors before saving', 'error');
      return;
    }

    setSaveLoading(true);
    
    try {
      // API call to save attendance data
      // POST /attendance/attendancesave
      const dataToSave = {
        ticket_id: ticketId,
        attendanceData: attendanceData
      };
      
      const response = await fetch('/attendance/attendancesave', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSave)
      });

      if (response.ok) {
        const result = await response.json();
        setOriginalData(JSON.parse(JSON.stringify(attendanceData)));
        setIsEditing(false);
        setValidationErrors({});
        showSnackbar('Attendance saved successfully!', 'success');
      } else {
        throw new Error('Failed to save attendance');
      }
    } catch (error) {
      // Simulate API call for demo
      setTimeout(() => {
        setOriginalData(JSON.parse(JSON.stringify(attendanceData)));
        setIsEditing(false);
        setValidationErrors({});
        setSaveLoading(false);
        showSnackbar('Attendance saved successfully!', 'success');
      }, 1000);
      return;
    }
    
    setSaveLoading(false);
  };

  // Fixed PDF download function
  const handleDownloadReport = async () => {
    try {
      // Dynamically import jsPDF
      const { jsPDF } = await import('jspdf');
      const autoTable = (await import('jspdf-autotable')).default;
      
      // Create new PDF document
      const doc = new jsPDF();
      
      // Set document properties
      doc.setProperties({
        title: `Attendance Report - ${employeeData.name}`,
        subject: 'Employee Attendance Report',
        author: 'Attendance Management System',
        creator: 'Indian Railways - Workshop Training Center'
      });

      // Add header
      doc.setFontSize(20);
      doc.setTextColor(25, 118, 210); // Blue color
      doc.setFont(undefined, 'bold');
      doc.text('ATTENDANCE REPORT', 20, 20);
      
      // Add a line under header
      doc.setDrawColor(25, 118, 210);
      doc.line(20, 25, 190, 25);
      
      // Employee Information Section
      doc.setFontSize(14);
      doc.setTextColor(0, 0, 0);
      doc.setFont(undefined, 'bold');
      doc.text('Employee Information', 20, 40);
      
      doc.setFontSize(10);
      const employeeInfo = [
        ['Ticket ID:', employeeData.ticket_id],
        ['Employee Name:', employeeData.name],
        ['Appointment Month:', employeeData.appointment_month],
        ['Designation:', employeeData.designation],
        ['Unit:', employeeData.unit || 'Northern Railway']
      ];
      
      let yPosition = 48;
      employeeInfo.forEach(([label, value]) => {
        doc.setFont(undefined, 'bold');
        doc.text(label, 20, yPosition);
        doc.setFont(undefined, 'normal');
        doc.text(value, 70, yPosition);
        yPosition += 8;
      });

      // Attendance Details Section
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('Attendance Details', 20, yPosition + 15);
      
      // Prepare table data - only include rows with data
      const tableData = attendanceData
        .filter(row => row.total_working_days && row.total_working_days !== '')
        .map(row => [
          row.month,
          row.total_working_days,
          row.leave_taken,
          row.official_holidays,
          `${row.percentage}%`
        ]);
      
      // Add table using autoTable
      autoTable(doc, {
        head: [['Month', 'Total Working Days', 'Leave Taken', 'Official Holidays', 'Attendance %']],
        body: tableData,
        startY: yPosition + 25,
        margin: { left: 20 },
        theme: 'striped',
        headStyles: {
          fillColor: [25, 118, 210],
          textColor: [255, 255, 255],
          fontStyle: 'bold'
        },
        bodyStyles: {
          fontSize: 10
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        columnStyles: {
          0: { cellWidth: 40 },
          1: { cellWidth: 30, halign: 'center' },
          2: { cellWidth: 25, halign: 'center' },
          3: { cellWidth: 30, halign: 'center' },
          4: { cellWidth: 25, halign: 'center' }
        }
      });
      
      // Summary Statistics
      const finalY = doc.lastAutoTable.finalY + 20;
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('Summary Statistics', 20, finalY);
      
      const overallPercentage = getOverallAttendancePercentage();
      const totalWorkingDays = attendanceData.reduce((sum, item) => sum + parseInt(item.total_working_days || 0), 0);
      const totalLeave = attendanceData.reduce((sum, item) => sum + parseInt(item.leave_taken || 0), 0);
      const totalHolidays = attendanceData.reduce((sum, item) => sum + parseInt(item.official_holidays || 0), 0);
      
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      
      // Create summary box
      const summaryData = [
        ['Overall Attendance Percentage', `${overallPercentage}%`],
        ['Total Working Days', totalWorkingDays.toString()],
        ['Total Leave Taken', totalLeave.toString()],
        ['Total Official Holidays', totalHolidays.toString()],
        ['Months Completed', getProgressStats().completedMonths.toString()],
        ['Months Pending', getProgressStats().pendingMonths.toString()]
      ];
      
      autoTable(doc, {
        body: summaryData,
        startY: finalY + 10,
        margin: { left: 17 },
        theme: 'plain',
        styles: {
          fontSize: 10,
          cellPadding: 3
        },
        columnStyles: {
          0: { fontStyle: 'bold', cellWidth: 80 },
          1: { halign: 'center', cellWidth: 40 }
        }
      });
      
      // Add footer
      const pageCount = doc.internal.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.text(
          `Generated on: ${new Date().toLocaleString()}`,
          20,
          doc.internal.pageSize.height - 10
        );
        doc.text(
          `Page ${i} of ${pageCount}`,
          doc.internal.pageSize.width - 30,
          doc.internal.pageSize.height - 10
        );
      }
      
      // Save the PDF
      const filename = `attendance_report_${employeeData.ticket_id}_${new Date().toISOString().split('T')[0]}.pdf`;
      doc.save(filename);
      
      showSnackbar('Report downloaded successfully!', 'success');
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      showSnackbar('Failed to download report. Please try again.', 'error');
    }
  };

  const getOverallAttendancePercentage = () => {
    const validData = attendanceData.filter(item => item.total_working_days && item.total_working_days !== '');
    if (validData.length === 0) return 0;
    
    const totalDays = validData.reduce((sum, item) => sum + parseInt(item.total_working_days || 0), 0);
    const totalLeave = validData.reduce((sum, item) => sum + parseInt(item.leave_taken || 0), 0);
    const attendedDays = totalDays - totalLeave;
    
    return totalDays > 0 ? Math.round((attendedDays / totalDays) * 100) : 0;
  };

  const getProgressStats = () => {
    const totalMonths = attendanceData.length;
    const completedMonths = attendanceData.filter(item => item.total_working_days && item.total_working_days !== '').length;
    const pendingMonths = totalMonths - completedMonths;
    
    return { totalMonths, completedMonths, pendingMonths };
  };

  // Check if a record is completed (has all required data)
  const isRecordCompleted = (record) => {
    return record.total_working_days && 
           record.total_working_days !== '' && 
           record.leave_taken !== '' && 
           record.official_holidays !== '';
  };

  const renderActionButton = () => {
    if (isEditing) {
      return (
        <Button
          className="styled-button save-button"
          variant="contained"
          onClick={handleSaveChanges}
          disabled={saveLoading || Object.keys(validationErrors).length > 0}
          startIcon={saveLoading ? <CircularProgress size={20} /> : <Save />}
        >
          {saveLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      );
    }
    
    return (
      <Button
        className="styled-button download-button"
        variant="contained"
        onClick={handleDownloadReport}
        startIcon={<PictureAsPdf />}
      >
        Download Report
      </Button>
    );
  };

  return (
    <Container maxWidth="lg" className="attendance-container">
      {/* Header */}
      <Box textAlign="center" mb={6}>
        <Box display="flex" justifyContent="center" alignItems="center" mb={2}>
          <CalendarToday className="header-icon" />
          <Typography variant="h4" className="header-title">
            Attendance Management System
          </Typography>
        </Box>
        <Typography variant="body1" className="header-subtitle">
          Workshop Training Center - Indian Railways
        </Typography>
      </Box>

      {/* Ticket ID Input */}
      <Paper className="styled-paper">
        <Typography variant="h6" mb={4} className="section-title">
          Enter Ticket ID
        </Typography>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              label="Ticket ID"
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value)}
              placeholder="Enter ticket ID (e.g., RRB_b798f)"
              variant="outlined"
              InputProps={{
                startAdornment: <Person className="input-icon" />
              }}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleTicketSubmit();
                }
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Button
              className="styled-button load-button"
              variant="contained"
              onClick={handleTicketSubmit}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : <Person />}
              fullWidth
            >
              {loading ? 'Loading...' : 'Load Employee Data'}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Messages */}
      {message.text && (
        <Alert severity={message.type} sx={{ mb: 3 }}>
          {message.text}
        </Alert>
      )}

      {/* Employee Information */}
      {employeeData && (
        <Paper className="styled-paper">
          <Typography variant="h6" mb={3} className="section-title">
            Employee Information
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Ticket ID"
                value={employeeData.ticket_id}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Employee Name"
                value={employeeData.name}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Appointment Month"
                value={employeeData.appointment_month}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Designation"
                value={employeeData.designation}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
            </Grid>
          </Grid>
        </Paper>
      )}

      {/* Attendance Data */}
      {attendanceData.length > 0 && (
        <Paper className="styled-paper">
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
            <Box>
              <Typography variant="h6" className="section-title">
                Attendance Details
              </Typography>
              <Typography variant="body2" className="section-subtitle" color={'textSecondary'}>
                From {employeeData.appointment_month} to Present Month
              </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={isEditing}
                    onChange={handleEditToggle}
                    disabled={saveLoading}
                  />
                }
                label={
                  <Box display="flex" alignItems="center">
                    <Edit className="switch-icon" />
                    Edit Mode
                  </Box>
                }
              />
              {renderActionButton()}
            </Box>
          </Box>

          {/* Progress Indicator */}
          <Box mb={4}>
            <Typography variant="body2" className="progress-text" color={'textSecondary'} gutterBottom>
              Progress: {getProgressStats().completedMonths} of {getProgressStats().totalMonths} months completed
            </Typography>
            <Box display="flex" alignItems="center" gap={2}>
              <Chip
                icon={<CheckCircle />}
                label={`${getProgressStats().completedMonths} Completed`}
                color="success"
                size="small"
              />
              <Chip
                icon={<Warning />}
                label={`${getProgressStats().pendingMonths} Pending`}
                color="warning"
                size="small"
              />
            </Box>
          </Box>

          <TableContainer className="styled-table-container">
            <Table>
              <TableHead className="styled-table-head">
                <TableRow>
                  <TableCell className="table-header"><strong>Month</strong></TableCell>
                  <TableCell className="table-header"><strong>Total Working Days</strong></TableCell>
                  <TableCell className="table-header"><strong>Leave Taken</strong></TableCell>
                  <TableCell className="table-header"><strong>Official Holidays</strong></TableCell>
                  <TableCell className="table-header"><strong>Percentage</strong></TableCell>
                  <TableCell className="table-header"><strong>Status</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendanceData.map((row, index) => {
                  const hasChanges = originalData[index] && (
                    row.total_working_days !== originalData[index].total_working_days ||
                    row.leave_taken !== originalData[index].leave_taken ||
                    row.official_holidays !== originalData[index].official_holidays
                  );
                  
                  return (
                    <TableRow key={index}>
                      <TableCell>{row.month}</TableCell>
                      <TableCell className={`editable-cell ${isEditing ? 'editable' : ''} ${hasChanges ? 'has-changes' : ''}`}>
                        {isEditing ? (
                          <TextField
                            size="small"
                            value={row.total_working_days}
                            onChange={(e) => handleAttendanceChange(index, 'total_working_days', e.target.value)}
                            error={!!validationErrors[`${index}-total_working_days`]}
                            helperText={validationErrors[`${index}-total_working_days`]}
                            placeholder="0"
                            className="table-input"
                          />
                        ) : (
                          row.total_working_days || '-'
                        )}
                      </TableCell>
                      <TableCell className={`editable-cell ${isEditing ? 'editable' : ''} ${hasChanges ? 'has-changes' : ''}`}>
                        {isEditing ? (
                          <TextField
                            size="small"
                            value={row.leave_taken}
                            onChange={(e) => handleAttendanceChange(index, 'leave_taken', e.target.value)}
                            error={!!validationErrors[`${index}-leave_taken`]}
                            helperText={validationErrors[`${index}-leave_taken`]}
                            placeholder="0"
                            className="table-input"
                          />
                        ) : (
                          row.leave_taken || '-'
                        )}
                      </TableCell>
                      <TableCell className={`editable-cell ${isEditing ? 'editable' : ''} ${hasChanges ? 'has-changes' : ''}`}>
                        {isEditing ? (
                          <TextField
                            size="small"
                            value={row.official_holidays}
                            onChange={(e) => handleAttendanceChange(index, 'official_holidays', e.target.value)}
                            error={!!validationErrors[`${index}-official_holidays`]}
                            helperText={validationErrors[`${index}-official_holidays`]}
                            placeholder="0"
                            className="table-input"
                          />
                        ) : (
                          row.official_holidays || '-'
                        )}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={`${row.percentage}%`}
                          className={`percentage-chip ${row.percentage >= 75 ? 'success' : row.percentage >= 50 ? 'warning' : 'error'}`}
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

          {/* Overall Statistics */}
          <Box mt={4}>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Card className="stats-card primary">
                  <CardContent className="stats-content">
                    <Typography variant="h4" className="stats-number">
                      {getOverallAttendancePercentage()}%
                    </Typography>
                    <Typography variant="body2" className="stats-label">
                      Overall Attendance
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card className="stats-card success">
                  <CardContent className="stats-content">
                    <Typography variant="h4" className="stats-number">
                      {attendanceData.reduce((sum, item) => sum + parseInt(item.total_working_days || 0), 0)}
                    </Typography>
                    <Typography variant="body2" className="stats-label">
                      Total Working Days
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card className="stats-card warning">
                  <CardContent className="stats-content">
                    <Typography variant="h4" className="stats-number">
                      {attendanceData.reduce((sum, item) => sum + parseInt(item.leave_taken || 0), 0)}
                    </Typography>
                    <Typography variant="body2" className="stats-label">
                      Total Leave Taken
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      )}

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)}>
        <DialogTitle>Unsaved Changes</DialogTitle>
        <DialogContent>
          <Typography>
            You have unsaved changes. Do you want to discard them?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog(false)}>Cancel</Button>
          <Button onClick={handleCancelEdit} color="warning">
            Discard Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default AttendanceManagementSystem;