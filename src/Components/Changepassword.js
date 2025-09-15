import React, { useState } from 'react'
import Admin from './Admin'
import './Admin.css'
import './Userlist.css'
import './Adminprofile.css'
import axios from 'axios'


import Adminnavbar from './Adminnavbar'
import { useNavigate } from 'react-router-dom'

export default function Changepassword() {
    const navigate = useNavigate('')
    const [password , setpassword] = useState()
    const [newPassword , setnewPassword] = useState()

    const login = async(e)=>{
        e.preventDefault();
        const data = {password , newPassword}
        await axios.post(`http://localhost:3046/api/v1/admin/passwordChange` , data)
        .then((res)=>{
          console.log(res)
          if(res.data?.success ===true){
            // navigate('/home')
            console.log("hiii")
          }
          else{
            alert("wrong crdentials")
          }
        })
        .catch((err)=>{
          console.log(err)
        })
      }
      


    return (
        <div>
            <div>
                <div className='sidebar1'>

                    <Admin />
                </div>
                <div className='mainpart2'>
                    <Adminnavbar />
                    <div className='row d-flex justify-content-center newimgcolor'>
                        <img className='newimg-2' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />


                    </div>
                    <div className=' disfle'>

<button onClick={() => navigate('/Adminprofile')} type="button" class="btn  btn-dark disflebtn">Personal Detail</button>
                        <a onClick={() => navigate('/Changepassword')} class="nav-link active adminnavbarr" href="/Changepassword">

                            <button type="button" class="btn btn-dark disflebtn">Change Password</button>
                        </a>
                    </div>
                    <div className='profiletextinput'>
                        <h4>Change Password</h4>
                        <form>
                            <div class="mb-3 formflex">
                                <div className='formwidth'>
                                    <label for="exampleInputEmail1" class="form-label">Old Password</label>

                                    <input value={password} onChange={(e)=>setpassword(e.target.value)} type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                </div>
                                <div className='formwidth'>
                                    <label for="exampleInputEmail1" class="form-label">New Password</label>

                                    <input value={newPassword} onChange={(e)=>setnewPassword(e.target.value)} type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                </div>
                                <div className='formwidth'>
                                    <label for="exampleInputEmail1" class="form-label">Conform Password</label>

                                    <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                </div>
                            </div>
                        </form>
                        <div className='d-flex justify-content-end'>
                            <button onClick={login} type="button" class="btn btn-primary">Upgrade</button>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}
