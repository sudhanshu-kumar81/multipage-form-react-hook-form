import React from 'react'
import {useFormContext} from 'react-hook-form'
import  './PersonalInfo.scss'
import { statesOfIndia } from './Material';
import { USAStates } from './Material';
     

export const ContactInfo = () => {
     const {register,handleSubmit,watch,formState:{errors}} = useFormContext();
    const country=watch('Country');
  return (
    <>
    <div className='container'>
       <div className='personal-form' >
    <label >
      <div > <span>Email</span> <span className="required">* </span><span> : </span></div>
      <input className={errors.Email&&errors.Email.message==="" ? 'invalid' : ''} type='email' {...register('Email',{
        required:true,
        pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        message: "invalid email address"
      }
      })}>
      
      </input>
    </label>
   {errors.Email&&errors.Email.message&&<p className="required">{errors.Email.message}</p>}

    <label >
      <div > <span>Phone</span> <span className="required">* </span><span> : </span></div>
      <input  className={errors.Phone&&errors.Phone.message==="" ? 'invalid' : ''}  {...register('Phone',{
        required:true,
       
        pattern: {
           value: /^[0-9]{10}$/, 
            message: 'Invalid phone number format (10 digit only)'
      }
      })}>
      
      </input>
    </label>
    {console.log(errors)}
  {errors.Phone&&errors.Phone.message&&<p className="required">{errors.Phone.message}</p>}

    <label>
      <div > <span>Country</span> <span className="required">* </span><span> : </span></div>
      <select className={errors.Country ? 'invalid' : ''} {...register('Country',{
        required:true
      })}>
        <option value="">Select Country</option>
        <option >India</option>
        <option>USA</option>
      </select>
    </label>
   

    {country === "India" && (
      <label>
         <div > <span>Select State</span> <span className="required">* </span><span> : </span></div>
        <select className={errors.State ? 'invalid' : ''} {...register("State", { required: "State is required" })}>
    <option  value="">
       Select State
      </option>
    {
      statesOfIndia.map((state,ind)=>
       <option key={ind}>{state}</option>
      )
    }

    
  </select>

      </label>
  
)}
{country === "USA" && (
  <select className={errors.State ? 'invalid' : ''} {...register("State", { required: "State is required" })}>
    <option value="">
      <div > <span>Select State</span> <span className="required">* </span><span> : </span></div>
     </option>
    {
      USAStates.map((state,ind)=><>
       <option key={ind}>{state}</option>
      </>)
    }

    
  </select>
)}
<label>
 <div > <span>Zip Code</span> <span className="required">* </span><span> : </span></div>
</label>
<input className={errors.PinCode ? 'invalid' : ''} placeholder='ex-848209' {...register('PinCode',{required:true})}></input>

<label >
   <div > <span>Address Line 1</span> <span className="required">* </span><span> : </span></div>
   <input className={errors.addressLine1 ? 'invalid' : ''} {...register('addressLine1',{required:true}) } placeholder='Address Line 1'></input>
</label>
<label >
   <input {...register('addressLine2') } placeholder='Address Line 1'></input>
</label>
    {/* <input type='submit'></input> */}

   </div>
    </div>
    
    </>
  )
}
