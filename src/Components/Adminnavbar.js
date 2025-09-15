// import React, { useEffect, useState } from 'react';
// import './Admin.css'
// import './Userlist.css'
// import './adminavbar.css'

// import { useNavigate } from 'react-router-dom'
// import axios from 'axios';
// import Cookies from 'js-cookie';



// export default function Adminnavbar() {
//     const navigate = useNavigate('')
//     const [eventData, setEventData] = useState([]);
//     const [error, setError] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const token = Cookies.get('tokenlogin');

//     useEffect(() => {
//         const fetchEventData = async () => {
//             try {
//                 const res = await axios.get('http://localhost:3046/api/v1/admin/getcurrentAdmin', {
//                     headers: { Authorization: token },
//                 });

//                 if (res.data?.success  )  {
//                     alert('success');
//                     console.log('admin navbar responce', res.data.message);
//                     setEventData(res.data.message);
//                 } else {
//                     throw new Error("Invalid data format or unsuccessful response.");
//                 }
//             } catch (err) {
//                 setError("Failed to load events. Please try again later.");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchEventData();
//     }, [token]);



//     return (
//         <div className='adminavbar'>
//             <div class="d-flex bd-highlight admin-main">
//                 <div class="p-2 flex-grow-1 bd-highlight"><h2>Admin</h2></div>
//                 <div class="p-2 bd-highlight">
//                     <a onClick={() => navigate('/Adminprofile')} class="nav-link active adminnavbarr" href="/Adminprofile">

//                         <div className='setimgdisplay'>
//                             <div>

//                                 <img className='newimg' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />
//                             </div>  
//                             {eventData.length > 0 ? (
//                                 eventData.map((e, i) => (
//                                     <div key={i}>

//                                     <p className='admintext'>{e.fullName}</p>
//                                     <p className='admintext'>{e.email}</p>
//                                 </div>
//                                 ))
//                             ) : (
//                                 <tr>
//                                     <td colSpan="4">No admin available</td>
//                                 </tr>
//                             )}
                            

//                         </div>
//                         <div>
//                         </div>
//                     </a>
//                 </div>
//             </div>
//         </div>
//     )
// }


import React, { useEffect, useState } from 'react';
import './Admin.css';
import './Userlist.css';
import './adminavbar.css';

import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';

export default function Adminnavbar() {
    const navigate = useNavigate();
    const [eventData, setEventData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const token = Cookies.get('tokenlogin');

    useEffect(() => {
        if (!token) {
            setError("Token not found");
            setLoading(false);
            return;
        }

        const fetchEventData = async () => {
            try {
                const res = await axios.get('http://localhost:3046/api/v1/admin/getcurrentAdmin', {
                    headers: { Authorization: token },
                });

                if (res.data?.success) {
                    const eventMessage = res.data.data;
                    // alert('success')
                    // Ensure eventMessage is an array, even if it's a single object
                    setEventData(Array.isArray(eventMessage) ? eventMessage : [eventMessage]);
                } else {
                    throw new Error("Invalid data format or unsuccessful response.");
                }
            } catch (err) {
                setError("Failed to load admin data. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchEventData();
    }, [token]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className='adminavbar'>
            <div className="d-flex bd-highlight admin-main">
                <div className="p-2 flex-grow-1 bd-highlight"><h2>Admin</h2></div>
                <div className="p-2 bd-highlight">
                    <a onClick={() => navigate('/Adminprofile')} className="nav-link active adminnavbarr" href="/Adminprofile">
                        <div className='setimgdisplay'>
                            <div>
                                <img className='newimg' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />
                            </div>
                            {eventData.length > 0 ? (
                                eventData.map((e, i) => (
                                    <div key={i}>
                                        <p className='admintext'>{e.fullName}</p>
                                        <p className='admintext'>{e.email}</p>
                                    </div>
                                ))
                            ) : (
                                <p>No admin available</p>
                            )}
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
}
