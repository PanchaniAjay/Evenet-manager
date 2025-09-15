// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom'
// import './Navbar.css'
// import { useLocation } from 'react-router-dom';
// import axios from 'axios';
// import Cookies from 'js-cookie';


// function Navbar() {
//   const [eventData, setEventData] = useState([]);

//   const navigate = useNavigate('')
//   const location = useLocation();
//   const customtoken = location.state?.customtoken;
//   console.log('this :', customtoken)
//   const token = Cookies.get('tokenlogin');


//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
//           headers: { Authorization: token },
//         });

//         if (res.data?.success === true && Array.isArray(res.data.message)) {
//           setEventData(res.data.message);
//         } else {
//           throw new Error("Invalid data format or unsuccessful response.");
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchEventData();
//   }, [token]);
//   return (
//     <div>
//       <div className='wholediv'>


//         <div className=' container '>



//           <nav className="navbar navbar-expand-lg">
//             <div className="container-fluid">
//               <a className="navbar-brand " href="/">HARMONI</a>
//               <button className="navbar-toggler navcolor" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//                 <span className="navbar-toggler-icon "></span>
//               </button>
//               <div className="collapse navbar-collapse " id="navbarSupportedContent">
//                 <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//                   <li className="nav-item">
//                     <a className="nav-link active" aria-current="page" href="/">Home</a>
//                   </li>
//                   <li className="nav-item">
//                     <a onClick={() => navigate('/about')} className="nav-link" href='/about'>ABOUT</a>
//                   </li>
//                   <li className="nav-item">
//                     <a onClick={() => navigate('/event')} className="nav-link" href="/event">EVENTS</a>
//                   </li>
//                   <li className="nav-item">
//                     <a onClick={() => navigate('/gallery')} className="nav-link" href="/gallery">GALLERY</a>
//                   </li>
//                   <li className="nav-item">
//                     <a onClick={() => navigate('/contect')} className="nav-link" href="/contect">CONTECTt{customtoken}</a>
//                   </li>
//                 </ul>

//                 <form className="d-flex">
//                   {customtoken === 1 ? (
//                     <div className="dropdown">
//                       {eventData.length > 0 ? (
//                         eventData.map((e, i) => (
//                           <button key={i} className="btn btn-primary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
//                           {e.fullName}
//                         </button>
//                         ))
//                       ) : (
//                         <p>No events available</p>
//                       )}

//                       <ul className="dropdown-menu">
//                         <li><a className="dropdown-item" href="/">Action 1</a></li>
//                         <li><a className="dropdown-item" href="/">Action 2</a></li>
//                         <li><a className="dropdown-item" href="/">Action 3</a></li>

//                       </ul>
//                     </div>
//                   ) : (
//                     <button type="button" onClick={() => navigate('/signin')} className="btn btn-primary">
//                       Sign In
//                     </button>
//                   )}
//                 </form>
//               </div>
//             </div>
//           </nav>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Navbar


//date=9-9-10

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';

function Navbar() {
  const [eventData, setEventData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [buttonName, setButtonName] = useState(''); // Added state for button name

  const navigate = useNavigate();
  const location = useLocation();
  const customtoken = location.state?.customtoken;
  
  console.log('this :', customtoken);
  const token = Cookies.get('tokenloginuser');
  console.log('tokeeeen',token)

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const res = await axios.get('http://localhost:3046/api/v1/users/getcurrentUser', {
          headers: { Authorization: token },
        });

        console.log('API Response:', res.data.data.fullName);
        setButtonName(res.data.data.fullName); // Corrected to setButtonName

        if (res.data?.success === true && Array.isArray(res.data.message)) {
          setEventData(res.data.message);
        } else {
          throw new Error('Invalid data format or unsuccessful response.');
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load events. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchEventData();
  }, [token]);

  return (
    <div>
      <div className="wholediv">
        <div className="container">
          <nav className="navbar navbar-expand-lg">
            <div className="container-fluid">
              <a className="navbar-brand" href="/">HARMONI</a>
              <button
                className="navbar-toggler navcolor"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                  <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="/">Home</a>
                  </li>
                  <li className="nav-item">
                    <a onClick={() => navigate('/about')} href='/about' className="nav-link">ABOUT</a>
                  </li>
                  <li className="nav-item">
                    <a onClick={() => navigate('/event')}  href='/event' className="nav-link">EVENTS</a>
                  </li>
                  <li className="nav-item">
                    <a onClick={() => navigate('/gallery')} href='/gallery' className="nav-link">GALLERY</a>
                  </li>
                  <li className="nav-item">
                    <a onClick={() => navigate('/contect')} className="nav-link" href="/contect">CONTACT </a>
                    {/* <a onClick={()=>navigate('/contect')} className='nav-link' href="/Formsignup">Dont have an account ? sign up</a> */}

                  </li>
                </ul>

                <form className="d-flex">
                  {token ? (
                    <div className="dropdown">
                      <button
                        className="btn btn-primary dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        {buttonName} {/* Display the button name */}
                      </button>
                      <ul className="dropdown-menu">
                        <li>
                        {/* <a onClick={() => navigate('/about')} className="nav-link">ABOUT</a> */}

                          <a onClick={() => navigate('/profileuser')} href='/profileuser' className="dropdown-item" >PROFILE</a>
                        </li>
                        <li>
                        <a className="dropdown-item"onClick={() => navigate('/changedetail')} href='/changedetail'> CHANGE PASSWORD</a>
                        </li>
                        <li>
                        <a className="dropdown-item"onClick={() => navigate('/Bookedvent')} href='/Bookedvent'> MY BOOKING</a>
                        </li>
                        <li>
                        <a className="dropdown-item" onClick={() => {
                             Cookies.remove('tokenloginuser'); // Remove the token on logout
                            //  navigate('/signin'); 
                             // Navigate to signin page
                             navigate('/');
                           }} href='/'>
                             LOGOUT
                          </a>
                        </li>
                      </ul>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigate('/signin')}
                      className="btn btn-primary"
                    >
                      Sign In
                    </button>
                  )}
                </form>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Navbar;


//10-9-24

// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Navbar.css';
// import { useLocation } from 'react-router-dom';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// function Navbar() {
//   const [eventData, setEventData] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [buttonName, setButtonName] = useState('Sign In'); // Default is 'Sign In'
//   const [isLoggedIn, setIsLoggedIn] = useState(false); // Added state for login status

//   const navigate = useNavigate();
//   const location = useLocation();
//   const customtoken = location.state?.customtoken; // Token passed via location state

//   const token = Cookies.get('tokenloginuser'); // Token from cookies

//   useEffect(() => {
//     // If token exists, user is logged in
//       const fetchUserData = async () => {
//         try {
//           const res = await axios.get('http://localhost:3046/api/v1/users/getcurrentUser', {
//             headers: { Authorization: `Bearer ${token}` }, // Bearer token
//           });
//           console.log('toooooooo',token)

//           console.log('API Response:', res.data);
//           setButtonName(res.data.data.fullName); // Set the username as button name
//           setIsLoggedIn(true); // User is logged in

//           if (res.data?.success === true && Array.isArray(res.data.message)) {
//             setEventData(res.data.message);
//           } else {
//             throw new Error('Invalid data format or unsuccessful response.');
//           }
//         } catch (err) {
//           console.error(err);
//           setError('Failed to load user data. Please try again later.');
//         } finally {
//           setLoading(false);
//         }
//       };

//       fetchUserData();
//       // No token, user is not logged in
    
//   }, [token]);

//   return (
//     <div>
//       <div className="wholediv">
//         <div className="container">
//           <nav className="navbar navbar-expand-lg">
//             <div className="container-fluid">
//               <a className="navbar-brand" href="/">HARMONI</a>
//               <button
//                 className="navbar-toggler navcolor"
//                 type="button"
//                 data-bs-toggle="collapse"
//                 data-bs-target="#navbarSupportedContent"
//                 aria-controls="navbarSupportedContent"
//                 aria-expanded="false"
//                 aria-label="Toggle navigation"
//               >
//                 <span className="navbar-toggler-icon"></span>
//               </button>
//               <div className="collapse navbar-collapse" id="navbarSupportedContent">
//                 <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//                   <li className="nav-item">
//                     <a className="nav-link active" aria-current="page" href="/">Home</a>
//                   </li>
//                   <li className="nav-item">
//                     <a onClick={() => navigate('/about')} className="nav-link">ABOUT</a>
//                   </li>
//                   <li className="nav-item">
//                     <a onClick={() => navigate('/event')} className="nav-link">EVENTS</a>
//                   </li>
//                   <li className="nav-item">
//                     <a onClick={() => navigate('/gallery')} className="nav-link">GALLERY</a>
//                   </li>
//                   <li className="nav-item">
//                     <a onClick={() => navigate('/contact')} className="nav-link">CONTACT {customtoken}</a>
//                   </li>
//                 </ul>

//                 <form className="d-flex">
//                   {isLoggedIn ? (
//                     // If user is logged in, show the username button with dropdown
//                     <div className="dropdown">
//                       <button
//                         className="btn btn-primary dropdown-toggle"
//                         type="button"
//                         data-bs-toggle="dropdown"
//                         aria-expanded="false"
//                       >
//                         {buttonName} {/* Display the username */}
//                       </button>
//                       <ul className="dropdown-menu">
//                         <li>
//                           <a onClick={() => navigate('/Profileuser')} className="dropdown-item">PROFILE</a>
//                         </li>
//                         <li>
//                           <a className="dropdown-item" href="/">CHANGE DETAILS</a>
//                         </li>
//                         <li>
//                           <a className="dropdown-item" onClick={() => {
//                             Cookies.remove('tokenloginuser'); // Remove the token on logout
//                             navigate('/signin'); // Navigate to signin page
//                           }}>
//                             LOGOUT
//                           </a>
//                         </li>
//                       </ul>
//                     </div>
//                   ) : (
//                     // If user is not logged in, show the "Sign In" button
//                     <button
//                       type="button"
//                       onClick={() => navigate('/signin')}
//                       className="btn btn-primary"
//                     >
//                       Sign In
//                     </button>
//                   )}
//                 </form>
//               </div>
//             </div>
//           </nav>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Navbar;
