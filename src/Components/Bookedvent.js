// import React, { useEffect, useState } from 'react';
// import './Bookedvent.css'
// import axios from 'axios';
// import Cookies from 'js-cookie';

// function Bookedvent() {
//     const [eventData, setEventData] = useState([]);
//     const [error, setError] = useState(null);
//     const [loading, setLoading] = useState(true);


//     const token = Cookies.get('tokenloginuser');

//     useEffect(() => {
//         const fetchEventData = async () => {
//             try {
//                 const res = await axios.get('http://localhost:3046/api/v1/users/getbooking', {
//                     headers: { Authorization: token },
//                 });

//                 if (res.data?.success === true) {
//                     alert('aj')
//                     console.log(res.data)
//                     setEventData(res.data.message);
//                 } else {
//                     //   throw new Error("Invalid data format or unsuccessful response.");
//                     console.log(res.data.message);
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
//         <div>
//             <div class="container mt-1">
//                 <div class="row">
//                     {eventData.length > 0 ? (
//                         eventData.map((e, i) => (
//                             <div class="col-md-6"  key={i}>
//                         <div class="card">
//                             <img src={e.image} alt="Event Image" />
//                             <div class="card-title">
//                                 paty...
//                             </div>
//                             <div class="card-date">
//                                 08/02/2024
//                             </div>
//                             <div class="card-price">
//                                 Tickets from $52
//                             </div>
//                             <div class="event-details">
//                                 <div class="event-time">
//                                     <i class="far fa-clock icon"></i> Start 20:00pm - 22:00pm
//                                 </div>
//                                 <div class="event-location">
//                                     <i class="fas fa-map-marker-alt icon"></i> fdugjdfgjufirfg
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                         ))
//                     ) : (
//                         <tr>
//                             <td colSpan="4">No events available</td>
//                         </tr>
//                     )}



//                 </div>
//             </div>


//         </div>
//     )
// }

// export default Bookedvent

import React, { useEffect, useState } from 'react';
import './Bookedvent.css';
import axios from 'axios';
import Cookies from 'js-cookie';

function Bookedvent() {
    const [eventData, setEventData] = useState([]); // Initial state as an empty array
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const token = Cookies.get('tokenloginuser');

    useEffect(() => {
        const fetchEventData = async () => {
            try {
                const res = await axios.get('http://localhost:3046/api/v1/users/getbooking', {
                    headers: { Authorization: token },
                });

                console.log('API Response:', res.data); // Log the API response

                if (res.data?.success === true) {
                    console.log('aj', res.data.message)
                    if (Array.isArray(res.data.data)) {
                        setEventData(res.data.data); // Set eventData to the array
                    } else {
                        console.log('Expected an array but got:', res.data.message);
                        setEventData([]); // Fallback to an empty array
                    }
                } else {
                    console.log(res.data.message);
                    setEventData([]); // Set to an empty array if not successful
                }
            } catch (err) {
                setError("Failed to load events. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchEventData();
    }, [token]);

    return (
        <div>
            <div className="container mt-1">
                <div className="row">

                    {eventData.length > 0 ? (
                        eventData.map((e, i) => (
                            <div className="col-md-6" key={i}>

                                <div class="card event-card2210">
                                    <img src={e.event_id.image} alt="EventImage" class="card-img-top card-img"/>
                                        <div class="card-body">
                                            <h5 class="card-title">{e.event_id.title}</h5>
                                            <div class="details">
                                                <div>
                                                    <i class="bi bi-calendar-event"></i>
                                                    EVENT DATE:{e.event_id.s_date}
                                                </div>
                                                <div>
                                                    <i class="bi bi-ticket"></i>
                                                   $ {e.event_id.price} 
                                                </div>
                                            </div>
                                            <div class="details">
                                                <div class="time">
                                                    <i class="bi bi-clock"></i>
                                                    Start Time: {e.event_id.s_time}
                                                </div>
                                                <div class="location">
                                                    <i class="bi bi-geo-alt"></i>
                                                    {e.event_id.description}
                                                </div>
                                            </div>
                                        </div>
                                </div>

                                {/* <h1>{e.location}</h1> */}
                            </div>
                        ))
                    ) : (
                        <div>No events available</div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Bookedvent;


