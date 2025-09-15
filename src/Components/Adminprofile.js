import React, { useState } from 'react'
import Admin from './Admin'
import './Admin.css'
import './Userlist.css'
import './Adminprofile.css'

import Adminnavbar from './Adminnavbar'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import Cookies from 'js-cookie';

export default function Adminprofile() {

    
    const navigate = useNavigate('')
    const [fullName, setfullName] = useState()
    const [email, setemail] = useState()
    const token = Cookies.get('tokenlogin');

    const update = async (e) => {
        e.preventDefault();
        const data = {fullName , email}
    
    
        // if (!URL || !categoryName) {
        //   setError("Please fill in all fields.");
        //   return;
        // }
    
        // data.append('URL', URL, URL.name); // Include the filename in append
        // data.append('categoryName', categoryName);
    
        try {
          const res = await axios.post('http://localhost:3046/api/v1/admin/update', data, {
            headers: { Authorization: token },
          });
    
          if (res.data?.success) {
            // alert(" successfully");
            navigate('/admin')
            // setEventData([...eventData, { URL, category_name: categoryName }]); // Update eventData state
          } else {
            alert("Wrong credentials");
          }
        } catch (err) {
          // setError("Failed to post category. Please try again later.");
        }
      };

    

   

    return (
        <div className='adminprofile'>
            <div className='sidebar1'>

                <Admin />
            </div>
            <div className='mainpart2'>
                <Adminnavbar />
                <div className='row d-flex justify-content-center newimgcolor'>
                    <img className='newimg-2' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />


                </div>
                <div className=' disfle'>

                    <button type="button" class="btn btn-dark disflebtn">Personal Detail</button>
                    <a onClick={() => navigate('/Changepassword')} class="nav-link active adminnavbarr" href="/Changepassword">

                        <button type="button" class="btn btn-dark disflebtn">Change Password</button>
                    </a>
                </div>
                <div className='profiletextinput'>
                    <h4>Personal Detail</h4>
                    <form>
                        <div class="mb-3 formflex">
                            <div className='formwidth'>
                                <label for="exampleInputEmail1" class="form-label">Full Name</label>

                                <input value={fullName}
                                onChange={(e)=>setfullName(e.target.value)}
                                 type="email"
                                  class="form-control" 
                                  id="exampleInputEmail1" 
                                  aria-describedby="emailHelp" />
                            </div>
                            <div className='formwidth'>
                                <label for="exampleInputEmail1" class="form-label">Email address</label>

                                <input value={email}
                                 type="email" 
                                 onChange={(e)=>setemail(e.target.value)}
                                 class="form-control" 
                                 id="exampleInputEmail1" 
                                 aria-describedby="emailHelp" />
                            </div>
                        </div>
                    </form>
                    <div className='d-flex justify-content-end'>
                        <button onClick={update} type="button" class="btn btn-primary">Upgrade</button>

                    </div>
                </div>

            </div>

        </div>
    )
}
