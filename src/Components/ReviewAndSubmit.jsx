import React from 'react';
import { useFormContext } from 'react-hook-form';
import './ReviewAndSubmit.scss';

export const ReviewAndSubmit = () => {
  const { getValues, register, formState: { errors } } = useFormContext();
  const allData = getValues();

  return (
    <div className="review-container">
      <h2 className="review-title">Review Your Details</h2>

      <div className="review-box">
        {Object.entries(allData).map(([key, value]) => (
          <div className="review-item" key={key}>
            <span className="review-label">{key}</span>
            <span className="review-value">{String(value)}</span>
          </div>
        ))}
      </div>

      <div className="terms-container">
        <input
          type="checkbox"
          {...register("acceptTerms", { required: true })}
          className="terms-checkbox"
        />
        <span className="terms-text">Do you want to share your data</span>
      </div>

     
    </div>
  );
};
