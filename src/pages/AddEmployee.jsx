// import {useState} from "react";
// import axios from "axios";

// export default function AddEmployee(){

// const [form,setForm]=useState({
// name:"",
// designation:"",
// email:"",
// phone:"",
// dob:"",
// anniversary:""
// });

// const submit=async()=>{
// await axios.post("http://localhost:5000/api/employees/add",form);
// alert("Employee Added");
// }

// return(

// <div className="form">

// <input placeholder="Name"
// onChange={e=>setForm({...form,name:e.target.value})}
// />

// <input placeholder="Designation"
// onChange={e=>setForm({...form,designation:e.target.value})}
// />

// <input placeholder="Email"
// onChange={e=>setForm({...form,email:e.target.value})}
// />

// <input placeholder="Phone"
// onChange={e=>setForm({...form,phone:e.target.value})}
// />

// <input type="date"
// onChange={e=>setForm({...form,dob:e.target.value})}
// />

// <input type="date"
// onChange={e=>setForm({...form,anniversary:e.target.value})}
// />

// <button onClick={submit}>Add Employee</button>

// </div>

// )
// }


import { useState } from "react";
import axios from "axios";
import "./form.css";

export default function AddEmployee() {

  const [form, setForm] = useState({
    name: "",
    designation: "",
    email: "",
    phone: "",
    dob: "",
    anniversary: ""
  });

  const submit = async () => {
    await axios.post("http://localhost:5000/api/employees/add", form);
    alert("Employee Added");
  };

  return (
    <div className="form-container">

      <h2>Add Employee</h2>

      <input placeholder="Name"
        onChange={e => setForm({...form, name:e.target.value})}
      />

      <input placeholder="Designation"
        onChange={e => setForm({...form, designation:e.target.value})}
      />

      <input placeholder="Email"
        onChange={e => setForm({...form, email:e.target.value})}
      />

      <input placeholder="Phone"
        onChange={e => setForm({...form, phone:e.target.value})}
      />

      <input type="date"
        onChange={e => setForm({...form, dob:e.target.value})}
      />

      <input type="date"
        onChange={e => setForm({...form, anniversary:e.target.value})}
      />

      <button onClick={submit}>Save</button>

    </div>
  );
}