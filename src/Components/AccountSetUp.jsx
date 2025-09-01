import React from 'react';
import { InputField } from './ReusableComponent/InputField';
import { useFormContext } from 'react-hook-form';

export const AccountSetUp = () => {
  const { watch } = useFormContext();
  const password = watch('Password');

  return (
    <div className="container">
      <div className="personal-form">
        <InputField
          label="User Name"
          name="UserName"
          requiredMsg
              validation={{
            required: 'Username is required',
            validate: (value) =>{
               return localStorage.getItem(value) === null || 'Username already exists';
            }
          }}
        />

      
        <InputField
          type='password'
          label="Password"
          name="Password"
          validation={{
            required: 'Password is required',
            minLength: {
              value: 8,
              message: 'At least 8 characters'
            }
          }}
        />

          <InputField
          type='password'
          label="Confirm Password"
          name="ConfirmPassword"
          validation={{
            required: 'Confirm Password is required',
            validate:(value)=>value==password||'Passwords do not match'
          }}
        />
      </div>
    </div>
  );
};
