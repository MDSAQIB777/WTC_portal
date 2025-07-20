                        /**Registration made by Muklendra Pratap Rao */

import React, { useState } from "react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import "../../styles/RegistrationPage.css";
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
  StepLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  Person as PersonIcon,
  Business as BusinessIcon,
  AccountCircle as AccountCircleIcon,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function EmployeeRegistrationPage() {
  const navigate = useNavigate();

  // Using the same field structure as RegistrationForm.js
  const [formData, setFormData] = useState({
    picture: null,
    name: "",
    father_name: "",
    mother_name: "",
    email: "",
    phone_no: "",
    employee_number: "",
    nationality: "",
    category: "",
    blood_group: "",
    marital_status: "",
    dob: "",
    date_of_appointment: "",
    mode_of_appointment: "",
  });

  const [applicationId, setApplicationId] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "error",
  });
  const [emailError, setEmailError] = useState("");
  const [errors, setErrors] = useState({ name: "", fName: "", mName: "" });

  const showError = (msg) => {
    setSnack({ open: true, message: msg, severity: "error" });
  };

  const validateName = (name) => {
    const nameRegex = /^[a-zA-Z\s'-]+$/; // Allows alphabets, spaces, hyphens, and apostrophes
    if (!name.trim()) return "Name is required";
    if (!nameRegex.test(name.trim()))
      return "Only alphabets, spaces, hyphens, and apostrophes allowed";
    return "";
  };
  const handleChange = (e) => {
    const { name, value ,type } = e.target;
    
    // Handle mobile number input validation
    if (name === "phone_no") {
      
      const onlyNums = value.replace(/[^0-9]/g, "");
      setFormData({ ...formData, phone_no: onlyNums });
      return;
    }

    // Validate name field
    if (name === "name") {
      
      const errorMsg = validateName(value);
      setErrors({ ...errors, name: errorMsg });
    }

    //Validate father's name field
    if (name === "father_name") {
      const errorMsg = validateName(value);
      setErrors({ ...errors, fName: errorMsg });
    }

    //Validate mother's name field
    if (name === "mother_name") {
      const errorMsg = validateName(value);
      setErrors({ ...errors, mName: errorMsg });
    }

    if(name === "nationality") {
      console.log(value)
      const lettersOnly = value.replace(/[^a-zA-Z\s]/g, '');
      setFormData({ ...formData, [name]: lettersOnly });
      return;

    }
    if (type === "file") {
      const file = e.target.files[0];
      if (!file) return;

      const validTypes = ["image/jpeg", "image/jpg"];
      if (!validTypes.includes(file.type)) {
        showError("Only JPG or JPEG images are allowed.");
        return;
      }
      if (file.size > 1024 * 1024) {
        showError("Image size should not exceed 1MB.");
        return;
      }

      setFormData({ ...formData, [name]: file });
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      if (name === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setEmailError(emailRegex.test(value) ? "" : "Invalid email format");
      }
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showError("Invalid email format.");
      return false;
    }

    const dobDate = new Date(formData.dob);
    const today = new Date();
    const age = today.getFullYear() - dobDate.getFullYear();
    const monthDiff = today.getMonth() - dobDate.getMonth();
    const dayDiff = today.getDate() - dobDate.getDate();
    const mobile = formData.phone_no;
    if(mobile.length < 10) {
      toast.error("Mobile number must be at least 10 digits.");
      return false;
    }
    if (
      age < 18 ||
      (age === 18 && monthDiff < 0) ||
      (age === 18 && monthDiff === 0 && dayDiff < 0)
    ) {
      toast.error("You must be at least 18 years old.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);

    if (!validateForm()) return;

    const generatedId = `application_${uuidv4()
      .replace(/-/g, "")
      .substring(0, 6)}`;
    setApplicationId(generatedId);

    const formPayload = new FormData();
    formPayload.append("application_id", generatedId);
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null) {
        if(key === "picture") {
          formPayload.append(key, value);
        }else {
          formPayload.append(key , value.trim());

        }
      }
    });
    console.log("Form Payload:", formPayload);

    try {
      const response = await axios.post(
        "http://localhost:5000/users/register",
        formPayload,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.status === 200 || response.status === 201) {
        setOpenDialog(true);
        toast.success(
          "Registration successful! Application ID: " + generatedId
        );
      }
    } catch (error) {
      // const msg = error?.response?.data?.message || "Submission error.";
      console.error("Registration error:", error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const handleDialogYes = () => {
    setFormData({
      picture: null,
      name: "",
      father_name: "",
      mother_name: "",
      email: "",
      phone_no: "",
      employee_number: "",
      nationality: "",
      category: "",
      blood_group: "",
      marital_status: "",
      dob: "",
      date_of_appointment: "",
      mode_of_appointment: "",
    });
    setPreviewUrl(null);
    setOpenDialog(false);
    navigate("/course-info", { state: { application_id: applicationId } });
  };

  const handleDialogClose = async () => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/users/deleteUser?application_id=${applicationId}`
      );
      if (response.status === 200) {
        setOpenDialog(false);
        setApplicationId(null);
        setFormData({
          picture: null,
          name: "",
          father_name: "",
          mother_name: "",
          email: "",
          phone_no: "",
          employee_number: "",
          nationality: "",
          category: "",
          blood_group: "",
          marital_status: "",
          dob: "",
          date_of_appointment: "",
          mode_of_appointment: "",
        });
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Error deleting user. Please try again.");
    }
  };

  return (
    <Container maxWidth="lg" className="container-course">
      <Paper elevation={0} className="paper-course">
        <Box className="centered-box">
          <Stepper activeStep={0} alternativeLabel className="stepper-course">
            <Step completed={false}>
              <StepLabel>Employee Information</StepLabel>
            </Step>
            <Step completed={false}>
              <StepLabel>Course Information</StepLabel>
            </Step>
          </Stepper>
          <PersonIcon className="icon-large" />
          <Typography variant="h4" gutterBottom className="heading-main">
            Employee Registration Form
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Workshop Training Center - Indian Railways
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          {/* Upload Photo Section at the top, centered */}
          <Box className="submit-btn-box" style={{ marginBottom: 32 }}>
            <Card
              variant="outlined"
              style={{
                padding: 24,
                borderRadius: 16,
                maxWidth: 350,
                width: "100%",
              }}
            >
              <CardContent>
                <Box
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Box>
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Profile Preview"
                        style={{
                          width: 120,
                          height: 120,
                          objectFit: "cover",
                          borderRadius: "50%",
                          background: "#eee",
                          marginBottom: 16,
                        }}
                      />
                    ) : (
                      <AccountCircleIcon
                        sx={{
                          fontSize: 120,
                          color: "grey.400",
                          mb: 2,
                          background: "#eee",
                          borderRadius: "50%",
                        }}
                      />
                    )}
                  </Box>
                  <input
                    accept="image/jpeg,image/jpg"
                    style={{ display: "none" }}
                    id="profile-upload-input"
                    type="file"
                    name="picture"
                    onChange={handleChange}
                  />
                  <label htmlFor="profile-upload-input">
                    <Button variant="contained" component="span" sx={{ mb: 1 }}>
                      Upload Photo{" "}
                      <Typography
                        component="span"
                        color="error"
                        sx={{ ml: 0.5 }}
                      >
                        *
                      </Typography>
                    </Button>
                  </label>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    display="block"
                  >
                    JPG, JPEG up to 1MB
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>

          {/* Personal Information Section */}
          <Card variant="outlined" className="card-section">
            <CardContent className="card-content-section">
              <Box className="section-title">
                <PersonIcon />
                <Typography variant="h6" color="textPrimary" sx={{ fontWeight: 600 }}>
                  Personal Information
                </Typography>
              </Box>
              <Divider className="divider-section" />
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    placeholder="Full Name"
                    error={!!errors.name}
                    helperText={errors.name}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Father's Name"
                    name="father_name"
                    value={formData.father_name}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    placeholder="Father's Name"
                    error={!!errors.fName}
                    helperText={errors.fName}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Mother's Name"
                    name="mother_name"
                    value={formData.mother_name}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    placeholder="Mother's Name"
                    error={!!errors.mName}
                    helperText={errors.mName}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Email ID"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    placeholder="Ex-abcxxx@gmail.com"
                    error={!!emailError}
                    helperText={emailError}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Mobile Number"
                    name="phone_no"
                    value={formData.phone_no}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    placeholder="Mobile Number"
                    inputProps={{
                      inputMode: "numeric",
                      pattern: "[0-9]*",
                      maxLength: 12,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Date of Birth"
                    name="dob"
                    type="date"
                    value={formData.dob}
                    onChange={handleChange}
                    variant="outlined"
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Nationality"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    placeholder="Nationality"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel shrink={true}>Blood Group</InputLabel>
                    <Select
                      name="blood_group"
                      value={formData.blood_group}
                      label="Blood Group"
                      onChange={handleChange}
                      displayEmpty
                      notched
                    >
                      <MenuItem value="">Select Blood Group</MenuItem>
                      <MenuItem value="A+">A+</MenuItem>
                      <MenuItem value="A-">A-</MenuItem>
                      <MenuItem value="B+">B+</MenuItem>
                      <MenuItem value="B-">B-</MenuItem>
                      <MenuItem value="O+">O+</MenuItem>
                      <MenuItem value="O-">O-</MenuItem>
                      <MenuItem value="AB+">AB+</MenuItem>
                      <MenuItem value="AB-">AB-</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel shrink={true}>Category</InputLabel>
                    <Select
                      name="category"
                      value={formData.category}
                      label="Category"
                      onChange={handleChange}
                      displayEmpty
                      notched
                    >
                      <MenuItem value="">Select Category</MenuItem>
                      <MenuItem value="General">General</MenuItem>
                      <MenuItem value="OBC">OBC</MenuItem>
                      <MenuItem value="SC">SC</MenuItem>
                      <MenuItem value="ST">ST</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel shrink={true}>Marital Status</InputLabel>
                    <Select
                      name="marital_status"
                      value={formData.marital_status}
                      label="Marital Status"
                      onChange={handleChange}
                      displayEmpty
                      notched
                    >
                      <MenuItem value="">Select Marital Status</MenuItem>
                      <MenuItem value="Single">Single</MenuItem>
                      <MenuItem value="Married">Married</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Employment Details Section */}
          <Card variant="outlined" className="card-section">
            <CardContent className="card-content-section">
              <Box className="section-title">
                <BusinessIcon />
                <Typography variant="h6" color="textPrimary" sx={{ fontWeight: 600 }}>
                  Employment Details
                </Typography>
              </Box>
              <Divider className="divider-section" />
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Employee / PF Number"
                    name="employee_number"
                    value={formData.employee_number}
                    onChange={handleChange}
                    variant="outlined"
                    placeholder="Enter Employee/PF Number"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Date of Appointment"
                    name="date_of_appointment"
                    type="date"
                    value={formData.date_of_appointment}
                    onChange={handleChange}
                    variant="outlined"
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel shrink={true}>Mode of Appointment</InputLabel>
                    <Select
                      name="mode_of_appointment"
                      value={formData.mode_of_appointment}
                      label="Mode of Appointment"
                      onChange={handleChange}
                      displayEmpty
                      notched
                    >
                      <MenuItem value="">Select Mode</MenuItem>
                      <MenuItem value="RRC">RRC</MenuItem>
                      <MenuItem value="RRB">RRB</MenuItem>
                      <MenuItem value="CG">CG Appointment</MenuItem>
                      <MenuItem value="GDCE">Promotion through GDCE</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Note and Submit Button */}
          <Box sx={{ mt: 3, mb: 2 }}>
            <Typography
              variant="body2"
              color="warning.main"
              sx={{ fontStyle: "italic" }}
            >
              *Note: Kindly check all the details before clicking on submit
              registration.
            </Typography>
          </Box>

          <Box className="submit-btn-box">
            <Button
              variant="contained"
              size="large"
              type="submit"
              className="submit-btn"
            >
              Submit Registration
            </Button>
          </Box>
        </form>
      </Paper>

      {/* Success Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose}>
        <DialogTitle>✅ Registration Successful</DialogTitle>
        <DialogContent>
          <Typography>
            Application ID: <strong>{applicationId}</strong>
          </Typography>
          <Typography sx={{ mt: 1 }}>Do you want to continue?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogYes} variant="contained">
            Save & continue
          </Button>
          <Button onClick={handleDialogClose} variant="outlined" color="error">
            No
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack({ ...snack, open: false })}
      >
        <Alert severity={snack.severity} sx={{ width: "100%" }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
