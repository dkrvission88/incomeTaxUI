// import { useState } from "react";
// import axios from "axios";

// export default function Dashboard(){

// const [settings,setSettings]=useState({
// showBirthdays:true,
// showAnniversaries:true,
// showFestivals:true,
// showQuotes:true
// });

// const updateSettings = async () =>{
// await axios.post("http://localhost:5000/api/settings/update",settings);
// alert("Settings Updated");
// }

// return(

// <div className="admin-dashboard">

// <h1>Admin Dashboard</h1>

// <label>
// <input type="checkbox"
// checked={settings.showBirthdays}
// onChange={e=>setSettings({...settings,showBirthdays:e.target.checked})}
// />
// Show Birthdays
// </label>

// <label>
// <input type="checkbox"
// checked={settings.showAnniversaries}
// onChange={e=>setSettings({...settings,showAnniversaries:e.target.checked})}
// />
// Show Anniversary
// </label>

// <label>
// <input type="checkbox"
// checked={settings.showFestivals}
// onChange={e=>setSettings({...settings,showFestivals:e.target.checked})}
// />
// Show Festivals
// </label>

// <label>
// <input type="checkbox"
// checked={settings.showQuotes}
// onChange={e=>setSettings({...settings,showQuotes:e.target.checked})}
// />
// Show Quotes
// </label>

// <button onClick={updateSettings}>Save</button>

// </div>

// )
// }

import { Link } from "react-router-dom";
import "./dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">

      <h1>🎯 Admin Dashboard</h1>

      <div className="cards">

        <Link to="/admin/employee" className="card">
          👨‍💼 Add Employee
        </Link>

        <Link to="/admin/quote" className="card">
          💬 Add Quote
        </Link>

        <Link to="/admin/festival" className="card">
          🎊 Add Festival
        </Link>

      </div>

    </div>
  );
}