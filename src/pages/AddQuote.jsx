import {useState} from "react";
import axios from "axios";

export default function AddQuote(){

const [text,setText]=useState("");
const [author,setAuthor]=useState("");

const submit=async()=>{
await axios.post("http://localhost:5000/api/quotes/add",{text,author});
alert("Quote Added");
}

return(

<div>

<input placeholder="Quote"
onChange={e=>setText(e.target.value)}
/>

<input placeholder="Author"
onChange={e=>setAuthor(e.target.value)}
/>

<button onClick={submit}>Add Quote</button>

</div>

)

}