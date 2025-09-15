// import React from 'react'
import './Formsignup.css'
import './signin.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import React, { useState } from 'react'





export default function Formsignup() {
  const navigate = useNavigate('')
  const [fullName , setfullName] = useState()
  const [email , setemail] = useState()
  const [gender,setgender] = useState('')
  const [mobile_no , setmobile_no] = useState()
  const [password , setpassword] = useState() 

  
  
  const signouser=async(e)=>{
    e.preventDefault();
    const data = {fullName,email,gender,mobile_no,password}
    await axios.post(`http://localhost:3046/api/v1/users/register` , data)
    .then((res)=>{
      console.log(res)
      if(res.data?.success === true){
        console.log("hiii")
         navigate('/signin')
      }
      else{
        alert("wrong crdentials")
      }
    })
    .catch((err)=>{
      console.log(err)
    })

    // .then((res) => {
    //   console.log( res);
    //   if(res.data?.success ===true){
    //     console.log("ajay")
    //   }
    //   else{
    //     alert("wrong crdentials")
    //     console.log(data)
    //   }
    // })
    // .catch((err) => {
    //   console.log(err)
    // });

   


  }




  return (
    <>
      
      <div className='row xrow'>
        <div className='col-sm-7'>
        <img src="https://images.pexels.com/photos/2569997/pexels-photo-2569997.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" class="img-fluid" alt="PlaceholImage"/>

        </div>
        <div className='col-sm-5 justify-content-center'>
          <card className="container">
            <div className="card-header  ">

              Sign up
            </div>
            <div className="card-body">
              <form>
                <div className="form-group padsignform">
                  <input value={fullName}
                   onChange={(e)=>setfullName(e.target.value)} 
                   type="text" 
                   className="form-control" 
                   id="name"
                    aria-describedby="emailHelp"
                     placeholder="Enter Name" />
                </div>
                <div className="form-group padsignform">
                  <input value={email} onChange={(e)=>setemail(e.target.value)} type="email" className="form-control" id="email" aria-describedby="emailHelp" placeholder="Enter email" />
                </div>
                <div class="form-check">

                  <div class="form-check form-check-inline">
                    <input 
                    name="male"
                    type="radio" 
                    value='male'
                    onChange={(e)=>setgender(e.target.value)}
                    class="form-check-input" 
                    id="inlineRadio1"
                     />
                    <label class="form-check-label" for="inlineRadio1">MALE</label>
                  </div>

                  <div class="form-check form-check-inline">
                    <input 
                    name="selectedOption"
                    type="radio" 
                    value='female'
                    onChange={(e)=>setgender(e.target.value)}
                    class="form-check-input" 
                    id="inlineRadio2"
                      />
                    <label class="form-check-label" for="inlineRadio1">FEMALE</label>
                  </div>
                  <div class="form-check form-check-inline">
                  <input 
                    name="selectedOption"
                    type="radio" 
                    value='other'
                    onChange={(e)=>setgender(e.target.value)}
                    class="form-check-input" 
                    id="inlineRadio3"
                      />                    <label class="form-check-label" for="inlineRadio1">OTHER</label>
                  </div>
                </div>
                <div className="form-group padsignform">
                  <input value={mobile_no} onChange={(e)=>setmobile_no(e.target.value)} type="number" className="form-control" id="number" aria-describedby="emailHelp" placeholder="Enter Number" />
                </div>
                <div className="form-group padsignform">
                  <input value={password} onChange={(e)=>setpassword(e.target.value)} type="password" className="form-control" id="password" placeholder="Password" />
                </div>
                {/* <div className="form-group padsignform">
                  <input type="password" className="form-control" id="password2" placeholder=" Confirm Password" />
                </div> */}
                <div className='padsignform'>
                  <label >
                    <input class="form-check-input  " type="checkbox" value=""
                    />Remember me
                  </label>
                </div>
                <div className='padsignform'>

                  <button onClick={signouser} type="submit" className="btn btn-primary signinbt ">Sign In</button>
                </div>
                <div className='forgot' >
                  <a className='forgotpas password1' href="/">Already have an acount ? Sign in</a>
                </div>

              </form>
            </div>
          </card>
        </div>
      </div>
    </>
  )
}



//=====================================================================