import {  useState } from 'react'
import './App.css'
import {Stepper} from './Components/Stepper'
import { useForm,FormProvider } from 'react-hook-form'
import { stepFields } from './Components/Material'
import { pageNo } from './Components/Material'
import FormProviderWrapper from './Components/FormProviderWrapper'
function App() {
   const [page,SetPage]=useState(0);
  return(
  <div style={{ display:'flex', alignItems:'center', justifyContent:'center'}}>
    <div style={{borderWidth:'1px', borderStyle:'solid',width:'40vw' ,borderColor:'gray', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'20px', margin:'50px'}}>
    <Stepper step={page} totalSteps={5}/>
    <FormProviderWrapper page={page} SetPage={SetPage}></FormProviderWrapper>
  </div>
  </div>
  )
   
}

export default App
