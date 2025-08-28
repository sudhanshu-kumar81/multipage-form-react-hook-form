import React from 'react'
import { useForm, useFormContext } from 'react-hook-form'
import './PersonalInfo.scss'

export const Preferences = () => {
    const {register,handleSubmit,watch} =useFormContext();
    const notification=watch('Notification')
  return (
    <>
    <div className='container'>
    <div className='personal-form' >
             <label>Do You Want To Receive Updates? 
                <select {...register('Notification')}>
                   <option >No</option>
                  <option >Yes</option>
               
                </select> 
             </label>
    {
        notification==='Yes'&&(<>
                 <label >
                    Say Preferred Method to Contact:
                    <select {...register('NotificationType')}>
                        <option >Email</option>
                        <option >SMS</option>
                        <option >WhatsApp</option>
                    </select>
                 </label>
        </>)
    }
     <label>Prefered Language 
                <select {...register('Language')}>
                <option > English </option>
                <option > Hindi </option>
                </select> 
             </label>
    </div>
    </div>
    </>
  )
}
