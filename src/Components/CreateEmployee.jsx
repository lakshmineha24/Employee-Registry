import { useFormik } from "formik"
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";



const CreateEmployee = () => {
let formik=  useFormik({
    initialValues:{
      name:"",
      email:"",
      phone:"",
      dob:"",
      designation:"",
      photo:""
    },

    onSubmit:(details,{resetForm})=>{
      // console.log(details);
      // alert("form submitted")
      axios.post("http://localhost:3000/employee",details);
      resetForm()
      toast.success("employee created successfully")
      setTimeout(()=>{
        navigate("/")
      },4000)


    }
  })
// let  handleImageChange=(e)=>{
  // let reader= new FileReader()
  // reader.readAsDataURL(document.getElementById("photo").files[0])
  // reader.onload=()=>{
  //   formik.setFieldValue("photo",reader.result)
    // }
 let  handleImageChange=(e)=>{
  let file = e.target.files[0]
  if(file){
    let reader=new FileReader()
    reader.onload=()=>{
      formik.setFieldValue("photo",reader.result)
    }
    reader.readAsDataURL(file)
  }

}
let navigate=useNavigate()
let {name,email,dob,phone,designation,photo}=  formik.values
let {handleChange,handleSubmit}= formik
  return (
    <>
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name: </label>
      <input type="text" id="name" name="name" placeholder="enter your name" value={name} onChange={handleChange}/>
      <br /><br />
      <label htmlFor="email"> Email: </label>
      <input type="email" id="email" name="email" placeholder="enter your email" value={email} onChange={handleChange}/>
      <br /><br />
      <label htmlFor="phone"> Mobile NO: </label>
      <input type="tel" id="phone" name="phone" placeholder="enter your mobile number" value={phone} onChange={handleChange}/>
      <br /><br />
      <label htmlFor="dob"> Date of Birth: </label>
      <input type="date" id="dob" name="dob" placeholder="date of birth" value={dob}onChange={handleChange}/>
      <br /><br />
      <label htmlFor="designation"> Designation: </label>
      <input type="text" id="designation" name="designation" placeholder="enter your designation" value={designation}onChange={handleChange}/>
      <br /><br />
      <label htmlFor="photo"> Photo: </label>
      <input type="file" id="photo" name="photo" placeholder="enter your mobile number"onChange={handleImageChange} />
      <br /><br />
      <input type="submit" />
      <br /><br />
    </form>
     <ToastContainer />
    <button onClick={()=>navigate("/")}>Go to Home Page</button>
    </>
  )
}

export default CreateEmployee