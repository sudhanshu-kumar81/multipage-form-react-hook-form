import React from "react";
   

export const Stepper = ({ step, totalSteps }) => {
 const  arr=["Personal Info","Contact Info","Account SetUp","Preferences","Review And Submit"]
const progress = (step / (totalSteps-1)) * 100;
  return (
    <div style={{ maxWidth: "400px",paddingTop:'20px', margin: "30px auto", fontFamily: "sans-serif"  }}>
      <div style={{ marginBottom: "8px", fontWeight: "600", textAlign: "center" }}>
        Step {step+1} / {totalSteps} {arr[step]}
      </div>
      
      <div
        style={{
          width:'400px',
          marginTop:'20px',
          backgroundColor: "#eee",
          borderRadius: "8px",
          height: "22px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            backgroundColor: "#4caf50",
            height: "100%",
            transition: "width 0.3s ease",
          }}
        ></div>
      </div>
    </div>
  );
};