import React from "react";

function Student({ name, age, course }) {
  return (
    <div style={{ 
      border: "2px solid #ccc", 
      margin: "10px", 
      padding: "10px", 
      borderRadius: "8px" 
    }}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
    </div>
  );
}

export default Student;

