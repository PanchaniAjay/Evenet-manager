// // import React from 'react'
// import './Update_user_ditel.css';
// import axios from 'axios'
// import { useNavigate } from 'react-router-dom'
// import React, { useState } from 'react'
// import Cookies from 'js-cookie';




// function Update_user_ditel() {
//     const navigate = useNavigate('')
//     const [fullName, setfullName] = useState()
//     const [email, setemail] = useState()
//     const [gender, setgender] = useState('')
//     const token = Cookies.get('tokenloginuser');


//     const logtouser = async (e) => {
//         e.preventDefault();
//         const data = {fullName , email,gender}
    
    
//         // if (!URL || !categoryName) {
//         //   setError("Please fill in all fields.");
//         //   return;
//         // }
    
//         // data.append('URL', URL, URL.name); // Include the filename in append
//         // data.append('categoryName', categoryName);
    
//         try {
//           const res = await axios.post('http://localhost:3046/api/v1/users/update', data, {
//             headers: { Authorization: token },
//           });
    
//           if (res.data?.success) {
//             alert(" successfully");
//             navigate('/profileuser')
//             // setEventData([...eventData, { URL, category_name: categoryName }]); // Update eventData state
//           } else {
//             alert("Wrong credentials");
//           }
//         } catch (err) {
//           // setError("Failed to post category. Please try again later.");
//         }
//       };
//     return (
//         <div>
//             <div class="container form-container col-md-4">
//                 <h2>UPDATE YOUR DETAILS</h2>
//                 <form onSubmit={logtouser}>
//                     <div class="mb-3">
//                         <label for="fullname" class="form-label">Full Name</label>
//                         <input value={fullName}
//                         onChange={(e)=>setfullName(e.target.value)}
//                          type="text" class="form-control" id="fullname" placeholder="Enter your full name" required />
//                     </div>
//                     <div class="mb-3">
//                         <label for="email" class="form-label">Email address</label>
//                         <input value={email} onChange={(e)=>setemail(e.target.value)} type="email" class="form-control" id="email" placeholder="Enter your email" required />
//                     </div>
//                     <div class="mb-3">
//                         <label for="gender" class="form-label">Gender</label>
//                         <select class="form-select" id="gender" required>
//                             <option selected disabled value="">Choose your gender</option>
//                             <option type="radio" value="Male" onChange={(e)=>setgender(e.target.value)}>Male</option>
//                             <option type="radio" value="Female" onChange={(e)=>setgender(e.target.value)}>Female</option>
//                             <option type="radio" value="Other" onChange={(e)=>setgender(e.target.value)}>Other</option>
//                         </select>
//                     </div>
//                     <button type="submit" class="btn btn-custom w-100">Submit</button>
//                 </form>
//             </div>

//         </div>
//     )
// }

// export default Update_user_ditel

import './Usereditprofile.css';
import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';

export default function Usereditprofile() {
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');

    const token = Cookies.get('userlogin');

    const update = async (e) => {
        e.preventDefault();
        const data = { firstName, lastName, email, address };

        try {
            const res = await axios.post(
                'https://sparkstoideas.daddy11.in/user/updateUser/6707822a74bcfa4dd60e62d5',
                data,
                { headers: { Authorization: token } }
            );
            alert('aj')
            if (res.data?.success) {
                alert('Profile updated successfully');
                navigate('/profileuser'); // Navigate to user profile on success
            } else {
                alert('Failed to update profile. Please check your inputs.');
            }
        } catch (err) {
            console.error('Error updating profile:', err);
            alert('An error occurred. Please try again later.');
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4" style={{ width: '400px' }}>
                <div className="text-center">
                    <img
                        src="https://via.placeholder.com/80"
                        className="rounded-circle mb-3"
                        alt="Profile"
                    />
                    <div className="upload-icon">
                        <i className="fa fa-camera"></i>
                    </div>
                </div>
                <form onSubmit={update}>
                    <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            type="text"
                            className="form-control"
                            id="firstName"
                            placeholder="Enter first name"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            type="text"
                            className="form-control"
                            id="lastName"
                            placeholder="Enter last name"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            className="form-control"
                            id="email"
                            placeholder="Enter email"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="address">Address</label>
                        <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="form-control"
                            id="address"
                            rows="2"
                            placeholder="Enter address"
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-success btn-block">
                        Save
                    </button>
                </form>
            </div>
        </div>
    );
}
