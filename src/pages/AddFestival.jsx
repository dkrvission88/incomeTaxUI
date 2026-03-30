import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AddFestival.css";

export default function AddFestival() {
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    date: ""
  });

  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!form.title || !form.subtitle || !form.date) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/festivals/add", form);

      toast.success("Festival added successfully 🎉");

      setForm({
        title: "",
        subtitle: "",
        date: ""
      });

    } catch (err) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Add Festival 🎊</h2>

        <input
          value={form.title}
          placeholder="Festival Name"
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <input
          value={form.subtitle}
          placeholder="Message"
          onChange={e => setForm({ ...form, subtitle: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={e => setForm({ ...form, date: e.target.value })}
        />

        <button onClick={submit} disabled={loading}>
          {loading ? "Adding..." : "Add Festival"}
        </button>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}



// import {useState} from "react";
// import axios from "axios";

// export default function AddFestival(){

// const [form,setForm]=useState({
// title:"",
// subtitle:"",
// date:""
// });

// const submit=async()=>{
// await axios.post("http://localhost:5000/api/festivals/add",form);
// }

// return(

// <div>

// <input placeholder="Festival Name"
// onChange={e=>setForm({...form,title:e.target.value})}
// />

// <input placeholder="Message"
// onChange={e=>setForm({...form,subtitle:e.target.value})}
// />

// <input type="date"
// onChange={e=>setForm({...form,date:e.target.value})}
// />

// <button onClick={submit}>Add Festival</button>

// </div>

// )

// }