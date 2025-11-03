import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Welcome from './Component/Welcome1.jsx';
import './App.css'
//import ToggleMessage from './Component/ToggleMessage.jsx';
//import StudentList from './Component/list.jsx';
//import Welcome from './Component/conditional.jsx';
import React from "react";
import Student from "./Component/Student.jsx";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Student List</h1>
      <Student name="Akash Chauhan" age={19} course="Data Science" />
      <Student name="Chandresh Dubry" age={20} course="Web Development" />
      <Student name="Rahul Verma" age={21} course="AI & Machine Learning" />
    </div>
  );
}

export default App;
