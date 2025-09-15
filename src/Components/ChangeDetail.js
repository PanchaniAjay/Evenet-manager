// src/components/ChangeDetail.js

// import React, { useState } from 'react';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// function ChangeDetail() {
//   const [password, setpassword] = useState('');
//   const [newPassword, setnewPassword] = useState('');
//   const token = Cookies.get('tokenloginuser');

//   const handle = async (e) => {
//     e.preventDefault();
//     const data = {password , newPassword}
//     try {
//       const res = await axios.post(`http://localhost:3046/api/v1/users/passwordChange`, data, {
//         headers: { Authorization: token },
//       })

//       if (res.data.success===true) {
//         console.log('success')
//         // setMessage('Details updated successfully!');
//       } else {
//         // setMessage('Failed to update details.');
//       }
//     } catch (err) {
//       console.error(err);
//       // setMessage('An error occurred while updating details.');
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Change Your password</h2>
//       <form >
//         <div className="mb-3">
//           <label htmlFor="fullName" className="form-label">password</label>
//           <input
//             type="password"
//             className="form-control"
//             id="fullName"
//             value={password}
//             onChange={(e) => setpassword(e.target.value)}
//             required
//           />
//         </div>
//         <div className="mb-3">
//           <label htmlFor="email" className="form-label">new password</label>
//           <input
//             type="password"
//             className="form-control"
//             id="email"
//             value={newPassword}
//             onChange={(e) => setnewPassword(e.target.value)}
//             required
//           />
//         </div>
//         <button onClick={handle} type='submit' className="btn btn-primary">Submit</button>
//       </form>
//       {/* {message && <p className="mt-3">{message}</p>} */}
//     </div>
//   );
// }

// export default ChangeDetail;

//11-9-24

// import React, { useState } from 'react';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function ChangeDetail() {

//   const [password, setPassword] = useState('');
//   const [newPassword, setNewPassword] = useState('');
//   // const [message, setMessage] = useState('');
//   const token = Cookies.get('tokenloginuser');

//   const handle = async (e) => {
//     e.preventDefault();
//     const data = { password, newPassword };

//     // try {
//     //   const res = await axios.post('http://localhost:3046/api/v1/users/passwordChange', data, {
//     //     headers: { Authorization: `Bearer ${token}` },
//     //   });

//     //   if (res.data.success) {
//     //     console.log('Success')
//     //     setMessage('Details updated successfully!');
//     //   } else {
//     //     setMessage('Failed to update details.');
//     //   }
//     // } catch (err) {
//     //   console.error(err);
//     //   setMessage('An error occurred while updating details.');
//     // }

//     await axios.post(`http://localhost:3046/api/v1/users/passwordChange`, data,{
//       headers: { Authorization: `Bearer ${token}` },
//     })
//             .then((res) => {
//                 console.log(res)
//                 if (res.data?.success === true) {
//                     // Cookies.set('tokenlogin', res.data.accessToken);
//                     alert("success")
//                     // console.log(res.data.accessToken)
//                     // navigate('/Postcategery')
//                     // navigate('/Eventpost')
//                     console.log(res.data.message)
//                 }
//                 else {
//                     alert("wrong crdentials")
//                     console.log(res.data.message)
//                 }
//             })
//             .catch((err) => {
//                 console.log(err)
//             })
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Change Your Password</h2>
//       <form >
//         <div className="mb-3">
//           <label htmlFor="password" className="form-label">Current Password</label>
//           <input
//             type="password"
//             className="form-control"
//             id="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>
//         <div className="mb-3">
//           <label htmlFor="newPassword" className="form-label">New Password</label>
//           <input
//             type="password"
//             className="form-control"
//             id="newPassword"
//             value={newPassword}
//             onChange={(e) => setNewPassword(e.target.value)}
//             required
//           />
//         </div>
//         <button onClick={handle} type="submit" className="btn btn-primary">Submit</button>
//       </form>
//       {/* {message && <p className="mt-3">{message}</p>} */}
//     </div>
//   );
// }

//12-9-24

// import React, { useState } from 'react';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function ChangeDetail() {
//   const [password, setPassword] = useState('');
//   const [newPassword, setNewPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState(null);
//   const token = Cookies.get('tokenloginuser');

//   const handle = async (e) => {
//     e.preventDefault();
//     const data = { password, newPassword };

//     try {
//       const res = await axios.post('http://localhost:3046/api/v1/users/passwordChange', data, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (res.data.success) {
//         setMessage('Password changed successfully!');
//         setError(null);
//         // Optionally redirect or reset form
//       } else {
//         setError('Failed to update password.');
//         setMessage('');
//       }
//     } catch (err) {
//       setError('An error occurred while updating the password.');
//       setMessage('');
//       console.error(err);
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Change Your Password</h2>
//       <form onSubmit={handle}>
//         <div className="mb-3">
//           <label htmlFor="password" className="form-label">Current Password</label>
//           <input
//             type="password"
//             className="form-control"
//             id="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>
//         <div className="mb-3">
//           <label htmlFor="newPassword" className="form-label">New Password</label>
//           <input
//             type="password"
//             className="form-control"
//             id="newPassword"
//             value={newPassword}
//             onChange={(e) => setNewPassword(e.target.value)}
//             required
//           />
//         </div>
//         <button type="submit" className="btn btn-primary">Submit</button>
//       </form>

//       {message && <p className="mt-3 text-success">{message}</p>}
//       {error && <p className="mt-3 text-danger">{error}</p>}
//     </div>
//   );
// }


// import React, { useState } from 'react'
// import './signin.css'
// import { useNavigate } from 'react-router-dom'
// import axios from 'axios'
// import Cookies from 'js-cookie';

// // import Cookies from 'js-cookie';




// export default function Signin() {
//   const navigate = useNavigate('')
//   const [mobile_no , setPhno] = useState()
//   const [password , setPassword] = useState()
//   const customtoken = 1;
//   const token = Cookies.get('tokenloginuser');

//   const logtouser = async(e)=>{
//     e.preventDefault();
//     const data = {mobile_no , password}
//     await axios.post(`http://localhost:3046/api/v1/users/login` , data,
//       headers: { Authorization: `Bearer ${token}` },
//     )
//     .then((res)=>{
      
//       console.log(res)
//       if(res.data?.success ===true){
//         // Cookies.set('tokenloginuser',res.data.accessToken);
//         // navigate('/', { state: { customtoken, user: res.data.user } });
//         // Cookies.set('tokenlogin',res.data.accessToken);
//         // console.log(data.accessToken)

//         console.log("hiii")
//       }
//       else{
//         alert("wrong crdentials")
//       }
//     })
//     .catch((err)=>{
//       console.log(err)
//     })
//   }
  
  

//   return (
//     <>
//       <div className='container-flud overx'>
//         <div className='row  '>
//           <div className='col-sm-6 signining '>
//             <img src='https://img.freepik.com/free-vector/geometric-gradient-futuristic-background_23-2149116406.jpg?size=626&ext=jpg' alt='src' />
//           </div>
//           <div className='col-sm-6 '>
//             <div >
//               <div className="row justify-content-center ">
//                 <div className="col-sm-6 justify-content-center">
//                   <div className="card">
//                     <div className="card-header  ">

//                       Sign In
//                     </div>
//                     <div className="card-body">
//                       <form>
//                         <div className="form-group padsignform">
//                           <label for="email">Phone Numbre</label>
//                           <input value={mobile_no} onChange={(e)=>setPhno(e.target.value)}  type="text" className="form-control" id="text" placeholder="Enter Phno" />
//                         </div>
//                         <div className="form-group padsignform">
//                           <label for="password">Password</label>
//                           <input  value={password} onChange={(e)=>setPassword(e.target.value)} type="password" className="form-control" id="password" placeholder="Password" />
//                         </div>
//                         <div className='padsignform'>

//                           <label >
//                             <input class="form-check-input  " type="checkbox" value=""
//                             />Remember me
//                           </label>
//                         </div>
//                         <div className='padsignform'>

//                           <button onClick={logtouser}  type="submit" className="btn btn-primary signinbtn ">Sign In</button>
//                         </div>
//                         <div className='forgot' >
//                           <a className='forgotpas password1' href="/">Forgot Password</a>
//                         <a onClick={()=>navigate('/Formsignup')} className='forgotpas dontacount' href="/Formsignup">Dont have an account ? sign up</a>

//                         </div>
//                         <div >
//                           <p className='copyright'>
//                             <a className='copyrightatag' href='/'> Copyright</a> <strong> @</strong>Your Website 2024
//                           </p>
//                         </div>
                        
//                       </form>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div  >




//               ``

//             </div>
//           </div>

//         </div>
//       </div>
//     </>

//   )
// }

import React, { useEffect, useState } from 'react';
import './signin.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';

export default function Signin() {
  const navigate = useNavigate();
  const [password, setpassword] = useState('');
  const [newPassword, setnewPassword] = useState('');
  // const customtoken = 1;
  const token = Cookies.get('tokenloginuser');

  const logtouser = async (e) => {
    e.preventDefault();
    const data = {password , newPassword}


    // if (!URL || !categoryName) {
    //   setError("Please fill in all fields.");
    //   return;
    // }

    // data.append('URL', URL, URL.name); // Include the filename in append
    // data.append('categoryName', categoryName);

    try {
      const res = await axios.post('http://localhost:3046/api/v1/users/passwordChange', data, {
        headers: { Authorization: token },
      });

      if (res.data?.success) {
        alert(" successfully");
        navigate('/signin')
        // setEventData([...eventData, { URL, category_name: categoryName }]); // Update eventData state
      } else {
        alert("Wrong credentials");
      }
    } catch (err) {
      // setError("Failed to post category. Please try again later.");
    }
  };

  return (
    <>
      <div className='container-flud overx'>
        <div className='row'>
          <div className='col-sm-6 signining'>
            <img
              src='https://img.freepik.com/free-vector/geometric-gradient-futuristic-background_23-2149116406.jpg?size=626&ext=jpg'
              alt='Background'
            />
          </div>
          <div className='col-sm-6'>
            <div className='row justify-content-center'>
              <div className='col-sm-6'>
                <div className='card'>
                  <div className='card-header'>UPDATE PASSWORD</div>
                  <div className='card-body'>
                    <form onSubmit={logtouser}>
                      <div className='form-group padsignform'>
                        <label htmlFor='email'>OLD PASSWORD</label>
                        <input
                          value={password}
                          onChange={(e) => setpassword(e.target.value)}
                          type='text'
                          className='form-control'
                          id='text'
                          placeholder='Enter HEAR'
                        />
                      </div>
                      <div className='form-group padsignform'>
                        <label htmlFor='password'> NEW Password</label>
                        <input
                          value={newPassword}
                          onChange={(e) => setnewPassword(e.target.value)}
                          type='password'
                          className='form-control'
                          id='password'
                          placeholder='Password'
                        />
                      </div>
                     
                      <div className='padsignform'>
                        <button  type='submit' className='btn btn-primary signinbtn'>
                          UPDATE
                        </button>
                      </div>
                     
                      <div>
                        <p className='copyright'>
                          <a className='copyrightatag' href='/'>
                            Copyright
                          </a>{' '}
                          <strong> @</strong>Your Website 2024
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
