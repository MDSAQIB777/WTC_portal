/*Filter Page Mohammad Saqib */
import { jsPDF } from 'jspdf';
import { applyPlugin } from 'jspdf-autotable';
import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControl,
  InputLabel,
  Select,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
  RadioGroup,
  FormControlLabel,
  Radio,
  Grid,
} from '@mui/material';
import {
  FilterList as FilterIcon,
  ExpandMore as ExpandMoreIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
  Download as DownloadIcon,
  CalendarMonth as CalendarIcon,
} from '@mui/icons-material';
import '../styles/FilterPage.css';
applyPlugin(jsPDF);


export default function FilterPage() {
  // State management matching FiltrationPage.js implementation
  const [sampleData, setSampleData] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formatDateToDisplay = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date)) return ""; // handle invalid date

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month is 0-indexed
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const handleExport = () => {
    const doc = new jsPDF();

    const tableColumn = [
      "Ticket ID", "Start Date", "End Date", "Status", "Trainee Description",
      "Remarks", "Unit", "Training Period"
    ];

    const tableRows = sampleData.map(item => [
      item.ticket_id || '',
      item.date_of_appointment
        ? formatDateToDisplay(item.date_of_appointment)
        : item.start_date
          ? formatDateToDisplay(item.start_date)
          : '',
      item.end_date ? formatDateToDisplay(item.end_date) : '',
      item.status || '',
      item.trainee_description || '',
      item.remarks || '',
      item.unit_custodian_otherDetails || item.unit_custodian_otherdetails || '',
      item.training_period || '',
    ]);

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 8 },
      margin: { top: 20 }
    });

    doc.save("FilteredResults.pdf");
  };


  // Batch filter specific states
  const [batchType, setBatchType] = useState(''); // 'calendar' or 'financial'
  const [startYear, setStartYear] = useState('');
  const [endYear, setEndYear] = useState('');
  const [yearError, setYearError] = useState('');

  // Current year for validation
  const currentYear = new Date().getFullYear();

  // Handles filter changes and fetches filtered data from backend
  const handleFilterChange = useCallback(async (key, value) => {
    const updatedFilters = { ...filters, [key]: value };
    setFilters(updatedFilters);

    setLoading(true);
    setError('');

    try {
      const response = await axios.get('http://localhost:5000/trainee/filter-trainees', {
        params: updatedFilters
      });
      setSampleData(response.data);
      console.log("API Response: ", response.data);
    } catch (error) {
      setError('Unable to filter data. Please try again.');
      console.error('Filter error:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Validates year range and format - returns validation result without setting state
  const validateYearRange = useCallback((start, end) => {
    if (!start && !end) return { isValid: true, error: '' };

    const startYear = parseInt(start);
    const endYear = parseInt(end);

    // Check if years are valid numbers
    if (start && (isNaN(startYear) || startYear < 1900 || startYear > currentYear + 50)) {
      return { isValid: false, error: `Start year must be between 1900 and ${currentYear + 50}` };
    }

    if (end && (isNaN(endYear) || endYear < 1900 || endYear > currentYear + 50)) {
      return { isValid: false, error: `End year must be between 1900 and ${currentYear + 50}` };
    }

    // Check if end year is greater than or equal to start year
    if (start && end && endYear < startYear) {
      return { isValid: false, error: 'End year must be greater than or equal to start year' };
    }

    return { isValid: true, error: '' };
  }, [currentYear]);

  // Handle start year change
  const handleStartYearChange = useCallback((value) => {
    setStartYear(value);
    const validation = validateYearRange(value, endYear);
    setYearError(validation.error);
  }, [endYear, validateYearRange]);

  // Handle end year change
  const handleEndYearChange = useCallback((value) => {
    setEndYear(value);
    const validation = validateYearRange(startYear, value);
    setYearError(validation.error);
  }, [startYear, validateYearRange]);

  // Handles batch filter application
  const handleBatchFilter = useCallback(async () => {
    // Validation based on batch type
    if (!batchType || !startYear) {
      setYearError(batchType === 'financial'
        ? 'Please select batch type and financial year'
        : 'Please select batch type and start year'
      );
      return;
    }

    if (batchType === 'calendar' && !endYear) {
      setYearError('Please enter both start and end year for calendar year range');
      return;
    }

    const validation = validateYearRange(startYear, endYear);
    if (!validation.isValid) {
      setYearError(validation.error);
      return;
    }

    let batchFilter = '';
    if (batchType === 'calendar') {
      batchFilter = `${startYear}-${endYear}`;
      await handleFilterChange('Cyear', batchFilter);
      console.log(batchFilter);
    } else if (batchType === 'financial') {
      // Financial year format: single year (e.g., 2023 = Apr 2023 to Mar 2024)
      batchFilter = `${startYear}`;
      await handleFilterChange('Fyear', batchFilter);
      console.log(batchFilter);
    }
  }, [batchType, startYear, endYear, validateYearRange, handleFilterChange]);

  // Resets all filters and clears results
  const clearFilters = useCallback(() => {
    setFilters({});
    setSampleData([]);
    setBatchType('');
    setStartYear('');
    setEndYear('');
    setYearError('');
    setError('');
  }, []);

  // Validate date range - returns validation result without setting state
  const validateDateRange = useCallback((startDate, endDate) => {
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      return { isValid: false, error: 'End date must be greater than or equal to start date' };
    }
    return { isValid: true, error: '' };
  }, []);

  // Enhanced date filter with validation
  const handleDateFilter = useCallback((key, value) => {
    if (key === 'from_date' || key === 'to_date') {
      const otherDateKey = key === 'from_date' ? 'to_date' : 'from_date';
      const otherDateValue = filters[otherDateKey];

      let validation = { isValid: true, error: '' };

      if (key === 'from_date' && otherDateValue) {
        validation = validateDateRange(value, otherDateValue);
      } else if (key === 'to_date' && otherDateValue) {
        validation = validateDateRange(otherDateValue, value);
      }

      if (!validation.isValid) {
        setError(validation.error);
        return;
      } else {
        setError('');
      }
    }

    handleFilterChange(key, value);
  }, [filters, validateDateRange, handleFilterChange]);


  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default', flexDirection: { xs: 'column', md: 'row' } }}>
      {/* Filter Sidebar */}
      <Paper
        elevation={2}
        sx={{
          width: { xs: '100%', md: 320 },
          bgcolor: 'background.paper',
          borderRadius: 0,
          p: 3
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}>
            <FilterIcon sx={{ mr: 1 }} />
            Filters
          </Typography>
          <Button
            size="small"
            onClick={clearFilters}
            startIcon={<ClearIcon />}
            sx={{ textTransform: 'none' }}
          >
            Clear All
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Stack spacing={3}>
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>By Ticket ID</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={2}>
                <TextField
                  fullWidth
                  label="Ticket ID"
                  value={filters.ticket_id || ''}
                  onChange={(e) => handleFilterChange('ticket_id', e.target.value)}
                  size="small"
                  placeholder="Enter Ticket ID"
                />
              </Stack>
            </AccordionDetails>
          </Accordion>

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Course Filters</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={filters.status || ''}
                    label="Status"
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                  >
                    <MenuItem value="">Select Status</MenuItem>
                    <MenuItem value="ongoing">Ongoing</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                  </Select>
                </FormControl>
                <FormControl fullWidth size="small">
                  <InputLabel>Trainee Description</InputLabel>
                  <Select
                    label="trainee_description"
                    value={filters.trainee_description || ''}
                    onChange={(e) => handleFilterChange("trainee_description", e.target.value)}
                  >
                    <MenuItem value="">Select Trainee Description</MenuItem>
                    <MenuItem value="CG Apprentice Technician III">CG Apprentice Technician III</MenuItem>
                    <MenuItem value="RRB Apprentice Technician III">RRB Apprentice Technician III</MenuItem>
                    <MenuItem value="RRC Assistant Workshop">RRC Assistant Workshop</MenuItem>
                    <MenuItem value="CG Assistant Workshop">CG Assistant Workshop</MenuItem>
                    <MenuItem value="GDCE App. Tech. III">GDCE App. Tech. III</MenuItem>
                    <MenuItem value="Refresher Course for Welders">Refresher Course for Welders</MenuItem>
                    <MenuItem value="Refresher Course for Artisans">Refresher Course for Artisans</MenuItem>
                    <MenuItem value="Special Course on MIG/MAG Welding & Air Plasma Cutting">Special Course on MIG/MAG Welding & Air Plasma Cutting</MenuItem>
                    <MenuItem value="Basic Welding Training for Beginners">Basic Welding Training for Beginners</MenuItem>
                    <MenuItem value="Pre-selection Coaching for JE Selection">Pre-selection Coaching for JE Selection</MenuItem>
                    <MenuItem value="RRC Act Apprentice 1961">RRC Act Apprentice 1961</MenuItem>
                    <MenuItem value="Act Junior Apprentices">Act Junior Apprentices</MenuItem>
                    <MenuItem value="Rail Kaushal Vikas Yojana">Rail Kaushal Vikas Yojana</MenuItem>
                    <MenuItem value="Summer Vocation training">Summer Vocation Training</MenuItem>
                  </Select>
                </FormControl>
                <FormControl fullWidth size="small">
                  <InputLabel>Training Period</InputLabel>
                  <Select
                    value={filters.training_period || ''}
                    label="Training Period"
                    onChange={(e) => handleFilterChange('training_period', e.target.value)}
                  >
                    <MenuItem value="">Select Training Period</MenuItem>
                    <MenuItem value="02 Y">02 yr</MenuItem>
                    <MenuItem value="01 Y">01 yr</MenuItem>
                    <MenuItem value="06 M">06 M</MenuItem>
                    <MenuItem value="12 D">12 D</MenuItem>
                    <MenuItem value="78 D">78 D</MenuItem>
                    <MenuItem value="03 W">03 W</MenuItem>
                    <MenuItem value="02 W">02 W</MenuItem>
                    <MenuItem value="01 W">01 W</MenuItem>
                    <MenuItem value="04 W">04 W</MenuItem>
                    <MenuItem value="21 D">21 D</MenuItem>
                    <MenuItem value="01 Y">01 Y</MenuItem>
                    <MenuItem value="06 W">06 W</MenuItem>
                  </Select>
                </FormControl>
                <FormControl fullWidth size="small">
                  <InputLabel>Remarks</InputLabel>
                  <Select
                    value={filters.remarks || ''}
                    label="Remarks"
                    onChange={(e) => handleFilterChange('remarks', e.target.value)}
                  >
                    <MenuItem value="">Select Remarks</MenuItem>
                    <MenuItem value="Induction Courses (Railway)">Induction Courses (Railway)</MenuItem>
                    <MenuItem value="Promotional Course (Railway)">Promotional Course (Railway)</MenuItem>
                    <MenuItem value="Refresher Course (Railway)">Refresher Course (Railway)</MenuItem>
                    <MenuItem value="Special Course (Railway)">Special Course (Railway)</MenuItem>
                    <MenuItem value="Other Courses (Other than Railway)">Other Courses (Other than Railway)</MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            </AccordionDetails>
          </Accordion>

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Administrative</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Unit</InputLabel>
                  <Select
                    value={filters.unit_custodian_otherDetails || ''}
                    label="Unit"
                    onChange={(e) => handleFilterChange('unit_custodian_otherDetails', e.target.value)}
                  >
                    <MenuItem value="">Select Unit</MenuItem>
                    <MenuItem value="Dy. CME (Diesel)/ RSW/CB">Dy. CME (Diesel)/ RSW/CB</MenuItem>
                    <MenuItem value="Dy. CEE /CB">Dy. CEE /CB</MenuItem>
                    <MenuItem value="Dy. CEE (W)/AMV">Dy. CEE (W)/AMV</MenuItem>
                    <MenuItem value="RDSO">RDSO</MenuItem>
                    <MenuItem value="LKO Division">LKO Division</MenuItem>
                    <MenuItem value="Northern Railway Units & Depot">Northern Railway Units & Depot</MenuItem>
                    <MenuItem value="Welder">Welder</MenuItem>
                    <MenuItem value="Electrician">Electrician</MenuItem>
                    <MenuItem value="Degree & Diploma Holders">Degree & Diploma Holders</MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            </AccordionDetails>
          </Accordion>

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                <CalendarIcon sx={{ mr: 1, fontSize: 18 }} />
                Batch Filter
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={2}>
                <Typography variant="body2" color="text.secondary">
                  Filter students by batch year
                </Typography>

                <FormControl component="fieldset" size="small">
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>Batch Type</Typography>
                  <RadioGroup
                    value={batchType}
                    onChange={(e) => {
                      setBatchType(e.target.value);
                      // Clear year inputs when batch type changes
                      setStartYear('');
                      setEndYear('');
                      setYearError('');
                    }}
                    row
                  >
                    <FormControlLabel
                      value="calendar"
                      control={<Radio size="small" />}
                      label="Calendar Year (Range)"
                      sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.875rem' } }}
                    />
                    <FormControlLabel
                      value="financial"
                      control={<Radio size="small" />}
                      label="Financial Year (Single)"
                      sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.875rem' } }}
                    />
                  </RadioGroup>
                </FormControl>

                {batchType === 'calendar' ? (
                  // Calendar Year - Range Input
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        size="small"
                        type="number"
                        label="Start Year"
                        value={startYear}
                        onChange={(e) => handleStartYearChange(e.target.value)}
                        placeholder="e.g., 2020"
                        inputProps={{
                          min: 1900,
                          max: currentYear + 50,
                          step: 1
                        }}
                        helperText="Enter 4-digit year"
                        error={!!yearError && yearError.includes('Start year')}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        size="small"
                        type="number"
                        label="End Year"
                        value={endYear}
                        onChange={(e) => handleEndYearChange(e.target.value)}
                        placeholder="e.g., 2024"
                        inputProps={{
                          min: 1900,
                          max: currentYear + 50,
                          step: 1
                        }}
                        helperText="Enter 4-digit year"
                        error={!!yearError && (yearError.includes('End year') || yearError.includes('greater than'))}
                      />
                    </Grid>
                  </Grid>
                ) : batchType === 'financial' ? (
                  // Financial Year - Single Input
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Financial Year"
                    value={startYear}
                    onChange={(e) => {
                      setStartYear(e.target.value);
                      setEndYear(''); // Clear end year for financial year
                      const validation = validateYearRange(e.target.value, '');
                      setYearError(validation.error);
                    }}
                    placeholder="e.g., 2023"
                    inputProps={{
                      min: 1900,
                      max: currentYear + 50,
                      step: 1
                    }}
                    helperText="Financial Year (Apr-Mar). E.g., 2023 = Apr 2023 to Mar 2024"
                    error={!!yearError && yearError.includes('year')}
                  />
                ) : null}

                {yearError && (
                  <Alert severity="error" sx={{ mt: 1 }}>
                    {yearError}
                  </Alert>
                )}

                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleBatchFilter}
                  disabled={
                    !batchType ||
                    !startYear ||
                    (batchType === 'calendar' && !endYear) ||
                    !!yearError
                  }
                  sx={{ textTransform: 'none' }}
                >
                  Apply Batch Filter
                </Button>

                {batchType && startYear && (
                  <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                      <strong>Selected Range:</strong><br />
                      {batchType === 'calendar' && endYear
                        ? `Calendar Year: Jan ${startYear} - Dec ${endYear}`
                        : batchType === 'financial'
                          ? `Financial Year: Apr ${startYear} - Mar ${parseInt(startYear) + 1}`
                          : ''
                      }
                    </Typography>
                  </Box>
                )}
              </Stack>
            </AccordionDetails>
          </Accordion>
        </Stack>
      </Paper>

      {/* Main Content */}
      <Box sx={{ flex: 1, p: 3 }}>
        <Paper elevation={1} sx={{ p: 3, borderRadius: 2, bgcolor: 'background.paper' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Filtered Results
              {sampleData.length > 0 && (
                <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                  ({sampleData.length} records)
                </Typography>
              )}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<DownloadIcon />}
                sx={{ textTransform: 'none' }}
                disabled={sampleData.length === 0}
                onClick={handleExport}
              >
                Export
              </Button>

              <Button
                variant="contained"
                startIcon={<SearchIcon />}
                sx={{ textTransform: 'none' }}
                disabled={loading}
              >
                Search
              </Button>
            </Box>
          </Box>

          {/* Active Filters */}
          {Object.values(filters).some(filter => filter !== '') && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Active Filters:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {Object.entries(filters).map(([key, value]) =>
                  value && (
                    <Chip
                      key={key}
                      label={`${key.replace('_', ' ')}: ${value}`}
                      onDelete={() => handleFilterChange(key, '')}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  )
                )}
              </Box>
            </Box>
          )}
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'grey.50' }}>
                  <TableCell sx={{ fontWeight: 600,  }}>Ticket ID</TableCell>
                  <TableCell sx={{ fontWeight: 600,  minWidth: 120}}>Start Date</TableCell>
                  <TableCell sx={{ fontWeight: 600,  minWidth: 120}}>End Date</TableCell>
                  <TableCell sx={{ fontWeight: 600,  }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600, minWidth: 200 }}>Trainee Description</TableCell>
                  <TableCell sx={{ fontWeight: 600,  }}>Remarks</TableCell>
                  <TableCell sx={{ fontWeight: 600,  }}>Unit</TableCell>
                  <TableCell sx={{ fontWeight: 600,  }}>Training Period</TableCell>
                  <TableCell sx={{ fontWeight: 600,  }}>More Details</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={9}>
                      <Box sx={{ textAlign: 'center', py: 4 }}>
                        <Typography variant="body2" color="text.secondary">
                          Loading...
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : sampleData.length > 0 ? (
                  sampleData.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item.ticket_id}</TableCell>
                      <TableCell>
                        {item.date_of_appointment ? formatDateToDisplay(item.date_of_appointment) :
                          item.start_date ? formatDateToDisplay(item.start_date) : ''}
                      </TableCell>
                      <TableCell>{item.end_date ? formatDateToDisplay(item.end_date) : ''}</TableCell>
                      <TableCell>{item.status}</TableCell>
                      <TableCell>{item.trainee_description}</TableCell>
                      <TableCell>{item.remarks}</TableCell>
                      <TableCell>{item.unit_custodian_otherDetails || item.unit_custodian_otherdetails}</TableCell>
                      <TableCell>{item.training_period}</TableCell>
                      <TableCell>
                        <Link
                          to={`/details/${item.ticket_id}`}
                          style={{ color: '#1976d2', textDecoration: 'underline', fontWeight: 500 }}
                        >
                          View
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={9}>
                      <Box sx={{ textAlign: 'center', py: 8 }}>
                        <SearchIcon sx={{ fontSize: 64, color: 'grey.300', mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                          No matching data found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Try adjusting your filters to find more results
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
    </Box>
  );
}

