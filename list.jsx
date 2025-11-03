import React from "react";

function StudentList() {
  const students = ["Akash", "Rahul", "Chandu", "Kiran"];

  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
        
      </ul>
      
    </div>
  );
}

export default StudentList;
