import { useFormik } from "formik"
import { useNavigate,useParams } from "react-router-dom"
import axios from "axios"
import { ToastContainer, toast } from 'react-toastify'
import { useEffect } from "react"

const UpdateEmployee = () => {
    let navigate = useNavigate()
    let {id} = useParams()
    let formik = useFormik({
        initialValues:{
            name:"",
            email:"",
            phone:"",
            dob:"",
            designation:"",
            photo:""
        },
        onSubmit:(details,{resetForm})=>{
            axios.put(`http://localhost:3000/employee/${id}`,details)
            resetForm()
            toast.success("Employee Created Successfully 🤩")
            setTimeout(()=>{
                navigate("/")
            },4000)
        

        }
    })
    let handleImageChange=(e)=>{
        let file = e.target.files[0]
        if(file){
            let reader = new FileReader()
            reader.onload=()=>{
                formik.setFieldValue("photo",reader.result)
            }
            reader.readAsDataURL(file)
        }
    }
    let fetchData = async()=>{
    let {data} = await axios.get(`http://localhost:3000/employee/${id}`)
    }
    useEffect(()=>{
        fetchData()
    },[])
    let { name,email,phone,dob,designation,photo} = formik.values
    let { handleChange, handleSubmit }= formik
    return (
    <>
    <form onSubmit={handleSubmit}>
        <label htmlFor='name'>Name:</label>
        <input type="text" name="name" id="name" placeholder='Enter your name' value={name} onChange={handleChange}/>
        <br/><br/>
        <label htmlFor='email'>Email:</label>
        <input type="email" name="email" id="email" placeholder='Enter your email' value={email} onChange={handleChange}/>
        <br/><br/>
        <label htmlFor='phone'>Phone:</label>
        <input type="tel" name="phone" id="phone" placeholder='Enter your mobileno' value={phone} onChange={handleChange}/>
        <br/><br/>
        <label htmlFor='dob'>Date of birth:</label>
        <input type="date" name="dob" id="dob" value={dob} onChange={handleChange}/>
        <br/><br/>
        <label htmlFor='designation'>Designation:</label>
        <input type="text" name="designation" id="designation" placeholder='Enter your designation' value={designation} onChange={handleChange}/>
        <br/><br/>
        <label htmlFor='photo'>Photo:</label>
        <input type="file" name="photo" id="photo" onChange={handleImageChange}/>
        <br/><br/>
        <input type="submit"/>
    </form>
        <ToastContainer />
        <button classname="home-btn" onClick={()=>navigate("/")}>Go to home page</button>
    </>
    )
}

export default UpdateEmployee