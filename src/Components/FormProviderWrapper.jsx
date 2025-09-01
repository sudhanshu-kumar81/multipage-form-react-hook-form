import {  useState } from 'react'
import { useForm,FormProvider } from 'react-hook-form'
import { stepFields } from './Material'
import { pageNo } from './Material'
export default function FormProviderWrapper({page,SetPage}) {
  const methods = useForm({
    mode: 'onChange',
    });

    const { trigger } = methods;
   const onSubmit=(data)=>{
     console.log(data);
    alert("submitted");
     localStorage.setItem(data.UserName, JSON.stringify(data));
  }
  return(

 <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className='Main-Container'>
         <div className="page-content">
           {pageNo(page)}
        </div>
       

     {
      page<4?(  <div className='button-container'>
          <button type='button' className='stepper-button' onClick={()=>SetPage(page-1)}  disabled={page <= 0}  >Prev</button>
          <button type='button' onClick={async () => {
        const valid = await trigger(stepFields[page]); // validate current step
       if (valid) SetPage(page + 1);
       }} className="stepper-button">Next</button>

      </div>):(<div className='button-container'>
          <button type='button' className='stepper-button' onClick={()=>SetPage(page-1)}  >Prev</button>
          <button  disabled={!methods.watch("acceptTerms")} type='submit' className="stepper-button">Submit</button>

      </div>)
     }
        </div>
      </form>
    </FormProvider>
  )
   
}
