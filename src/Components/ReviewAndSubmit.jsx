import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form';

export const ReviewAndSubmit = () => {
  const { getValues } = useFormContext();
  const {register,watch,formState:{errors}}=useFormContext();

  const allData = getValues(); 
 
  return (
   <>
  <div style={{ marginTop: "20px" }}>
    <h2
      style={{
        marginBottom: "15px",
        fontSize: "20px",
        fontWeight: "700",
        textAlign: "center",
      }}
    >
      Review Your Details
    </h2>

    <div
      style={{
        maxWidth: "600px",
        minWidth:'450px',
        margin: "0 auto",
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {Object.entries(allData).map(([key, value]) => (
        <div
          key={key}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "12px 16px",
            background: "#f9f9f9",
            borderRadius: "8px",
          }}
        >
          <span style={{ fontWeight: "600", textTransform: "capitalize" }}>
            {key}
          </span>
          <span style={{ color: "#333" }}>{String(value)}</span>
        </div>
      ))}

    
    </div>
   <div style={{ display: "flex", alignItems: "center", marginTop: "1rem"}}>
  <input
    type="checkbox"
    {...register("acceptTerms", { required: true })}
    style={{
      width: "18px",
      height: "18px",
      accentColor: "#4f46e5", // nice purple
      cursor: "pointer",
      marginRight: "8px",
    }}
  />
  <span style={{ fontSize: "18px", color: "#374151 ",paddingLeft:'5px' }}>
    Do you want to share your data
  </span>
</div>
  </div>
</>

   
  )
}




