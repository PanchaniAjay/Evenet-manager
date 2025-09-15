// import React, { useEffect, useState } from 'react';
// import Admin from './Admin'
// import './Admin.css'
// import './Userlist.css'
// import Adminnavbar from './Adminnavbar'
// import axios from 'axios';
// import Cookies from 'js-cookie';




// export default function Userlist() {
//     const [eventData, setEventData] = useState([]);
//     const token = Cookies.get('tokenlogin');

//     useEffect(() => {
//         const fetchEventData = async () => {
//           try {
//             const res = await axios.get('http://localhost:3046/api/v1/users/getcurrentUser', {
//               headers: { Authorization: token },
//             });

//             if (res.data?.success && Array.isArray(res.data.message)) {
//                 console.log('success')
//               setEventData(res.data.message);
//             } else {
//               throw new Error("Invalid data format or unsuccessful response.");
//             }
//           } catch (err) {
//             // setError("Failed to load events. Please try again later.");
//           } finally {
//             // setLoading(false);
//           }
//         };

//         fetchEventData();
//       }, [token]);


//     return (
//         <div className='userlisthight'>
//             <div className='sidebar1'>

//                 <Admin />
//             </div>
//             <div className='mainpart2'>

//                 <Adminnavbar />
//                 <div>
//                     <table class="table">
//                         <thead>
//                             <tr>
//                                 <th scope="col">NO</th>
//                                 <th scope="col">PROFILE</th>
//                                 <th scope="col">NAME</th>
//                                 <th scope="col">EMAIL</th>
//                                 <th scope="col">GENDER</th>
//                                 <th scope="col">PHONE NUMBER</th>
//                                 <th scope="col">ACTION</th>



//                             </tr>
//                         </thead>
//                         <tbody>
//                             <tr>
//                                 <th scope="row">1</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>
//                                 <td>@mdo</td>
//                                 <td>MALE</td>

//                                 <td>9685741234</td>

//                                 <td>
//                                     <button type="button" class="btn btn-success">UnBlock</button>

//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">2</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/1.event-grid.jpg' alt='12' />


//                                 </td>
//                                 <td>styd</td>
//                                 <td>@styd</td>
//                                 <td>MALE</td>

//                                 <td>9685741234</td>

//                                 <td>
//                                     <button type="button" class="btn btn-success">UnBlock</button>

//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">3</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/2.event-grid.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>
//                                 <td>@mdo</td>
//                                 <td>MALE</td>

//                                 <td>9685741234</td>

//                                 <td>
//                                     <button type="button" class="btn btn-success">UnBlock</button>

//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">4</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-1.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>
//                                 <td>@mdo</td>
//                                 <td>MALE</td>

//                                 <td>9685741234</td>

//                                 <td>
//                                     <button type="button" class="btn btn-success">UnBlock</button>

//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">5</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>
//                                 <td>@mdo</td>
//                                 <td>MALE</td>

//                                 <td>9685741234</td>

//                                 <td>
//                                     <button type="button" class="btn btn-success">UnBlock</button>

//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">5</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>
//                                 <td>@mdo</td>
//                                 <td>MALE</td>

//                                 <td>9685741234</td>

//                                 <td>
//                                     <button type="button" class="btn btn-success">UnBlock</button>

//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">
//                                     6
//                                 </th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>
//                                 <td>@mdo</td>
//                                 <td>MALE</td>

//                                 <td>9685741234</td>

//                                 <td>
//                                     <button type="button" class="btn btn-success">UnBlock</button>

//                                 </td>

//                             </tr>



//                         </tbody>
//                     </table>
//                 </div>
//             </div>


//         </div>
//     )
// }


//19-9-24

// import React, { useEffect, useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function Userlist() {
//   const [eventData, setEventData] = useState([]);
//   const token = Cookies.get('tokenlogin');

//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/getalluser', {
//           headers: { Authorization: token },
//         });
//         console.log(res.data.data)

//         if (res.data?.success === true) {
//           console.log('success');
//           console.log('aaaaa', res.data.data)
//           setEventData(res.data.data);
//         } else {
//           console.log('error')
//           throw new Error('Invalid data format or unsuccessful response.');
//         }
//       } catch (err) {
//         console.error('Failed to load user data', err);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   return (
//     <div className="userlisthight">
//       <div className="sidebar1">
//         <Admin />
//       </div>
//       <div className="mainpart2">
//         <Adminnavbar />
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">EMAIL</th>
//                 <th scope="col">GENDER</th>
//                 <th scope="col">PHONE NUMBER</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {eventData.length > 0 ? (
//                 eventData.map((e, index) => (
//                   <tr key={e._id}>
//                     <th scope="row">{index + 1}</th>
//                     <td>
//                       <img
//                         className="newimg-1"
//                         src={e.avatar}
//                         alt={e.fullName}
//                       />
//                     </td>
//                     <td>{e.fullName}</td>
//                     <td>{e.email}</td>
//                     <td>{e.gender}</td>
//                     <td>{e.mobile_no}</td>


//                     <td>
//                       if(e.block===false){
//                         <button type="button" className="btn btn-success"> block</button>

//                       }
//                       else{
//                         <button type="button" className="btn btn-success"> unblock</button>


//                       }

//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7">No users available</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }
//date 19/9/2024
//

// import React, { useEffect, useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function Userlist() {
//   const [eventData, setEventData] = useState([]);
//   const token = Cookies.get('tokenlogin');

//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/getalluser', {
//           headers: { Authorization: token },
//         });
//         console.log(res.data.data)

//         if (res.data?.success === true) {
//           console.log('success');
//           console.log('aaaaa', res.data.data)
//           setEventData(res.data.data);
//         } else {
//           console.log('error')
//           throw new Error('Invalid data format or unsuccessful response.');
//         }
//       } catch (err) {
//         console.error('Failed to load user data', err);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   return (
//     <div className="userlisthight">
//       <div className="sidebar1">
//         <Admin />
//       </div>
//       <div className="mainpart2">
//         <Adminnavbar />
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">EMAIL</th>
//                 <th scope="col">GENDER</th>
//                 <th scope="col">PHONE NUMBER</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {eventData.length > 0 ? (
//                 eventData.map((e, index) => (
//                   <tr key={e._id}>
//                     <th scope="row">{index + 1}</th>
//                     <td>
//                       <img
//                         className="newimg-1"
//                         src={e.avatar}
//                         alt={e.fullName}
//                       />
//                     </td>
//                     <td>{e.fullName}</td>
//                     <td>{e.email}</td>
//                     <td>{e.gender}</td>
//                     <td>{e.mobile_no}</td>
//                     <td>
//                       {e.block === false ? (
//                         <button type="button" className="btn btn-success">unBlock</button>
//                       ) : (
//                         <button type="button" className="btn btn-danger">Block</button>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7">No users available</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }


//dat=20-9-24

// import React, { useEffect, useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function Userlist() {
//   const [eventData, setEventData] = useState([]);

//   const token = Cookies.get('tokenlogin');
//   const tokenuser = Cookies.get('tokenloginuser');


//   // Fetch users data on component mount
//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/getalluser', {
//           headers: { Authorization: token },
//         });
//         if (res.data?.success === true) {
//           setEventData(res.data.data);
          

//         } else {
//           throw new Error('Invalid data format or unsuccessful response.');
//         }
//       } catch (err) {
//         console.error('Failed to load user data', err);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   // Block or Unblock user function
//   // const handleBlockUnblock = async (id, isBlocked) => {
//   //   const data = { _id: id };
//   //   try {
//   //     const res = await axios.post(
//   //       'http://localhost:3046/api/v1/admin/blockandunblockuser',
//   //       { data}, // Toggle block status
//   //       // {
//   //         //   headers: { Authorization: `Bearer ${token}` },
//   //         // }
//   //       );
//   //       if (res.data?.success === true) {
//   //       alert('yes')
//   //       console.log(data, 'User has been blocked/unblocked');        // Update local state to reflect the block/unblock status
//   //       setEventData((prevData) =>
//   //         prevData.map((user) =>
//   //           user._id === id ? { ...user, block: !isBlocked } : user
//   //         )
//   //       );
//   //       alert(isBlocked ? 'User Unblocked' : 'User Blocked');
//   //     } else {
//   //       throw new Error('Failed to block/unblock user');
//   //     }
//   //   } catch (err) {
//   //     console.error('Error updating user block status', err);
//   //   }
//   // };
//   const handleBlockUnblock = async (_id, isBlocked) => {
//         const data = { _id };
//         try {
//           const res = await axios.post(
//             'http://localhost:3046/api/v1/admin/blockandunblockuser',
//             { data }, // Toggle block status
//             {
//               headers: { Authorization: `Bearer ${token}` },
//             }
//           );
//           if (res.data?.success === true) {
//             alert('yes')
//             // console.log(data, 'User has been blocked/unblocked');
            
//             // // Update local state to reflect the block/unblock status
//             // setEventData((prevData) =>
//             //   prevData.map((user) =>
//             //     user._id === id ? { ...user, block: !isBlocked } : user
//             //   )
//             // );
//             // alert(isBlocked ? 'User Unblocked' : 'User Blocked');
//           } else {
//             console.log('aaaaaa',res.data.message)
//             throw new Error('Failed to block/unblock user');
//           }
//         } catch (err) {
//           console.error('Error updating user block status', err);
//         }
//       };

//   return (
//     <div className="userlisthight">
//       <div className="sidebar1">
//         <Admin />
//       </div>
//       <div className="mainpart2">
//         <Adminnavbar />
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">EMAIL</th>
//                 <th scope="col">GENDER</th>
//                 <th scope="col">PHONE NUMBER</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {eventData.length > 0 ? (
//                 eventData.map((e, index) => (
//                   <tr key={e._id}>
//                     <th scope="row">{index + 1}</th>
//                     <td>
//                       <img
//                         className="newimg-1"
//                         src={e.avatar}
//                         alt={e.fullName}
//                       />
//                     </td>
//                     <td>{e.fullName}</td>
//                     <td>{e.email}</td>
//                     <td>{e.gender}</td>
//                     <td>{e.mobile_no}</td>
//                     <td>
//                       {e.block === false ? (
//                         <button
//                           type="button"
//                           className="btn btn-success"
//                           onClick={() => handleBlockUnblock(e._id, e.block)}
//                         >
//                           Block
//                         </button>
//                       ) : (
//                         <button
//                           type="button"
//                           className="btn btn-danger"
//                           onClick={() => handleBlockUnblock(e._id, e.block)}
//                         >
//                           Unblock
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7">No users available</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function Userlist() {
//   const [eventData, setEventData] = useState([]);
//   const token = Cookies.get('tokenlogin');

//   // Fetch users data on component mount
//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/getalluser', {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (res.data?.success === true) {
//           setEventData(res.data.data);
//           alert()
//         } else {
//           throw new Error('Invalid data format or unsuccessful response.');
//         }
//       } catch (err) {
//         console.error('Failed to load user data', err);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   // Block or Unblock user function
//   const handleBlockUnblock = async (userId, isBlocked) => {
//     try {
//       const res = await axios.post(
//         'http://localhost:3046/api/v1/admin/blockandunblockuser',
//         { userId, isBlocked }, // Toggle block status
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       if (res.data?.success === true) {
//         // Update local state to reflect the block/unblock status
//         setEventData((prevData) =>
//           prevData.map((user) =>
//             user._id === userId ? { ...user, block: !isBlocked } : user
//           )
//         );
//         alert(isBlocked ? 'User Unblocked' : 'User Blocked');
//       } else {
//         throw new Error('Failed to block/unblock user');
//       }
//     } catch (err) {
//       console.error('Error updating user block status', err);
//     }
//   };

//   return (
//     <div className="userlisthight">
//       <div className="sidebar1">
//         <Admin />
//       </div>
//       <div className="mainpart2">
//         <Adminnavbar />
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">EMAIL</th>
//                 <th scope="col">GENDER</th>
//                 <th scope="col">PHONE NUMBER</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {eventData.length > 0 ? (
//                 eventData.map((e, index) => (
//                   <tr key={e._id}>
//                     <th scope="row">{index + 1}</th>
//                     <td>
//                       <img
//                         className="newimg-1"
//                         src={e.avatar}
//                         alt={e.fullName}
//                       />
//                     </td>
//                     <td>{e.fullName}</td>
//                     <td>{e.email}</td>
//                     <td>{e.gender}</td>
//                     <td>{e.mobile_no}</td>
//                     <td>
//                       {e.block === false ? (
//                         <button
//                           type="button"
//                           className="btn btn-success"
//                           onClick={() => handleBlockUnblock(e._id, e.block)}
//                         >
//                           Block
//                         </button>
//                       ) : (
//                         <button
//                           type="button"
//                           className="btn btn-danger"
//                           onClick={() => handleBlockUnblock(e._id, e.block)}
//                         >
//                           Unblock
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7">No users available</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

//date=23-9-24

// import React, { useEffect, useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function Userlist() {
//   const [eventData, setEventData] = useState([]);

//   const token = Cookies.get('tokenlogin');

//   // Fetch users data on component mount
//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/getalluser', {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (res.data?.success === true) {
//           setEventData(res.data.data);
//           console.log(res.data.data);
//         } else {
//           throw new Error('Invalid data format or unsuccessful response.');
//         }
//       } catch (err) {
//         console.error('Failed to load user data', err);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   // Block or Unblock user function
//   const handleBlockUnblock = async (id, isBlocked) => {
//     const data = { _id: id };
//     try {
//       const res = await axios.post(
//         'http://localhost:3046/api/v1/admin/blockandunblockuser',
//         { data }, // Toggle block status
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       if (res.data?.success === true) {
//         console.log(data, 'User has been blocked/unblocked');
        
//         // Update local state to reflect the block/unblock status
//         setEventData((prevData) =>
//           prevData.map((user) =>
//             user._id === id ? { ...user, block: !isBlocked } : user
//           )
//         );
//         alert(isBlocked ? 'User Unblocked' : 'User Blocked');
//       } else {
//         throw new Error('Failed to block/unblock user');
//       }
//     } catch (err) {
//       console.error('Error updating user block status', err);
//     }
//   };

//   return (
//     <div className="userlisthight">
//       <div className="sidebar1">
//         <Admin />
//       </div>
//       <div className="mainpart2">
//         <Adminnavbar />
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">EMAIL</th>
//                 <th scope="col">GENDER</th>
//                 <th scope="col">PHONE NUMBER</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {eventData.length > 0 ? (
//                 eventData.map((e, index) => (
//                   <tr key={e._id}>
//                     <th scope="row">{index + 1}</th>
//                     <td>
//                       <img
//                         className="newimg-1"
//                         src={e.avatar}
//                         alt={e.fullName}
//                       />
//                     </td>
//                     <td>{e.fullName}</td>
//                     <td>{e.email}</td>
//                     <td>{e.gender}</td>
//                     <td>{e.mobile_no}</td>
//                     <td>
//                       {e.block === false ? (
//                         <button
//                           type="button"
//                           className="btn btn-success"
//                           onClick={() => handleBlockUnblock(e._id, e.block)}
//                         >
//                           Block
//                         </button>
//                       ) : (
//                         <button
//                           type="button"
//                           className="btn btn-danger"
//                           onClick={() => handleBlockUnblock(e._id, e.block)}
//                         >
//                           Unblock
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7">No users available</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from 'react';
import Admin from './Admin';
import './Admin.css';
import './Userlist.css';
import Adminnavbar from './Adminnavbar';
import axios from 'axios';
import Cookies from 'js-cookie';

import { useNavigate } from 'react-router-dom';


export default function Userlist() {
  const [eventData, setEventData] = useState([]);

  const token = Cookies.get('tokenlogin');
  const navigate = useNavigate();

  
  // Check if token exists
  useEffect(() => {
    if (!token) {
      console.error('Token not found');
      // Optionally, you could redirect to login
      return;
    }

    const fetchEventData = async () => {
      try {
        const res = await axios.get('http://localhost:3046/api/v1/admin/getalluser', {
          headers: { Authorization: token },
        });
        if (res.data?.success === true) {
          setEventData(res.data.data);
        } else {
          throw new Error('Invalid data format or unsuccessful response.');
        }
      } catch (err) {
        console.error('Failed to load user data', err);
      }
    };

    fetchEventData();
  }, [token]);

  // Block or Unblock user function
  const handleBlockUnblock = async (_id, isBlocked) => {
    // const data = { _id:_id };
    
    try {
      const res = await axios.post(
        'http://localhost:3046/api/v1/admin/blockandunblockuser',
        { _id }, // Toggle block status
        {
          // headers: { Authorization: `Bearer ${token}` },
          headers: { Authorization: token },
        }
      );
      if (res.data?.success === true) {
        // Update local state to reflect the block/unblock status
        setEventData((prevData) =>
          prevData.map((user) =>
            user._id === _id ? { ...user, block: !isBlocked } : user
          )
        );
        // alert(isBlocked ? 'User Unblocked' : 'User Blocked');
        console.log('ajayx')

        
      } else {
        console.log('Failed', res.data.message);
      }
    } catch (err) {
      console.error('Error updating user block status', err);
    }
  };

  return (
    <div className="userlisthight">
      <div className="sidebar1">
        <Admin />
      </div>
      <div className="mainpart2">
        <Adminnavbar />
        <div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">NO</th>
                <th scope="col">PROFILE</th>
                <th scope="col">NAME</th>
                <th scope="col">EMAIL</th>
                <th scope="col">GENDER</th>
                <th scope="col">PHONE NUMBER</th>
                <th scope="col">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {eventData.length > 0 ? (
                eventData.map((e, index) => (
                  <tr key={e._id}>
                    <th scope="row">{index + 1}</th>
                    <td>
                      <img
                        className="newimg-1"
                        src={e.avatar}vs
                        alt={e.fullName}
                      />
                    </td>   
                    <td>{e.fullName}</td>
                    <td>{e.email}</td>
                    <td>{e.gender}</td>
                    <td>{e.mobile_no}</td>
                    <td>
                      {e.block === false ? (
                        <button
                          type="button"
                          className="btn btn-success"
                          onClick={() => handleBlockUnblock(e._id, e.block)}
                        >
                          Block
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-danger"
                                
                        >
                          Unblock
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">No users available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
