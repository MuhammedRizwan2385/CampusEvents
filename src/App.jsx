
import './App.css'
import Home from './Pages/Home'
import EventDetails from './Pages/EventDetails'
import About from './Pages/About'
import Events from './Pages/Events'
import RegistrationStatus from './Pages/RegistrationStatus'
import Adminlogin from './Admin/Pages/Adminlogin'
import Dashboard from './Admin/Pages/Dashboard'
import ManageEvents from './Admin/Pages/ManageEvents'
import { Route, Routes } from 'react-router-dom'
import  ManageRegistrations from './Admin/Pages/ManageRegistrations'
import AdminRegistration from './Admin/Pages/AdminRegistration'




function App() {


  return (
    <>
      <Routes>
        {/* common routes */}
        <Route path="/" element={<Home/>}/>
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/about" element={<About/>}/>
        <Route path="/events" element={<Events/>}/>
        <Route path="/registrationstatus" element={< RegistrationStatus/>}/>



        {/* Admin */}
        <Route path='/admin/dashboard' element={<Dashboard/>}/>
        <Route path='/admin/login' element={<Adminlogin/>}/>
        <Route path='/admin/manageevents' element={<ManageEvents/>}/>   
        <Route path='/admin/manageregistrations' element={<ManageRegistrations />}/>   
        <Route path='/admin/registrations' element={<AdminRegistration />}/>   
      

      </Routes>
    </>
  )
}

export default App
