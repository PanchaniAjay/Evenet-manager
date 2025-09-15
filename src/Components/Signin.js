import React, { useState } from 'react'
import './signin.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Cookies from 'js-cookie';

// import Cookies from 'js-cookie';




export default function Signin() {
  const navigate = useNavigate('')
  const [mobile_no , setPhno] = useState()
  const [password , setPassword] = useState()
  const customtoken = 1;

  const logtouser = async(e)=>{
    e.preventDefault();
    const data = {mobile_no , password}
    await axios.post(`http://localhost:3046/api/v1/users/login` , data)
    .then((res)=>{
      
      console.log(res)
      if(res.data?.success ===true){
        Cookies.set('tokenloginuser',res.data.accessToken);
        navigate('/', { state: { customtoken, user: res.data.user } });
        // Cookies.set('tokenlogin',res.data.accessToken);
        // console.log(data.accessToken)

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
    <>
      <div className='container-flud overx'>
        <div className='row  '>
          <div className='col-sm-6 signining '>
            <img src='https://img.freepik.com/free-vector/geometric-gradient-futuristic-background_23-2149116406.jpg?size=626&ext=jpg' alt='src' />
          </div>
          <div className='col-sm-6 '>
            <div >
              <div className="row justify-content-center ">
                <div className="col-sm-6 justify-content-center">
                  <div className="card">
                    <div className="card-header  ">

                      Sign In
                    </div>
                    <div className="card-body">
                      <form>
                        <div className="form-group padsignform">
                          <label for="email">Phone Numbre</label>
                          <input value={mobile_no} onChange={(e)=>setPhno(e.target.value)}  type="text" className="form-control" id="text" placeholder="Enter Phno" />
                        </div>
                        <div className="form-group padsignform">
                          <label for="password">Password</label>
                          <input  value={password} onChange={(e)=>setPassword(e.target.value)} type="password" className="form-control" id="password" placeholder="Password" />
                        </div>
                        <div className='padsignform'>

                          <label >
                            <input class="form-check-input  " type="checkbox" value=""
                            />Remember me
                          </label>
                        </div>
                        <div className='padsignform'>

                          <button onClick={logtouser}  type="submit" className="btn btn-primary signinbtn ">Sign In</button>
                        </div>
                        <div className='forgot' >
                          <a className='forgotpas password1' href="/">Forgot Password</a>
                        <a onClick={()=>navigate('/Formsignup')} className='forgotpas dontacount' href="/Formsignup">Dont have an account ? sign up</a>

                        </div>
                        <div >
                          <p className='copyright'>
                            <a className='copyrightatag' href='/'> Copyright</a> <strong> @</strong>Your Website 2024
                          </p>
                        </div>
                        
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div  >




              ``

            </div>
          </div>

        </div>
      </div>
    </>

  )
}
// 9328608883