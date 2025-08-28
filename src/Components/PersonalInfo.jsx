import React from 'react'
import  './PersonalInfo.scss'
import { useFormContext } from 'react-hook-form';

export const PersonalInfo = () => {
     const {register,formState:{errors}}=useFormContext();
  return (
   <div className='container'>
    <div className="personal-form" >
     <label>
     <div > <span>  First Name</span> <span className="required">* </span><span> : </span></div>
      <input  className={errors.FirstName ? 'invalid' : ''}  {...register('FirstName',{required:'First Name is Required'})}></input>
    </label>
    <label>
      <div > <span>Last Name</span> <span className="required">* </span><span> : </span></div>
        <input className={errors.LastName ? 'invalid' : ''} {...register('LastName',{required:'Last Name is Required'})}></input>
    </label>
     <label>
      <div > <span>Gender</span> <span className="required">* </span><span> : </span></div>
      
      <select className={errors.Gender ? 'invalid' : ''} {...register('Gender',{required:true})}>
        <option value="">Select</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="NA">Don`t want to Disclose</option>
      </select>
    </label>
      <label>
         <div > <span>Date of birth</span> <span className="required">* </span><span> : </span></div>
      <input className={errors.date ? 'invalid' : ''} type='date' {...register('date',{required:true})}></input>
    </label>
     
  </div>
   </div>
  )
}
