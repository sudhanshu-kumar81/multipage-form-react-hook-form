import { AccountSetUp } from "./AccountSetUp";
import { ContactInfo } from "./ContactInfo";
import { PersonalInfo } from "./PersonalInfo";
import { Preferences } from "./Preferences";
import { ReviewAndSubmit } from "./ReviewAndSubmit";
export const options=['Male', 'Female', 'Don’t want to Disclose'];
export const NotificationOptions=['Email', 'SMS', 'WhatsApp']
export const LanguageOptions=['English', 'Hindi']
export const stepFields = [
  ['FirstName', 'LastName', 'Gender', 'date'],   // Step 0  personal info
  ['Email', 'Phone','Country','State','PinCode','addressLine1','addressLine2',],  //step1                          // Step 1
  ['UserName', 'Password','ConfirmPassword'],                      // Step 2
  ['Notification','Language','NotificationType'],                               // Step 3
  ['acceptTerms']                                             // Step 4, review
];
export const CountryOptions=['India', 'USA']
export const totalSteps=5;


export const pageNo=(page)=>{
    switch(page){
      case 0: {
      return <PersonalInfo/>
      }
      case 1: {
      return <ContactInfo/>
      }
      case 2: {
      return <AccountSetUp/>
      }
      case 3: {
     return  <Preferences/>
      }
      case 4: {
     return  <ReviewAndSubmit/>
      }

    }
  }

  export   const statesOfIndia = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
     "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
     "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
     "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
     "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
     "Uttar Pradesh", "Uttarakhand", "West Bengal"
     ];


     export const USAStates = [
       "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
       "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
       "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
       "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
       "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
       "New Hampshire", "New Jersey", "New Mexico", "New York",
       "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
       "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
       "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
       "West Virginia", "Wisconsin", "Wyoming"
     ];