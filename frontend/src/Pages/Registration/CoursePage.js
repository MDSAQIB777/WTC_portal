// CRITICAL ANALYSIS OF BOTH FILES:

/*
=== MAJOR ISSUES IDENTIFIED ===

1. **DATA FLOW INCONSISTENCY**:
   - CoursePage.js uses `ticket_id` from location.state
   - CourseForm.js uses `application_id` from location.state
   - Different localStorage keys and state management

2. **FORM FIELDS MISMATCH**:
   - CoursePage.js: Has batch, designation, moduleNumber, moduleName, stream fields
   - CourseForm.js: Only has traineeDescription, ticketNumber, designation, courseDuration, unitDetails, remarks
   - CoursePage.js has many fields that CourseForm.js doesn't use

3. **DYNAMIC LOADING LOGIC**:
   - CourseForm.js: Dynamically loads courseDuration, unitOptions, remarksOptions based on traineeDescription
   - CoursePage.js: Has static hardcoded options for everything

4. **VALIDATION LOGIC**:
   - Different required fields in both components
   - CoursePage.js validates more fields than CourseForm.js actually uses

5. **API INTEGRATION**:
   - CourseForm.js has proper API calls to fetch dependent data
   - CoursePage.js lacks this dynamic data fetching

6. **TICKET NUMBER HANDLING**:
   - CourseForm.js: Conditionally editable based on API response
   - CoursePage.js: Always uses ticket_id from props/localStorage

=== MODIFIED CoursePage.js ===
*/

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import '../../styles/RegistrationPage.css';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
  Card,
  CardContent,
  Divider,
  FormControl,
  InputLabel,
  Select,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import {
  Person as PersonIcon,
  School as SchoolIcon,
  // Business as BusinessIcon
} from '@mui/icons-material';

export default function CoursePage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // ✅ Fixed: Use application_id like CourseForm.js
  const [applicationId, setApplicationId] = useState(() => {
    return location.state?.application_id || localStorage.getItem('application_id') || '';
  });
  
  // ✅ Fixed: Simplified formData to match CourseForm.js exactly
  const [formData, setFormData] = useState({
    applicationId: '',
    ticketNumber: '',
    designation: '',
    courseDuration: '',
    traineeDescription: '',
    unitDetails: '',
    remarks: '',
    manualDesignation: '' // For manual designation input
  });

  // ✅ Fixed: Added dynamic options like CourseForm.js
  const [courseDurationOptions, setCourseDurationOptions] = useState([]);
  const [unitOptions, setUnitOptions] = useState([]);
  const [remarksOptions, setRemarksOptions] = useState([]);
  const [isTicketEditable, setIsTicketEditable] = useState(false);
  const [errors, setErrors] = useState({});

  // ✅ Fixed: Static options matching CourseForm.js
  const traineeDescriptionOptions = [
    "CG Apprentice Technician III",
    "RRB Apprentice Technician III", 
    "RRC Assistant Workshop",
    "CG Assistant Workshop",
    "GDCE App. Tech. III",
    "Refresher Course for Welders",
    "Refresher Course for Artisans",
    "Special Course on MIG/MAG Welding & Air Plasma Cutting",
    "Basic Welding Training for Beginners",
    "Pre-selection Coaching for JE Selection",
    "RRC Act Apprentice 1961",
    "Act Junior Apprentices",
    "Rail Kaushal Vikas Yojana",
    "Summer Vocation training"
  ];

  const designationOptions = [
    "Senior Technician",
    "Technician I", 
    "Technician II",
    "Technician III",
    "Workshop Assistant",
    "Degree Student",
    "Deploma Student",
    "Manual"
  ];

  // ✅ Fixed: Proper application_id handling
  useEffect(() => {
    if (location.state?.application_id) {
      setApplicationId(location.state.application_id);
      localStorage.setItem('application_id', location.state.application_id);
    }
  }, [location.state]);

  useEffect(() => {
    if (applicationId) {
      setFormData((prev) => ({ ...prev, applicationId: applicationId }));
    }
  }, [applicationId]);

  // ✅ Fixed: Added dynamic data fetching like CourseForm.js
  const handleTraineeDescriptionChange = async (value) => {
    setFormData(prev => ({ ...prev, traineeDescription: value }));
    
    if (errors.traineeDescription) {
      setErrors(prev => ({ ...prev, traineeDescription: '' }));
    }

    if (value) {
      try {
        // Fetch dependent options
        const response = await axios.get("http://localhost:5000/trainee/details", {
          params: { trainee_description: value }
        });
        
        // Fetch ticket ID
        const response2 = await axios.get("http://localhost:5000/trainee/traineeid", {
          params: { trainee_description: value }
        });

        console.log('Ticket ID response:', response2.data.ticket_id);
        console.log('Details response:', response);

        // Handle ticket number editability
        if (!response2.data.ticket_id) {
          setIsTicketEditable(true);
          setFormData(prev => ({ ...prev, ticketNumber: '' }));
        } else {
          setIsTicketEditable(false);
          setFormData(prev => ({ ...prev, ticketNumber: response2.data.ticket_id }));
        }

        // Update dynamic options
        if (response.data.length > 0) {
          const data = response.data[0];
          setCourseDurationOptions(data.training_period || []);
          setUnitOptions(data.unit_custodian_otherdetail || []);
          setRemarksOptions(data.remarks ? [data.remarks] : []);
        } else {
          setCourseDurationOptions([]);
          setUnitOptions([]);
          setRemarksOptions([]);
        }
      } catch (error) {
        console.error("Error fetching dependent fields:", error);
      }
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // ✅ Fixed: Simplified validation to match CourseForm.js requirements
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    
    let newErrors = {};
    
    // Required fields matching CourseForm.js
    const requiredFields = [
      'applicationId', 'traineeDescription', 'ticketNumber', 'designation', 
      'courseDuration', 'unitDetails', 'remarks'
    ];
    
    requiredFields.forEach(field => {
      if (!formData[field]) {
        newErrors[field] = 'This field is required.';
      }
    });

    // Manual designation validation
    if (formData.designation === 'Manual' && !formData.manualDesignation.trim()) {
      newErrors.manualDesignation = 'Please enter a designation.';
    }

    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      // ✅ Fixed: Payload structure matching CourseForm.js
      const payload = {
        application_id: formData.applicationId,
        ticket_id: formData.ticketNumber,
        trainee_description: formData.traineeDescription,
        unit_custodian_otherDetails: formData.unitDetails,
        training_period: formData.courseDuration,
        remarks: formData.remarks,
        designation: formData.designation === 'Manual' ? formData.manualDesignation : formData.designation
      };
      
      try {
        const response = await axios.post('http://localhost:5000/trainee/traineedetail', payload);
        console.log('API Response:', response.data);
        alert('Course submitted successfully!');
        navigate('/');
      } catch (error) {
        console.error('Submission failed:', error);
        alert('An error occurred during submission.');
      }
    }
  };

  return (
    <Container maxWidth="lg" className="container-course">
      <Paper elevation={0} className="paper-course">
        <Box className="centered-box">
          <Stepper activeStep={1} alternativeLabel className="stepper-course">
            <Step completed={true}>
              <StepLabel>Employee Information</StepLabel>
            </Step>
            <Step completed={false}>
              <StepLabel>Course Information</StepLabel>
            </Step>
          </Stepper>
          <SchoolIcon className="icon-large" />
          <Typography variant="h4" gutterBottom className="heading-main">
            Course Information Form
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Supervisor Training Center - Indian Railways
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Basic Information Section */}
            <Grid item xs={12}>
              <Card variant="outlined" className="card-section">
                <CardContent className="card-content-section">
                  <Box className="section-title">
                    <PersonIcon />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Basic Information
                    </Typography>
                  </Box>
                  <Divider className="divider-section" />
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Application Number"
                        value={formData.applicationId}
                        variant="outlined"
                        InputProps={{ readOnly: true }}
                        helperText="Auto-filled from previous step"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth required error={!!errors.traineeDescription}>
                        <InputLabel shrink={true}>Trainee Description</InputLabel>
                        <Select
                          value={formData.traineeDescription}
                          label="Trainee Description"
                          onChange={(e) => handleTraineeDescriptionChange(e.target.value)}
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">
                            Select Trainee Description
                          </MenuItem>
                          {traineeDescriptionOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>{item}</MenuItem>
                          ))}
                        </Select>
                        {errors.traineeDescription && (
                          <Typography variant="caption" color="error">{errors.traineeDescription}</Typography>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Ticket Number"
                        value={formData.ticketNumber}
                        onChange={(e) => handleInputChange('ticketNumber', e.target.value)}
                        variant="outlined"
                        placeholder={isTicketEditable ? "Enter Ticket Number" : ""}
                        required
                        error={!!errors.ticketNumber}
                        helperText={errors.ticketNumber || (isTicketEditable ? "Enter manually" : "Auto-filled based on trainee description")}
                        InputProps={{ readOnly: !isTicketEditable }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth required error={!!errors.designation}>
                        <InputLabel shrink={true}>Designation</InputLabel>
                        <Select
                          value={formData.designation}
                          label="Designation"
                          onChange={(e) => handleInputChange('designation', e.target.value)}
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">
                             Designation
                          </MenuItem>
                          {designationOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>{item}</MenuItem>
                          ))}
                        </Select>
                        {errors.designation && (
                          <Typography variant="caption" color="error">{errors.designation}</Typography>
                        )}
                      </FormControl>
                    </Grid>
                    {formData.designation === 'Manual' && (
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Enter Designation"
                          value={formData.manualDesignation}
                          onChange={(e) => handleInputChange('manualDesignation', e.target.value)}
                          variant="outlined"
                          required
                          error={!!errors.manualDesignation}
                          helperText={errors.manualDesignation}
                        />
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Course Details Section */}
            <Grid item xs={12}>
              <Card variant="outlined" className="card-section">
                <CardContent className="card-content-section">
                  <Box className="section-title">
                    <SchoolIcon />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Course Details
                    </Typography>
                  </Box>
                  <Divider className="divider-section" />
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth required error={!!errors.courseDuration}>
                        <InputLabel shrink={true}>Course Duration/Training Period</InputLabel>
                        <Select
                          value={formData.courseDuration}
                          label="Course Duration/Training Period"
                          onChange={(e) => handleInputChange('courseDuration', e.target.value)}
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">
                            Select Training Period
                          </MenuItem>
                          {courseDurationOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>{item}</MenuItem>
                          ))}
                        </Select>
                        {errors.courseDuration && (
                          <Typography variant="caption" color="error">{errors.courseDuration}</Typography>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth required error={!!errors.unitDetails}>
                        <InputLabel shrink={true}>Unit / Custodian Details</InputLabel>
                        <Select
                          value={formData.unitDetails}
                          label="Unit / Custodian Details"
                          onChange={(e) => handleInputChange('unitDetails', e.target.value)}
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">
                            Select Unit
                          </MenuItem>
                          {unitOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>{item}</MenuItem>
                          ))}
                        </Select>
                        {errors.unitDetails && (
                          <Typography variant="caption" color="error">{errors.unitDetails}</Typography>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth required error={!!errors.remarks}>
                        <InputLabel shrink={true}>Remarks</InputLabel>
                        <Select
                          value={formData.remarks}
                          label="Remarks"
                          onChange={(e) => handleInputChange('remarks', e.target.value)}
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">
                            Select Remarks
                          </MenuItem>
                          {remarksOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>{item}</MenuItem>
                          ))}
                        </Select>
                        {errors.remarks && (
                          <Typography variant="caption" color="error">{errors.remarks}</Typography>
                        )}
                      </FormControl>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          
          <Box className="submit-btn-box">
            <Button
              variant="contained"
              size="large"
              type="submit"
              className="submit-btn"
            >
              Submit Course Information
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}