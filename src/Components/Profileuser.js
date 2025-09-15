import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import './Profileuser.css'

import { useNavigate } from 'react-router-dom';
    
function Profileuser() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  
  const token = Cookies.get('tokenloginuser');



  return (
    <div className="profile-container">
      <div class="container-fluid">
        <div class="row">
            <nav class="col-md-3 col-lg-12 d-none d-md-block bg-dark ">
                <div class="sidebar-sticky">
                    <h4 class="text-white">Account Details</h4>
                    <ul class="nav flex-column">
                        <li class="nav-item">
                            <a class="nav-link text-white" href="/">Home</a>
                            {/* <p className='text-white'>Name:</p>
                            <p className='text-white'>email:</p> */}


                        </li>
                    </ul>
                    <a onClick={() => navigate('/Update_user_ditel')} className="btn btn-light btn-block nav-link" href="/Update_user_ditel">UPDATE USER DETAILS</a>

                    {/* <a href="#" class="btn btn-light btn-block"></a> */}
                    <h5 class="text-white mt-4">Change Account Details</h5>
                    <ul class="list-group">
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                            User1
                            
                            <a href="/" class="btn btn-link">✏️</a>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                            user1@example.com
                            <a href="/" class="btn btn-link">✏️</a>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                            Gender
                            <a href="/" class="btn btn-link">✏️</a>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                            1111
                            <a href="/" class="btn btn-link">✏️</a>
                        </li>
                    </ul>
                </div>
            </nav>
        </div>
    </div>
      
    </div>
  );
}

export default Profileuser;
