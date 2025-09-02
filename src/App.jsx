import {  useState } from 'react'
import './App.scss'
import {Stepper} from './Components/Stepper'
import { useForm,FormProvider } from 'react-hook-form'
import { stepFields, totalSteps } from './Components/Material'
import FormProviderWrapper from './Components/FormProviderWrapper'
function App() {
   const [page,SetPage]=useState(0);
  return(
  <div className="outer-container">
  <div className="inner-container">
    <Stepper step={page} totalSteps={totalSteps} />
    <FormProviderWrapper page={page} SetPage={SetPage} />
  </div>
</div>
  )
   
}

export default App
