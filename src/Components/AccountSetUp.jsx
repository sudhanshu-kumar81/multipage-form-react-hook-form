import React from 'react'
import {  useFormContext } from 'react-hook-form'
import  './PersonalInfo.scss'

export const AccountSetUp = () => {
    const {register,handleSubmit,formState:{errors},watch} =useFormContext();
    const password = watch('Password');
  return (
   <>
<div className='container'>
     <div className='personal-form' >
      <label>
        <div > <span>User Name</span> <span className="required">* </span><span> : </span></div>
    <input className={errors.UserName ? 'invalid' : ''} {...register('UserName',{required:true})}></input>
  </label>
  <label>
    <div > <span>Password</span> <span className="required">* </span><span> : </span></div>
    <input className={errors.Password&&errors.Password.message==="" ? 'invalid' : ''} {...register('Password',{
        required:true,
        minLength:{
            value:8,
            message:"At Least 8 Character"
        }
    })}></input>
  </label>
  {errors.Password&&errors.Password.message&&<p className='required'>{errors.Password.message}</p>}
  <label>
    <div > <span>Confirm Password</span> <span className="required">* </span><span> : </span></div>
    <input className={errors.ConfirmPassword&&errors.ConfirmPassword.message==="" ? 'invalid' : ''} type='password' {...register('ConfirmPassword',{
      required:true,
      validate:value=>value===password||'password donot matched'
      })}></input>
  </label>
   {errors.ConfirmPassword &&errors.ConfirmPassword.message&& <p className='required'>{errors.ConfirmPassword.message}</p>}
   </div>
</div>
   </>
  )
}
