                        /**Course work made by Harsh Singh */
/*Updated by Mohammad Sahil */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/RegistrationPage.css";
import { toast } from "react-toastify";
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
  Checkbox,
  CardContent,
  Divider,
  FormControl,
  InputLabel,
  Select,
  Stepper,
  Step,
  StepLabel,
  FormControlLabel,
} from "@mui/material";
import {
  Person as PersonIcon,
  School as SchoolIcon,
  // Business as BusinessIcon
} from "@mui/icons-material";

export default function CoursePage() {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Fixed: Use application_id like CourseForm.js
  const [applicationId, setApplicationId] = useState(() => {
    return (
      location.state?.application_id ||
      localStorage.getItem("application_id") ||
      ""
    );
  });

  // ✅ Fixed: Simplified formData to match CourseForm.js exactly
  const [formData, setFormData] = useState({
    applicationId: "",
    ticketNumber: "",
    designation: "",
    courseDuration: "",
    traineeDescription: "",
    unitDetails: "",
    end_date: "",
    remarks: "",
    manualDesignation: "", // For manual designation input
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
    "Summer Vocation training",
  ];

  const designationOptions = [
    "Senior Technician",
    "Technician I",
    "Technician II",
    "Technician III",
    "Workshop Assistant",
    "Degree Student",
    "Diploma Student",
  ];

  // ✅ Fixed: Proper application_id handling
  useEffect(() => {
    if (location.state?.application_id) {
      setApplicationId(location.state.application_id);
      localStorage.setItem("application_id", location.state.application_id);
    }
  }, [location.state]);

  useEffect(() => {
    if (applicationId) {
      setFormData((prev) => ({ ...prev, applicationId: applicationId }));
    }
  }, [applicationId]);

  // ✅ Fixed: Added dynamic data fetching like CourseForm.js
  const handleTraineeDescriptionChange = async (value) => {
    setFormData((prev) => ({ ...prev, traineeDescription: value }));

    if (errors.traineeDescription) {
      setErrors((prev) => ({ ...prev, traineeDescription: "" }));
    }

    if (value) {
      try {
        // Fetch dependent options
        const response = await axios.get(
          "http://localhost:5000/trainee/details",
          {
            params: { trainee_description: value },
          }
        );

        // Fetch ticket ID
        const response2 = await axios.get(
          "http://localhost:5000/trainee/traineeid",
          {
            params: { trainee_description: value },
          }
        );

        console.log("Ticket ID response:", response2.data.ticket_id);
        console.log("Details response:", response);

        // Handle ticket number editability
        if (!response2.data.ticket_id) {
          setIsTicketEditable(true);
          setFormData((prev) => ({ ...prev, ticketNumber: "" }));
        } else {
          setIsTicketEditable(false);
          setFormData((prev) => ({
            ...prev,
            ticketNumber: response2.data.ticket_id,
          }));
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

  const handleInputChange = async (field, value) => {
    
    if(field === 'courseDuration') {
      const data = {application_id : applicationId , training_period : value}
      const response = await axios.post('http://localhost:5000/users/updateEndDate' , 
        data,
        {
    headers: {
      'Content-Type': 'application/json'
    }
  }
      )
      const endDate = response.data.end_date.split('T')[0];
      console.log(endDate)
      setFormData((prev) =>({ ...prev , end_date : endDate}))
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  // ✅ Fixed: Simplified validation to match CourseForm.js requirements
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    let newErrors = {};

    // Required fields matching CourseForm.js
    const requiredFields = [
      "applicationId",
      "traineeDescription",
      "ticketNumber",
      "designation",
      "courseDuration",
      "unitDetails",
      "remarks",
    ];

    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = "This field is required.";
      }
    });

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
        end_date: formData.end_date,
        designation:
          formData.designation === "Manual"
            ? formData.manualDesignation
            : formData.designation,
      };

      try {
        const response = await axios.post(
          "http://localhost:5000/trainee/traineedetail",
          payload
        );
        console.log("API Response:", response.data);
        toast.success(
          " Workshop Registration completed! Redirecting to Homepage...."
        );
        setTimeout(() => navigate("/"), 1500);
      } catch (error) {
        console.error("Submission failed:", error);
        toast.error(`❌ Submission failed: ${error.message}`);
      }
    }
  };

  const updateRecordInDatabase = async (ticketNumber) => {
  try {
    const response = await fetch(`http://localhost:5000/trainee/recordupdate?ticketId=${ticketNumber}`);
    if (!response.ok) throw new Error('Update failed');
    // Optional: Show success notification
    console.log('Record updated successfully');
  } catch (error) {
    console.error('Update error:', error);
    // Optional: Show error notification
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
            Workshop Training Center - Indian Railways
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
                    <Typography
                      variant="h6"
                      color="textPrimary"
                      sx={{ fontWeight: 600 }}
                    >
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
                      <FormControl
                        fullWidth
                        required
                        error={!!errors.traineeDescription}
                      >
                        <InputLabel shrink={true}>
                          Trainee Description
                        </InputLabel>
                        <Select
                          value={formData.traineeDescription}
                          label="Trainee Description"
                          onChange={(e) =>
                            handleTraineeDescriptionChange(e.target.value)
                          }
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">
                            Select Trainee Description
                          </MenuItem>
                          {traineeDescriptionOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>
                              {item}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.traineeDescription && (
                          <Typography variant="caption" color="error">
                            {errors.traineeDescription}
                          </Typography>
                        )}
                      </FormControl>
                    </Grid>

                    <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Ticket Number"
                      value={formData.ticketNumber}
                      onChange={(e) => handleInputChange("ticketNumber", e.target.value)}
                      variant="outlined"
                      placeholder={isTicketEditable ? "Enter Ticket Number" : ""}
                      required
                      error={!!errors.ticketNumber}
                      helperText={
                        errors.ticketNumber ||
                        (isTicketEditable
                          ? "Enter manually"
                          : "Auto-filled based on trainee description")
                      }
                      InputProps={{ readOnly: !isTicketEditable }}
                    />
                    
                    {/* Add this checkbox below the TextField */}
                    <FormControlLabel
                      control={
                        <Checkbox
                          className="checkbox"
                          checked={formData.updateRecord}
                          onChange={(e) => {
                            handleInputChange("updateRecord", e.target.checked);
                            if (e.target.checked) {
                              updateRecordInDatabase(formData.ticketNumber);
                            }
                          }}
                          color="primary"
                        />
                      }
                      label="Update record count"
                    />
                  </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl
                        fullWidth
                        required
                        error={!!errors.designation}
                      >
                        <InputLabel shrink={true}>Designation</InputLabel>
                        <Select
                          value={formData.designation}
                          label="Designation"
                          onChange={(e) =>
                            handleInputChange("designation", e.target.value)
                          }
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">Designation</MenuItem>
                          {designationOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>
                              {item}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.designation && (
                          <Typography variant="caption" color="error">
                            {errors.designation}
                          </Typography>
                        )}
                      </FormControl>
                    </Grid>
                    {formData.designation === "Manual" && (
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Enter Designation"
                          value={formData.manualDesignation}
                          onChange={(e) =>
                            handleInputChange(
                              "manualDesignation",
                              e.target.value
                            )
                          }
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
                    <Typography
                      variant="h6"
                      color="textPrimary"
                      sx={{ fontWeight: 600 }}
                    >
                      Course Details
                    </Typography>
                  </Box>
                  <Divider className="divider-section" />
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <FormControl
                        fullWidth
                        required
                        error={!!errors.courseDuration}
                      >
                        <InputLabel shrink={true}>
                          Course Duration/Training Period
                        </InputLabel>
                        <Select
                          value={formData.courseDuration}
                          label="Course Duration/Training Period"
                          onChange={(e) =>
                            handleInputChange("courseDuration", e.target.value)
                          }
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">Select Training Period</MenuItem>
                          {courseDurationOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>
                              {item}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.courseDuration && (
                          <Typography variant="caption" color="error">
                            {errors.courseDuration}
                          </Typography>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl
                        fullWidth
                        required
                        error={!!errors.courseDuration}
                      >
                        <InputLabel shrink={true}>End Date</InputLabel>
                        <TextField
                          fullWidth
                          label="End Date"
                          name="end_date"
                          type="date"
                          value={formData.end_date}
                          onChange={(e) =>
                            handleInputChange("end_date", e.target.value)
                          }
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                          required
                        />
                        {errors.end_date && (
                          <Typography variant="caption" color="error">
                            {errors.end_date}
                          </Typography>
                        )}
                      </FormControl>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <FormControl
                        fullWidth
                        required
                        error={!!errors.unitDetails}
                      >
                        <InputLabel shrink={true}>
                          Unit / Custodian Details
                        </InputLabel>
                        <Select
                          value={formData.unitDetails}
                          label="Unit / Custodian Details"
                          onChange={(e) =>
                            handleInputChange("unitDetails", e.target.value)
                          }
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">Select Unit</MenuItem>
                          {unitOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>
                              {item}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.unitDetails && (
                          <Typography variant="caption" color="error">
                            {errors.unitDetails}
                          </Typography>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth required error={!!errors.remarks}>
                        <InputLabel shrink={true}>Remarks</InputLabel>
                        <Select
                          value={formData.remarks}
                          label="Remarks"
                          onChange={(e) =>
                            handleInputChange("remarks", e.target.value)
                          }
                          displayEmpty
                          notched
                        >
                          <MenuItem value="">Select Remarks</MenuItem>
                          {remarksOptions.map((item, index) => (
                            <MenuItem key={index} value={item}>
                              {item}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.remarks && (
                          <Typography variant="caption" color="error">
                            {errors.remarks}
                          </Typography>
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
