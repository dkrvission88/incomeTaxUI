import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AddEmployee from './pages/AddEmployee'
// import AddFestival from './pages/AddFestival'

// import BirthdayCard from './pages/WithAdmCTrl'
// import BirthdayCard from './pages/NewUpdate'
// import BirthdayCard from './pages/BirthdayCardWithFestQuet'
// import BirthdayCard from './pages/BirthdayCard'
// import BirthdayWishes from './pages/BirthdayWishes'
// import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <BirthdayCard/> */}
    {/* <BirthdayCard/> */}
    {/* <BirthdayCard/> */}
    {/* <BirthdayCard/> */}
    <App />
    {/* <BirthdayWishes/> */}
    {/* <AddFestival/> */}
  </StrictMode>
)
