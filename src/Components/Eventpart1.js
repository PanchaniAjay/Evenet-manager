// import React, { useEffect, useState } from 'react';
// import './Event.css'
// import './Part1event.css'

// import './About.css'
// import { useNavigate } from 'react-router-dom'
// import axios from 'axios';
// import Cookies from 'js-cookie';



// export default function Eventpart1() {
//     const navigate = useNavigate('')
//     const token = Cookies.get('tokenlogin');
//     const [deta, setdata] = useState([]); // Ensure the initial state is an empty array



//     useEffect(() => {
//         const fetchEventData = async () => {
//             try {
//                 const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
//                     headers: { Authorization: token },
//                 });

//                 console.log('API Response:', res.data.message); // Inspect the response

//                 if (res.data?.success === true) {

//                     setdata(res.data.message); // Ensure only an array is set in state
//                     alert("deta get successfully");
//                     res.data.data.forEach(event => {
//                         console.log(event.title);
//                     });
//                 } else if (!res.data?.success) {
//                     alert("Wrong credentials. Please check your login details.");
//                 } else if (!Array.isArray(res.data.message)) {
//                     console.error("Invalid data format:", res.data.message);
//                     alert("Invalid data format received from the server. Please contact support.");
//                 }
//             } catch (err) {
//                 console.error(err);
//             }
//         };

//         fetchEventData();
//     }, [token]);


//     return (
//         <>
//             <div>
//                 <div className='eventpart1   '>
//                     <div className='abouttop1'>

//                         <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />
//                     </div>
//                     <div class="card cardwid">
//                         <a onClick={() => navigate('/Enerpart1event')} href="/Enerpart1event">

//                             <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/2.event-grid.jpg" alt="Avatar" style={{ width: "100%" }} />
//                             <div class="container">
//                                 <h4><b>Eent manager</b></h4>
//                                 <p>Architect & Engineer</p>
//                                 <p>surat</p>

//                                 <p>MANAGMENT</p>
//                                 <p>$ 200 onwards</p>



//                             </div>
//                         </a>

//                     </div>
//                     <div className='textforabout container'>
//                         <p>
//                             Do You Want To Step In To The Future Of Your Upcoming Event
//                         </p>
//                     </div>
//                     <div className='container aboutbtn row'>
//                         <div className='container'></div>
//                         <button className='reqbtn'>Request Early Access</button>
//                     </div>
//                     <div className='container aboutfooter'>
//                         <div className='row'>
//                             <div className='col-sm-4'>
//                                 <h1>logo</h1>
//                                 <p>Est incididunt consectetur anim ullamco exercitation do voluptate cupidatat do eu sint enim non.</p>

//                             </div>
//                             <div className='col-sm-4'>
//                                 <ul className='stylenone'>
//                                     <h4>Links</h4>
//                                     <li ><a className='stylenone' href='/'>Overons</a></li>
//                                     <li><a className='stylenone' href='/'>Social Media</a></li>
//                                     <li><a className='stylenone' href='/'>Counters</a></li>
//                                     <li><a className='stylenone' href='/'>Contact</a></li>

//                                 </ul>

//                             </div>
//                             <div className='col-sm-4'>
//                                 <ul className='stylenone'>

//                                     <h4>company</h4>
//                                     <li><a className='stylenone' href='/'>Terms&cpndition</a></li>
//                                     <li><a className='stylenone' href='/'>Privacy Policy</a></li>
//                                     <li><a className='stylenone' href='/'>Contect</a></li>

//                                 </ul>

//                             </div>
//                             <div className='col-sm-4'>
//                                 <h4>get on touch</h4>
//                                 <p>CreachtewoodK12 182 DK ALKnjkn</p>

//                                 <p>085-132567</p>

//                                 <p>info@payme.net</p>


//                             </div>

//                         </div>
//                     </div>
//                     <div className='container'>
//                         <div className='row'>
//                             <p className='lastabout'>@2021GPT.All right reserced</p>
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </>
//     )
// }


// import React, { useEffect, useState } from 'react';
// import './Event.css'
// import './Part1event.css'

// import './About.css'
// import { useNavigate } from 'react-router-dom'
// import axios from 'axios';
// import Cookies from 'js-cookie';
// import { useLocation } from 'react-router-dom';



// export default function Eventpart1() {
//     const [eventData, setEventData] = useState([]);

//     const location = useLocation();
//     const { id } = location.state || {};
//     const navigate = useNavigate('')
//     const token = Cookies.get('tokenlogin');
//     const [deta, setdata] = useState([]); // Ensure the initial state is an empty array



//     useEffect(() => {
//         const fetchEventData = async () => {
//             try {
//                 const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
//                     headers: { Authorization: token },
//                 });

//                 // console.log('API Response:', res.data.message); // Inspect the response

//                 if (res.data?.success === true) {

//                     // setdata(res.data.message); // Ensure only an array is set in state
//                     // alert("deta get successfully");
//                     res.data.data.forEach(event => {
//                         if (event.category_id === id) {
//                             // console.log('category id matches', event.category_id);
//                             setEventData(event);
//                         }

//                     });
//                 } else if (!res.data?.success) {
//                     alert("Wrong credentials. Please check your login details.");
//                 } else if (!Array.isArray(res.data.message)) {
//                     console.error("Invalid data format:", res.data.message);
//                     alert("Invalid data format received from the server. Please contact support.");
//                 }
//             } catch (err) {
//                 console.error(err);
//             }
//         };

//         fetchEventData();
//     }, [token]);


//     return (
//         <>
//             <div>
//                 <div className='eventpart1   '>
//                     <div className='abouttop1'>

//                         <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />
//                     </div>
//                     {eventData.length > 0 ? (
//                         eventData.map((e, i) => (
//                             <div key={i} className='card cardwid'>
//                                 <a onClick={() => navigate('/Enerpart1event')} href="/Enerpart1event">
//                                     <img src={e.image} alt="Avatar" style={{ width: "100%" }} />
//                                     <div class="container">
//                                         <h4><b>{e.title}</b></h4>
//                                         <p>Architect & Engineer</p>
//                                         <p>surat</p>

//                                         <p>MANAGMENT</p>
//                                         <p>$ 200 onwards</p>
//                                         <p>Event ID: {id}</p>
//                                     </div>
//                                 </a>
//                             </div>
//                         ))
//                     ) : (
//                         <p>No events available</p>
//                     )}

//                     <div className='textforabout container'>
//                         <p>
//                             Do You Want To Step In To The Future Of Your Upcoming Event
//                         </p>
//                     </div>
//                     <div className='container aboutbtn row'>
//                         <div className='container'></div>
//                         <button className='reqbtn'>Request Early Access</button>
//                     </div>
//                     <div className='container aboutfooter'>
//                         <div className='row'>
//                             <div className='col-sm-4'>
//                                 <h1>logo</h1>
//                                 <p>Est incididunt consectetur anim ullamco exercitation do voluptate cupidatat do eu sint enim non.</p>

//                             </div>
//                             <div className='col-sm-4'>
//                                 <ul className='stylenone'>
//                                     <h4>Links</h4>
//                                     <li ><a className='stylenone' href='/'>Overons</a></li>
//                                     <li><a className='stylenone' href='/'>Social Media</a></li>
//                                     <li><a className='stylenone' href='/'>Counters</a></li>
//                                     <li><a className='stylenone' href='/'>Contact</a></li>

//                                 </ul>

//                             </div>
//                             <div className='col-sm-4'>
//                                 <ul className='stylenone'>

//                                     <h4>company</h4>
//                                     <li><a className='stylenone' href='/'>Terms&cpndition</a></li>
//                                     <li><a className='stylenone' href='/'>Privacy Policy</a></li>
//                                     <li><a className='stylenone' href='/'>Contect</a></li>

//                                 </ul>

//                             </div>
//                             <div className='col-sm-4'>
//                                 <h4>get on touch</h4>
//                                 <p>CreachtewoodK12 182 DK ALKnjkn</p>

//                                 <p>085-132567</p>

//                                 <p>info@payme.net</p>


//                             </div>

//                         </div>
//                     </div>
//                     <div className='container'>
//                         <div className='row'>
//                             <p className='lastabout'>@2021GPT.All right reserced</p>
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </>
//     )
// }


// ======================================================================
import React, { useEffect, useState } from 'react';
import './Event.css';
import './Part1event.css';
import './About.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useLocation } from 'react-router-dom';

export default function Eventpart1() {
    const [eventData, setEventData] = useState([]);
    const location = useLocation();
    const { id } = location.state || {};
    const navigate = useNavigate();
    const token = Cookies.get('tokenlogin');

    useEffect(() => {
        const fetchEventData = async () => {
            try {
                const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
                    headers: { Authorization: token },
                });

                if (res.data?.success === true) {
                    const filteredEvents = res.data.data.filter(event => event.category_id === id);
                    setEventData(filteredEvents);
                } else if (!res.data?.success) {
                    alert("Wrong credentials. Please check your login details.");
                } else {
                    alert("Invalid data format received from the server. Please contact support.");
                }
            } catch (err) {
                console.error(err);
            }
        };

        fetchEventData();
    }, [id, token]);

    return (
        <div className='eventpart1'>
            <div className='abouttop1'>
                <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />
            </div>
            <div className='row'>
                
                {eventData.length > 0 ? (
                eventData.map((e, i) => (
                    <div key={i} className=' col-sm-4 card cardwid'>
                        <a onClick={() => navigate('/Enerpart1event',{state:{id:e._id}})} href="/Enerpart1event">
                            <img src={e.image} alt="Avatar" style={{ width: "100%" }} />
                            <div className="container">
                                <h4><b>{e.title}</b></h4>
                                <p>{e._id}</p>
                                <p>{e.location}</p>
                                <p>{e.description}</p>
                                <p>{e.price} onwards</p>
                                <p>Event ID: {id}</p>
                            </div>
                        </a>
                    </div>
                ))
            ) : (
                <p>No events available</p>
            )}
                
            </div>
           

            <div className='textforabout container'>
                <p>Do You Want To Step Into The Future Of Your Upcoming Event</p>
            </div>
            <div className='container aboutbtn row'>
                <button className='reqbtn'>Request Early Access</button>
            </div>
            <div className='container aboutfooter'>
                <div className='row'>
                    <div className='col-sm-4'>
                        <h1>logo</h1>
                        <p>Est incididunt consectetur anim ullamco exercitation do voluptate cupidatat do eu sint enim non.</p>
                    </div>
                    <div className='col-sm-4'>
                        <ul className='stylenone'>
                            <h4>Links</h4>
                            <li><a className='stylenone' href='/'>Overons</a></li>
                            <li><a className='stylenone' href='/'>Social Media</a></li>
                            <li><a className='stylenone' href='/'>Counters</a></li>
                            <li><a className='stylenone' href='/'>Contact</a></li>
                        </ul>
                    </div>
                    <div className='col-sm-4'>
                        <ul className='stylenone'>
                            <h4>Company</h4>
                            <li><a className='stylenone' href='/'>Terms & Conditions</a></li>
                            <li><a className='stylenone' href='/'>Privacy Policy</a></li>
                            <li><a className='stylenone' href='/'>Contact</a></li>
                        </ul>
                    </div>
                    <div className='col-sm-4'>
                        <h4>Get in Touch</h4>
                        <p>CreachtewoodK12 182 DK ALKnjkn</p>
                        <p>085-132567</p>
                        <p>info@payme.net</p>
                    </div>
                </div>
            </div>
            <div className='container'>
                <div className='row'>
                    <p className='lastabout'>@2021GPT.All rights reserved</p>
                </div>
            </div>
        </div>
    );
}
