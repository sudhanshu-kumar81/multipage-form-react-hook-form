import React from 'react';
import { InputField } from './ReusableComponent/InputField';
import { SelectField } from './ReusableComponent/SelectField';
import { options } from './Material';

export const PersonalInfo = () => {
  return (
    <div className="container">
      <div className="personal-form">
        <InputField
          label="First Name"
          name="FirstName"
          requiredMsg
          validation={{ required: 'First Name is Required' }}
        />
        <InputField
          label="Last Name"
          name="LastName"
          requiredMsg
          validation={{ required: 'Last Name is Required' }}
        />
        <SelectField
          label="Gender"
          name="Gender"
          requiredMsg
          validation={{ required: 'Gender is Required' }}
          options={options}
        />
        <InputField
          label="Date of Birth"
          name="date"
          type="date"
          requiredMsg
          validation={{ required: 'Date is Required' }}
        />
      </div>
    </div>
  );
};
