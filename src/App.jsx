import { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import './App.css'

function App() {
  
  
    const[userInput,setUserInput]=useState({
      name:"",
      age:"", 
      timeSlot:"",
      gender:"",
      email:"",
      phone:"",
    })
     const buttonalert = () => {
    alert(`
      Full Name: ${userInput.name}
      Age: ${userInput.age}
      Time Slot for Training: ${userInput.timeSlot}
      Gender: ${userInput.gender}
      Email: ${userInput.email}
      Phone Number: ${userInput.phone}
    `);
  }
  const clearbtn = () => {
    setUserInput({
      name: "",
      age: "", 
      timeSlot: "",
      gender: "",
      email: "",
      phone: ""
    });
  }

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',   
          alignItems: 'center',     
          minHeight: '100vh',  
          backgroundColor: '#c0bdbdd0'     
        }}
      >
        <Paper elevation={12} sx={{ p: 4, width: 600 }}>
          <h1 style={{ textAlign: "center", color:'#4651e6ff' }}>GYM Admission Details</h1>

          <TextField value={userInput.name} onChange={(e)=>setUserInput({...userInput,name:e.target.value})}
            fullWidth
            required
            label="Enter Full Name"
            margin="normal"
          />

          <TextField value={userInput.age} onChange={(e)=>setUserInput({...userInput,age:e.target.value})}
            fullWidth
            required
            label="Enter Age"
            type="number"
            margin="normal"
          />
          <FormControl  fullWidth margin="normal">
            <InputLabel id="time-label">Time Slot for Tranning</InputLabel>
            <Select
              labelId="time-label"
              value={userInput.timeSlot}
              onChange={(e) => setUserInput({...userInput,timeSlot:e.target.value})}
            >
              <MenuItem value="6AM-8AM">6AM-8AM</MenuItem>
              <MenuItem value="8AM-10AM">8AM-10AM</MenuItem>
              <MenuItem value="10AM-12PM">10AM-12PM</MenuItem>
              <MenuItem value="4PM-6PM">4PM-6PM</MenuItem>
              <MenuItem value="6AM-8PM">6AM-8PM</MenuItem>
              <MenuItem value="8AM-10PM">8AM-10PM</MenuItem>
            </Select>
          </FormControl>

           <FormControl  fullWidth margin="normal">
            <InputLabel id="gender-label">Gender</InputLabel>
            <Select
              labelId="gender-label"
              value={userInput.gender}
              onChange={(e) => setUserInput({...userInput,gender:e.target.value})}
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>

          <TextField value={userInput.email} onChange={(e)=>setUserInput({...userInput,email:e.target.value})}
            fullWidth
            required
            label="Enter Mail ID"
            type="email"
            margin="normal"
          />

          <TextField value={userInput.phone} onChange={(e)=>setUserInput({...userInput,phone:e.target.value})}
            fullWidth
            required
            label="Enter Phone no."
            type="number"
            margin="normal"
          />
         

          <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
            <Stack direction="row" spacing={2}>
              <Button onClick={buttonalert} variant="contained" color="success">
                Submit
              </Button>
              <Button onClick={clearbtn} variant="outlined" color="error">
                Clear
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </>
  )
}

export default App
