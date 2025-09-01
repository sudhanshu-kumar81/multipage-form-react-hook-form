import React from "react";
import '../App.css';

export const Stepper = ({ step, totalSteps }) => {
  const arr = ["Personal Info", "Contact Info", "Account SetUp", "Preferences", "Review And Submit"];
  const progress = (step / (totalSteps - 1)) * 100;

  return (
    <div className="stepper-container">
      <div className="stepper-header">
        Step {step + 1} / {totalSteps} {arr[step]}
      </div>

      <div className="stepper-bar-container">
        <div
          className="stepper-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};
