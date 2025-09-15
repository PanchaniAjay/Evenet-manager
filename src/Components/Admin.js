import React from 'react'
import './Admin.css'
import { useNavigate } from 'react-router-dom'

// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import './Adminuselist.js'
// import Adminuselist from './Adminuselist'



export default function Admin() {
  const navigate = useNavigate('')

  return (
    <>
    <div className='adminnavpad'>

    
      <div className='navbarbody'>
        {/* <BrowserRouter> */}
        <div class="container-fluid  padingforfix">
          <div class="row">
            {/* <!-- Sidebar --> */}
            <nav class="col-sm-md-1 col-sm-lg-2 d-md-block sidebar">
              <div class="position-sticky">
                <ul class="nav flex-column">
                  <li class="nav-item">
                    <a onClick={() => navigate('/Admin')} class="nav-link active" href="/Admin">User List</a>
                  </li>
                  <li class="nav-item">
                    <a onClick={() => navigate('/Eventpost')} class="nav-link" href="/Eventpost">Event Post</a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="/">Book Event</a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="/">Post Categery</a>
                  </li>
                  <li class="nav-item">
                    <a onClick={() => navigate('/Login')} class="nav-link" href="/Login">Log out</a>
                  </li>
                </ul>
              </div>
            </nav>

            <main class="col-sm-11 ms-sm-auto  px-md-4 content">



            </main>
          </div>
        </div>
        <div class="sidebar">
          <a onClick={() => navigate('/Userlist')} class="nav-link active" href="/Userlist">User List</a>
          <a onClick={() => navigate('/Eventpost')} class="nav-link" href="/Eventpost">Event Post</a>

          <a href="#contact">BOOK EVENT</a>
          <a onClick={() => navigate('/Postcategery')} class="nav-link" href="/Postcategery">Postcategery</a>
          <a onClick={() => navigate('/Login')} class="nav-link" href="/Login">LOGOUT</a>

        </div>

        {/* </BrowserRouter> */}
      </div>
      </div>
    </>
  )
}
