import {  useState } from 'react'
import './App.css'
import {Stepper} from './Components/Stepper'
import { useForm,FormProvider } from 'react-hook-form'
import { stepFields } from './Components/Material'
import { pageNo } from './Components/Material'
function App() {
   const [page,SetPage]=useState(0);
  const {watch}=useForm();
  const methods = useForm({
    mode: 'onChange',
    });

    const { trigger } = methods;
   const onSubmit=(data)=>{console.log(data);alert("submitted")}
  return(
  <div style={{ display:'flex', alignItems:'center', justifyContent:'center'}}>
    <div style={{borderWidth:'1px', borderStyle:'solid',width:'40vw' ,borderColor:'gray', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'20px', margin:'50px'}}>
  <Stepper step={page} totalSteps={5}/>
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
        
  </div>
  </div>
  )
   
}

export default App
