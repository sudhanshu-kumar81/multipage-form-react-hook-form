import React from 'react';
import { InputField } from './ReusableComponent/InputField';
import { SelectField } from './ReusableComponent/SelectField';
import { useFormContext } from 'react-hook-form';
import { statesOfIndia, USAStates } from './Material';
import { CountryOptions } from './Material';

export const ContactInfo = () => {
  const { watch } = useFormContext();
  const country = watch('Country');

  return (
    <div className="container">
      <div className="personal-form">
        <InputField
          label="Email"
          name="Email"
          type="email"
          requiredMsg
          validation={{
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address'
            }
          }}
        />
        <InputField
          label="Phone"
          name="Phone"
          requiredMsg
          validation={{
            required: 'Phone number is required',
            pattern: {
              value: /^[0-9]{10}$/,
              message: 'Invalid phone number (10 digits only)'
            }
          }}
        />
        <SelectField
          label="Country"
          name="Country"
          requiredMsg
          validation={{ required: 'Country is required' }}
          options={CountryOptions}
        />

        {country === 'India' && (
          <SelectField
            label="State"
            name="State"
            requiredMsg
            validation={{ required: 'State is required' }}
            options={statesOfIndia}
          />
        )}
        {country === 'USA' && (
          <SelectField
            label="State"
            name="State"
            requiredMsg
            validation={{ required: 'State is required' }}
            options={USAStates}
          />
        )}

        <InputField
          label="Zip Code"
          type='number'
          name="PinCode"
          placeholder="ex-848209"
          requiredMsg
          validation={{ required: 'Pin code is required' }}
        />
        <InputField
          label="Address Line 1"
          name="addressLine1"
          placeholder=""
          requiredMsg
          validation={{ required: 'Address Line 1 is required' }}
        />
        <InputField
          label="Address Line 2"
          name="addressLine2"
          placeholder=""
        />
      </div>
    </div>
  );
};
