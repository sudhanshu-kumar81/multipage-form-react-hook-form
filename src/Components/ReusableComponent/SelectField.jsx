import React from 'react';
import { useFormContext } from 'react-hook-form';
import './SelectField.scss';


export const SelectField = ({ label, name, options = [], validation, requiredMsg }) => {
  const { register, formState: { errors } } = useFormContext();
  return (
    <div className="form-group">
      <label>
        <div>
          <span>{label}</span>
          {requiredMsg && <span className="required">* </span>}
          <span> : </span>
        </div>
        <select className={errors[name] ? 'invalid' : ''} {...register(name, validation)}>
          <option value="">Select {label}</option>
          {options.map((opt, idx) => (
            <option key={idx} value={opt}>{opt}</option>
          ))}
        </select>
      </label>
      {errors[name] && <p className="required">{errors[name].message}</p>}
    </div>
  );
};
