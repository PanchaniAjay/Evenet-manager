import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'
import Navbar from './Components/Navbar'
import Event from './Components/Event'
import Gallery from './Components/Gallery'
import Contect from './Components/Contect'
import Signin from './Components/Signin'
import Formsignup from './Components/Formsignup'
// import Admin from './Components/Admin'
import Adminuselist from './Components/Adminuselist'
import Eventpart1 from './Components/Eventpart1'
import Enerpart1event from './Components/Enerpart1event'
import Eventpost from './Components/Eventpost'
import Login from './Components/Login'
import Userlist from './Components/Userlist'
import Postcategery from './Components/Postcategery'
import Adminprofile from './Components/Adminprofile'
import Changepassword from './Components/Changepassword'
import Userditail from './Components/Userditail'
import Acount from './Components/Acount'
import Changeuserpass from './Components/Changeuserpass'
import Footer from './Components/Footer'
import Profileuser from './Components/Profileuser'
import ChangeDetail from './Components/ChangeDetail';
import Update_user_ditel from './Components/Update_user_ditel';
import Bookedvent from './Components/Bookedvent';











function App() {
  return (
    <div>

      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/event' element={<Event />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/contect' element={<Contect />} />
          <Route path='/signin' element={<Signin />} />
          <Route path='/Formsignup' element={<Formsignup />} />
          <Route path='/Admin' element={<Userlist />} />
          <Route path='/eventpart1' element={<Eventpart1 />} />
          <Route path='/Enerpart1event' element={<Enerpart1event />} />
          <Route path='/' element={<Adminuselist />} />
          <Route path='/Eventpost' element={<Eventpost />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/Userlist' element={<Userlist />} />
          <Route path='/Postcategery' element={<Postcategery />} />
          <Route path='/Adminprofile' element={<Adminprofile />} />
          <Route path='/Changepassword' element={<Changepassword />} />
          <Route path='/Userditail' element={<Userditail />} />
          <Route path='/Acount' element={<Acount />} />
          <Route path='/Changeuserpass' element={<Changeuserpass />} />
          <Route path='/Footer' element={<Footer />} />
          <Route path='/Profileuser' element={<Profileuser />} />
          <Route path="/changedetail" element={<ChangeDetail />} />
          <Route path="/Update_user_ditel" element={<Update_user_ditel />} />
          <Route path="/Bookedvent" element={<Bookedvent />} />




























        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
