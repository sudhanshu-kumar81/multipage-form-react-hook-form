import React from 'react';
import { SelectField } from './ReusableComponent/SelectField';
import { useFormContext } from 'react-hook-form';
import { NotificationOptions } from './Material';
import { LanguageOptions } from './Material';

export const Preferences = () => {
  const { watch } = useFormContext();
  const notification = watch('Notification');

  return (
    <div className="container">
      <div className="personal-form">
        <SelectField
          label="Do You Want To Receive Updates?"
          name="Notification"
          options={['No', 'Yes']}
        />

        {notification === 'Yes' && (
          <SelectField
            label="Preferred Method to Contact"
            name="NotificationType"
            options={NotificationOptions}
          />
        )}

        <SelectField
          label="Preferred Language"
          name="Language"
          options={LanguageOptions}
        />
      </div>
    </div>
  );
};
