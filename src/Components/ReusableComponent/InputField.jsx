import React from 'react';
import { useFormContext } from 'react-hook-form';
import './inputField.scss'

export const InputField = ({ label, name, type = 'text', placeholder = '', validation, requiredMsg,...rest}) => {
  const { register, formState: { errors } } = useFormContext();
  console.log(requiredMsg)

  return (
    <div className="form-group">
      <label>
        <div>
          <span>{label}</span>
          {requiredMsg && <span className="required">* </span>}
          <span> : </span>
        </div>
           <input
          type={type}
          placeholder={placeholder}
          className={errors[name] ? 'invalid' : ''}
          {...register(name, validation)}
          {...rest}
        />
       
      </label>
      {errors[name] && <p className="required">{errors[name].message}</p>}
    </div>
  );
};
