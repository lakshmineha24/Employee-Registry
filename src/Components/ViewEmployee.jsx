import axios from 'axios'
import React, { use, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewEmployee = () => {
  let {id}= useParams()
  let [employee,setEmployee]= useState(null)
 let fetchData= async()=>{
    let {data}=  await axios.get(`http://localhost:3000/employee/${id}`)
    setEmployee(data)
 }
 useEffect(()=>{
  fetchData()
 },[])
  
  return (
    <div> 
      {employee == null ? "Loading..." : 
      <article>
          <h1>{employee.name}</h1>
                  <p> {employee.email} </p>
                  <p> 📞 +91 {employee.phone} </p>
                  <p> 🎂 {employee.dob} </p>
                  <h2> {employee.designation} </h2>
                  <img src={employee.photo} alt={employee.name} height={100} width={100}/> <br />
            
        </article>}
    </div>
            
  )
}

export default ViewEmployee