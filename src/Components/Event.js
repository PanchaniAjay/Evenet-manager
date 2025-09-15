// import React, { useEffect, useState } from 'react'
// import './Event.css'
// import './About.css'
// import { useNavigate } from 'react-router-dom'
// import Footer from './Footer'
// import axios from 'axios';
// import Cookies from 'js-cookie';







// export default function Event() {
//   const navigate = useNavigate();

//   const [deta, setdata] = useState('');



//   const token = Cookies.get('tokenlogin');
//   // console.log(token);

//   useEffect(() => {
//     const fetchEventData = async () => {
//       // const alldata = {
//       //   _id,
//       //   title,
//       //   s_date,
//       //   e_date,
//       //   s_time,
//       //   e_time,
//       //   location,
//       //   description,
//       //   price,
//       //   category_id,
//       //   image,
//       //   event_status,
//       //   createdAt,
//       //   updatedAt
//       // };

//       // const queryString = new URLSearchParams(alldata).toString();

//       try {
//         const res = await axios.get(`http://localhost:3046/api/v1/admin/showallevents?`, {
//           headers: { Authorization: token },
//         });

//         console.log(res);
//         if (res.data?.success === true) {
//           setdata(res.data.message);
//           alert("Event posted successfully");

//           console.log(res);
//         } else {
//           alert("Wrong credentials");
//           // console.log(alldata);
//         }
//       } catch (err) {
//         // console.log(err);
//       }
//     };

//     fetchEventData();
//   }, [token]);


//   return (
//     <>
//       <div className='mainevent'>
//         <div className='abouttopevent'>

//           <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />

//         </div>
//         <div className='aboutbg'>
//           <div className='row'>
//           {setdata.map ? ((e, i) => (
//               <div className='col-sm-4 cardcp'>

//                 <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//                   <div class="card">
//                     <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-3.jpg" alt="Avatar" style={{ width: "100%" }} />
//                     <div class="container">
//                       <h4><b>part1</b></h4>
//                     </div>
//                   </div>
//                 </a>

//               </div>
//             ))};
//             // <div className='col-sm-4 cardcp'>

//             //   <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//             //     <div class="card">
//             //       <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-3.jpg" alt="Avatar" style={{ width: "100%" }} />
//             //       <div class="container">
//             //         <h4><b>part1</b></h4>
//             //       </div>
//             //     </div>
//             //   </a>

//             // </div>
//             // <div className='col-sm-4 cardcp'>
//             //   <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//             //     <div class="card">
//             //       <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-1.jpg" alt="Avatar" style={{ width: "100%" }} />
//             //       <div class="container">
//             //         <h4><b>part 2</b></h4>
//             //       </div>
//             //     </div>
//             //   </a>
//             // </div>
//             // <div className='col-sm-4 cardcp'>
//             //   <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//             //     <div class="card">
//             //       <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/2.event-grid.jpg" alt="Avatar" style={{ width: "100%" }} />
//             //       <div class="container">
//             //         <h4><b>part 3</b></h4>
//             //       </div>
//             //     </div>
//             //   </a>
//             // </div>
//             // <div className='col-sm-4 cardcp'>
//             //   <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//             //     <div class="card">
//             //       <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/1.event-grid.jpg" alt="Avatar" style={{ width: "100%" }} />
//             //       <div class="container">
//             //         <h4><b>part 4</b></h4>
//             //       </div>
//             //     </div>
//             //   </a>

//             // </div>
//             // <div className='col-sm-4 cardcp'>
//             //   <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//             //     <div class="card">
//             //       <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-5.jpg" alt="Avatar" style={{ width: "100%" }} />
//             //       <div class="container">
//             //         <h4><b>part 5</b></h4>
//             //       </div>
//             //     </div>
//             //   </a>

//             // </div>
//             // <div className='col-sm-4 cardcp'>
//             //   <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//             //     <div class="card">
//             //       <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-4.jpg" alt="Avatar" style={{ width: "100%" }} />
//             //       <div class="container">
//             //         <h4><b>part 6</b></h4>
//             //       </div>
//             //     </div>
//             //   </a>

//             // </div>
//           </div>
//           <Footer />
//         </div>


//       </div>



//     </>
//   )
// }



// import React, { useEffect, useState } from 'react';
// import './Event.css';
// import './About.css';
// import { useNavigate } from 'react-router-dom';
// import Footer from './Footer';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function Event() {
//   const navigate = useNavigate();

//   const [_id, set_id] = useState('');
//   const [title, setTitle] = useState('');
//   const [s_date, setS_date] = useState('');
//   const [e_date, setE_date] = useState('');
//   const [s_time, setS_time] = useState('');
//   const [e_time, setE_time] = useState('');
//   const [location, setLocation] = useState('');
//   const [description, setDescription] = useState('');
//   const [price, setPrice] = useState('');
//   const [category_id, setCategory_id] = useState('');
//   const [image, setImage] = useState('');
//   const [event_status, setEvent_status] = useState('');
//   const [createdAt, setCreatedAt] = useState('');
//   const [updatedAt, setUpdatedAt] = useState('');

//   const token = Cookies.get('tokenlogin');
//   // console.log(token);

//   useEffect(() => {
//     const fetchEventData = async () => {
//       const alldata = {
//         _id,
//         title,
//         s_date,
//         e_date,
//         s_time,
//         e_time,
//         location,
//         description,
//         price,
//         category_id,
//         image,
//         event_status,
//         createdAt,
//         updatedAt
//       };

//       const queryString = new URLSearchParams(alldata).toString();

//       try {
//         const res = await axios.get(`http://localhost:3046/api/v1/admin/showallevents?${queryString}`, {
//           headers: { Authorization: token },
//         });

//         console.log(res);
//         if (res.data?.success === true) {
//           alert("Event posted successfully");
//           console.log(res.data.Array);
//         } else {
//           alert("Wrong credentials");
//           // console.log(alldata);
//         }
//       } catch (err) {
//         // console.log(err);
//       }
//     };

//     fetchEventData();
//   }, [_id, title, s_date, e_date, s_time, e_time, location, description, price, category_id, image, event_status, createdAt, updatedAt, token]);

//   return (
//     <>
//       <div className='mainevent'>
//         <div className='abouttopevent'>
//           <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />
//         </div>
//         <div className='aboutbg'>
//           <div className='row'>
//             {Array.from({ length: 6 }).map((_, index) => (
//               <div key={index} className='col-sm-4 cardcp'>
//                 <a onClick={() => navigate('/eventpart1')}>
//                   <div className="card">
//                     <img src={`https://jthemes.net/themes/html/harmony-event/assets/images/event/event-${index + 1}.jpg`} alt="Avatar" style={{ width: "100%" }} />
//                     <div className="container">
//                       <h4><b>part {index + 1}</b></h4>
//                     </div>
//                   </div>
//                 </a>
//               </div>
//             ))}
//           </div>
//           <Footer />
//         </div>
//       </div>
//     </>
//   );
// }


// import React, { useEffect, useState } from 'react'
// import './Event.css'
// import './About.css'
// import { useNavigate } from 'react-router-dom'
// import Footer from './Footer'
// import axios from 'axios';
// import Cookies from 'js-cookie';







// export default function Event() {
//   const navigate = useNavigate();

//   const [_id, set_id] = useState('');
//   // const [title, setTitle] = useState('');
//   // const [s_date, setS_date] = useState('');
//   // const [e_date, setE_date] = useState('');
//   // const [s_time, setS_time] = useState('');
//   // const [e_time, setE_time] = useState('');
//   // const [location, setLocation] = useState('');
//   // const [description, setDescription] = useState('');
//   // const [price, setPrice] = useState('');
//   // const [category_id, setCategory_id] = useState('');
//   // const [image, setImage] = useState('');
//   // const [event_status, setEvent_status] = useState('');
//   // const [createdAt, setCreatedAt] = useState('');
//   // const [updatedAt, setUpdatedAt] = useState('');
//   // const [events, setEvents] = useState([]);


//   constructor(props) {
//     super(props);
//     this.state = {
//         items: [],
//         DataisLoaded: false,
//     };
// }


//   const token = Cookies.get('tokenlogin');
//   // console.log(token);

//   useEffect(() => {
//     const fetchEventData = async () => {
//       // const alldata = {
//       //   _id,
//       //   title,
//       //   s_date,
//       //   e_date,
//       //   s_time,
//       //   e_time,
//       //   location,
//       //   description,
//       //   price,
//       //   category_id,
//       //   image,
//       //   event_status,
//       //   createdAt,
//       //   updatedAt
//       // };

//       // const queryString = new URLSearchParams(alldata).toString();

//       try {
//         const res = await axios.get(`http://localhost:3046/api/v1/admin/showallevents`, {
//           headers: { Authorization: token },
//         });

//         // console.log(res);
//         if (res.data?.success === true) {

//           this.setState({
//             items: res.data,
//             DataisLoaded: true,
//         });
//           // setEvents(res.data.events);
//           const maindata=await res.json;
//           console.log(maindata)
//           alert("Event posted successfully");

//           console.log(res);
//         } else {
//           alert("Wrong credentials");
//           // console.log(alldata);
//         }
//       } catch (err) {
//         console.log(err);
//       }
//     };



//     fetchEventData();
//   }, [token]);


//   return (
//     <>
//       <div className='mainevent'>
//         <div className='abouttopevent'>

//           <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />

//         </div>
//         <div className='aboutbg'>
//           <div className='row'>
//             <div className='col-sm-4 cardcp'>

//               <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//                 <div className="card">
//                   <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-3.jpg" alt="Avatar" style={{ width: "100%" }} />
//                   <div className="container">
//                     <h4><b>part1</b></h4>
//                   </div>
//                 </div>
//               </a>

//             </div>
//             <div className='col-sm-4 cardcp'>
//               <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//                 <div className="card">
//                   <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-1.jpg" alt="Avatar" style={{ width: "100%" }} />
//                   <div className="container">
//                     <h4><b>part 2</b></h4>
//                   </div>
//                 </div>
//               </a>
//             </div>
//             <div className='col-sm-4 cardcp'>
//               <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//                 <div className="card">
//                   <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/2.event-grid.jpg" alt="Avatar" style={{ width: "100%" }} />
//                   <div className="container">
//                     <h4><b>part 3</b></h4>
//                   </div>
//                 </div>
//               </a>
//             </div>
//             <div className='col-sm-4 cardcp'>
//               <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//                 <div className="card">
//                   <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/1.event-grid.jpg" alt="Avatar" style={{ width: "100%" }} />
//                   <div className="container">
//                     <h4><b>part 4</b></h4>
//                   </div>
//                 </div>
//               </a>

//             </div>
//             <div className='col-sm-4 cardcp'>
//               <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//                 <div className="card">
//                   <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-5.jpg" alt="Avatar" style={{ width: "100%" }} />
//                   <div className="container">
//                     <h4><b>part 5</b></h4>
//                   </div>
//                 </div>
//               </a>

//             </div>
//             <div className='col-sm-4 cardcp'>
//               <a onClick={() => navigate('/eventpart1')} href="/eventpart1">

//                 <div className="card">
//                   <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-4.jpg" alt="Avatar" style={{ width: "100%" }} />
//                   <div className="container">
//                     <h4><b>part 6</b></h4>
//                   </div>
//                 </div>
//               </a>

//             </div>
//           </div>
//           <Footer />
//         </div>


//       </div>



//     </>
//   )
// }

// import React, { useEffect, useState } from 'react'
// import './Event.css'
// import './About.css'
// import { useNavigate } from 'react-router-dom'
// import Footer from './Footer'
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function Event() {
//   const navigate = useNavigate();
//   const [items, setItems] = useState([]); // Ensure items is initialized as an array
//   const [DataisLoaded, setDataIsLoaded] = useState(false);

//   const token = Cookies.get('tokenlogin');

//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get(`http://localhost:3046/api/v1/admin/showallevents`, {
//           headers: { Authorization: token },
//         });

//         if (res.data?.success === true) {
//           setItems(res.data.events); // Assuming 'events' is the array in your response
//           // setDataIsLoaded(true);
//           console.log('==================')
//           console.log(res.data)

//           console.log('==================')

//           // alert("Event data fetched successfully");
//           // console.log(res.data)
//         } else {
//           alert("Failed to fetch event data");
//         }
//       } catch (err) {
//         console.log(err);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   return (
//     <>
//       <div className='mainevent'>
//         <div className='abouttopevent'>
//           <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='Event' />
//         </div>
//         <div className='aboutbg'>
//           {/* <div className='row'>
//             {items.map((item, index) => (
//               <div key={index} className='col-sm-4 cardcp'>
//                 <a onClick={() => navigate('/eventpart1')} href="/eventpart1">
//                   <div className="card">
//                     <img src={item.imageUrl} alt="Avatar" style={{ width: "100%" }} />
//                     <div className="container">
//                       <h4><b>{item.title}</b></h4>
//                     </div>
//                   </div>
//                 </a>
//               </div>
//             ))}
//           </div> */}
//           {/* <div className='row'>
//   {items.map((item, index) => (
//     <div key={index} className='col-sm-4 cardcp'>
//       <a onClick={() => navigate('/eventpart1')} href="/eventpart1">
//         <div className="card">
//           <img src={item.imageUrl || 'default-image.jpg'} alt="Event" style={{ width: "100%" }} />
//           <div className="container">
//             <h4><b>{item.title}</b></h4>
//             <p>{item.s_date} - {item.e_date}</p>
//             <p>{item.s_time}</p>
//           </div>
//         </div>
//       </a>
//     </div>
//   ))}
// </div> */}

//           <Footer />
//         </div>
//       </div>
//     </>
//   )
// }


// import React, { useEffect, useState } from 'react';
// import './Event.css';
// import './About.css';
// // import { useNavigate } from 'react-router-dom';
// // import Footer from './Footer';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function Event() {
//   // const navigate = useNavigate();
//   const [deta, setdata] = useState([]); // Set the initial state to an empty array

//   const token = Cookies.get('tokenlogin');

//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
//           headers: { Authorization: token },
//         });

//         if (res.data?.success === true) {


//           setdata(res.data.message); // Ensure res.data.message is an array
//           alert("Event posted successfully");
//         } else {
//           alert("Wrong credentials");
//         }

//       } catch (err) {
//         console.error(err);
//       }

//     };

//     fetchEventData();
//   }, [token]);

//   return (
//     <>
//       <div className='mainevent'>
//         <div className='row'>
//           {deta?.map((e, i) => (
//             <div key={i} className='col-sm-4 cardcp'>
//               <div className='card'>
//                 {/* <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-3.jpg" alt="Avatar" style={{ width: "100%" }} /> */}
//                 <div className='container'>
//                   <h4><b>{e.title}</b></h4>
//                   console/log(e.title)
//                   <p>{e.description}</p>
//                   console/log(e.description)
//                   {/* <button onClick={() => navigate('/eventpart1')}>Go to Event</button> */}
//                 </div>
//               </div>
//             </div>
//           ))}

//         </div>
//       </div>
//     </>
//   );
// }




// {deta.map((e, i) => (
//   <div key={i} className='col-sm-4 cardcp'>
//     <div className='card'>
//       <img src="https://jthemes.net/themes/html/harmony-event/assets/images/event/event-3.jpg" alt="Avatar" style={{ width: "100%" }} />
//       <div className='container'>
//         {/* <h4><b>{e.title}</b></h4>
//           <p>{e.description}</p> */}
//         <button onClick={() => navigate('/eventpart1')}>Go to Event</button>
//       </div>
//     </div>
//   </div>
// ))}



//for sowing in main



// import React, { useEffect, useState } from 'react';
// import './Event.css';
// import './About.css';
// import { useNavigate } from 'react-router-dom';
// import Footer from './Footer';
// import axios from 'axios';
// import Cookies from 'js-cookie';


// export default function Event() {
//   const navigate = useNavigate();
//   const [deta, setdata] = useState([]); // Ensure the initial state is an empty array

//   const token = Cookies.get('tokenlogin');

//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/showcategory', {
//           headers: { Authorization: token },
//         });

//         console.log('API Response:', res.data.message); // Inspect the response

//         if (res.data?.success === true ) {
//           setdata(res.data.message); // Ensure only an array is set in state
//           // alert("Event successfully");
//         } else if (!res.data?.success) {
//           alert("Wrong credentials. Please check your login details.");
//         } else if (!Array.isArray(res.data.message)) {
//           console.error("Invalid data format:", res.data.message);
//           alert("Invalid data format received from the server. Please contact support.");
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   return (
//     <>
//       <div className='mainevent'>
//         <div className='abouttopevent'>
//           <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='Event' />
//         </div>
//         <div className='aboutbg'>
//           <div className='row'>
//             {Array.isArray(deta) && deta.length > 0 ? (
//               deta.map((e, i) => (
//                 <div key={i} className='col-sm-4 cardcp'>
//                   <div className='card'>
//                     <img src={e.URL} alt="Avatar" style={{ width: "100%" }} />
//                     <div className='container'>
//                       <h4><b>{e.category_name}</b></h4>
//                       {/* <p>{e.description}</p> */}
//                       <button onClick={() => navigate('/eventpart1', { state: { id: e._id } })}>
//                       Go to Event
//                     </button>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p>No events available</p> // Handle cases where there are no events or an error occurred
//             )}
//           </div>
//           <Footer />
//         </div>
//       </div>
//     </>
//   );
// }


// // click button and send that Id
// // and cchild page i commpare catagary with parent data "id"

import React, { useEffect, useState } from 'react';
import './Event.css';
import './About.css';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import axios from 'axios';
import Cookies from 'js-cookie';

export default function Event() {
  const navigate = useNavigate();
  const [eventData, setEventData] = useState([]);
  const [error, setError] = useState(null); 
  const [loading, setLoading] = useState(true);

  const token = Cookies.get('tokenlogin');

  

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const res = await axios.get('http://localhost:3046/api/v1/admin/showcategory', {
          headers: { Authorization: token },
        });

        console.log('API Response:', res.data.message);

        if (res.data?.success === true && Array.isArray(res.data.message)) {
          setEventData(res.data.message);
        } else {
          throw new Error("Invalid data format or unsuccessful response.");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEventData();
  }, [token]);

  if (loading) {
    return <p>Loading events...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className='mainevent'>
      <div className='abouttopevent'>
        <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='Event' />
        
      </div>
      <div className='aboutbg'>
        <div className='row'>
          {eventData.length > 0 ? (
            eventData.map((e, i) => (
              <div key={i} className='col-sm-4 cardcp'>
                <div className='card'>
                  <img src={e.URL} alt="Avatar" style={{ width: "100%" }} />
                  <div className='container'>
                    <h4><b>{e.category_name}</b></h4>
                    {/* <p>{e.description}</p> */}
                    <button onClick={() => navigate('/eventpart1', { state: { id: e._id } })}>
                      Go to Event
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No events available</p>
          )}
        </div>
        <Footer />
      </div>
    </div>
  );
}
