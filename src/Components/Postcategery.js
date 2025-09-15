// import React, { useEffect, useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import './Formsignup.css';
// import './signin.css';
// import './Eventpost.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function PostCategory() {
//   const [eventData, setEventData] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [URL, setURL] = useState();
//   const [categoryName, setCategoryName] = useState('');
//   const data = new FormData();

//   // Retrieve the token from cookies
//   const token = Cookies.get('tokenlogin');
//   console.log(token)

//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/showcategory', {
//           headers: { Authorization: token },
//         });

//         console.log('API Response:', res.data.message);

//         if (res.data?.success === true && Array.isArray(res.data.message)) {
//           setEventData(res.data.message);
//         } else {
//           throw new Error("Invalid data format or unsuccessful response.");
//         }
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load events. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEventData();
//   }, [token]);


//   const post = async (e) => {
//     e.preventDefault();

//     data.append('URL', URL);
//     data.append('categoryName', categoryName);

  
//     await axios.post(`http://localhost:3046/api/v1/admin/addcategory` ,data,{
//       headers:{Authorization:token},
//     })
//     .then((res)=>{
//       console.log(res)
//       if(res.data?.success === true){
//         // navigate('/home')
//         alert("post cetegry")
//       }
//       else{
//         alert("wrong crdentials")
//         console.log(data)
//       }
//     })
//     .catch((err)=>{
//       console.log(err)
//     })
  




    
//   };

//   return (
//     <div>
//       <div className='sidebar1'>
//         <Admin />
//       </div>
//       <div className='mainpart2'>
//         <Adminnavbar />
//         <div>
//           <div className="card container maincard">
//             <div className="card-header">POST Category</div>
//             <div className="card-body">
//               <form onSubmit={post}>
//                 <div className="form-group textpad">
//                   <input
//                     type="file"
//                     className="form-control"
//                     id="fileInput"
//                     onChange={(e)=>setURL(e.target.files[0])}
//                   />
//                 </div>
//                 <div className="form-group textpad">
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="categoryName"
//                     value={categoryName}
//                     onChange={(e) => setCategoryName(e.target.value)}
//                     placeholder="Enter category name"
//                   />
//                 </div>
//                 <div className='textpad'>
//                   <button onClick={post} type="submit" className="btn btn-primary signinbt1">POST</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             {eventData.length > 0 ? (
//             eventData.map((e, i) => (
//               <tbody key={i}>
//               {[1, 2, 3, 4, 5].map((no) => (
//                 <tr key={no}>
//                   <th scope="row">{no}</th>
//                   <td>
//                     <img
//                       className='newimg-1'
//                       src={e.URL}
//                       alt={`Profile ${no}`}
//                     />
//                   </td>
//                   <td>{e.category_name}</td>
//                   <td>
//                     <button type="button" className="btn btn-success">EDIT</button>
//                     <button type="button" className="btn btn-danger">DELETE</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//             ))
//           ) : (
//             <p>No events available</p>
//           )}
           
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }








// import React from 'react'
// import Admin from './Admin'
// import './Admin.css'
// import './Userlist.css'
// import './Formsignup.css'
// import './signin.css'
// import './Eventpost.css'
// import Adminnavbar from './Adminnavbar'
// import axios from 'axios'
// import { useState } from 'react'
// // import { NULL } from 'mysql/lib/protocol/constants/types'




// export default function Postcategery() {

//   const [URL , setURL] = useState()
//   const [category_name , setcategory_name] = useState('')

//   function handleChange(event) {
//     setURL(event.target.files[0])
//   }



//   const post = async(e)=>{
//     e.preventDefault();
//     const apikay=` http://localhost:3046/api/v1/admin/addcategory`;

//     const data = new FormData();

//     data.append('file', URL);
//     data.append('text', category_name);

//     // data.URL(NULL);
//     // data.category_name('');
//     const config = {
//         headers: {
//           'content-type': 'multipart/form-data',
//         },
//       };




//     // const data = {URL , category_name}
//     await axios.post(apikay,data,config)
//     .then((res)=>{
//       console.log(res)
//       if(res.data?.success ===true){
//         // navigate('/home')
//         console.log("hiii")
//       }
//       else{
//         alert("wrong crdentials")
//         console.log(data)
//       }
//     })
//     .catch((err)=>{
//       console.log(err)
//     })
//   }

//     return (
//         <div>
//             <div className='sidebar1'>

//                 <Admin />
//             </div>
//             <div className='mainpart2'>
//                 <Adminnavbar/>
//                 <div >
//                     <card className="container maincard ">
//                         <div className="card-header  ">

//                             POST Categery
//                         </div>
//                         <div className="card-body">
//                             <form>
//                                 <div className="form-group textpad">
//                                     <input value={URL} onChange={handleChange} type="file" className="form-control" id="name" aria-describedby="emailHelp" placeholder="TITLE" />
//                                 </div>
//                                 <div className="form-group textpad">
//                                     <input value={category_name} onChange={(e)=>setcategory_name(e.target.value)} type="text" className="form-control" id="email" aria-describedby="emailHelp" placeholder="Enter categary name" />
//                                 </div>




//                                 <div className='textpad'>

//                                     <button onClick={post} type="submit" className="btn btn-primary signinbt1">POST</button>
//                                 </div>


//                             </form>
//                         </div>
//                     </card>

//                 </div>
//                 <div>
//                     <table class="table">
//                         <thead>
//                             <tr>
//                                 <th scope="col">NO</th>
//                                 <th scope="col">PROFILE</th>
//                                 <th scope="col">NAME</th>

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


//                                 <td>
//                                     <button type="button" class="btn btn-success">EDIT</button>
//                                     <button type="button" class="btn btn-success">DELATE</button>


//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">2</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/1.event-grid.jpg' alt='12' />


//                                 </td>
//                                 <td>styd</td>


//                                 <td>
//                                     <button type="button" class="btn btn-success">EDIT</button>
//                                     <button type="button" class="btn btn-success">DELATE</button>


//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">3</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/2.event-grid.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>


//                                 <td>
//                                     <button type="button" class="btn btn-success">EDIT</button>
//                                     <button type="button" class="btn btn-success">DELATE</button>


//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">4</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-1.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>


//                                 <td>
//                                     <button type="button" class="btn btn-success">EDIT</button>
//                                     <button type="button" class="btn btn-success">DELATE</button>


//                                 </td>

//                             </tr>
//                             <tr>
//                                 <th scope="row">5</th>
//                                 <td >
//                                     <img className='newimg-1' src='https://jthemes.net/themes/html/harmony-event/assets/images/event/event-2.jpg' alt='12' />


//                                 </td>
//                                 <td>Otto</td>

//                                 <td>
//                                     <button type="button" class="btn btn-success">EDIT</button>
//                                     <button type="button" class="btn btn-success">DELATE</button>


//                                 </td>

//                             </tr>





//                         </tbody>
//                     </table>
//                 </div>
//             </div>

//         </div>
//     )
//   }











// real code

// import React, { useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import './Formsignup.css';
// import './signin.css';
// import './Eventpost.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';


// export default function PostCategory() {
//   const [URL, setURL] = useState(null);
//   const [categoryName, setCategoryName] = useState('');

//   const token = Cookies.get('tokenlogin');

//   function handleChange(event) {
//     setURL(event.target.files[0]);
//   }

//   const post = async (e) => {
//     e.preventDefault();
//     const apiKey =`http://localhost:3046/api/v1/admin/addcategory`;

//     const data = new FormData();
//     if (URL) data.append('file', URL);
//     data.append('text', categoryName);

//     const config = {
//       headers: {
//         // 'content-type': 'multipart/form-data',
//         'Authorization': `Bearer ${token}`,
//       },
//     };


//     await axios.post(apiKey,data,config)
//         .then((res)=>{
//           console.log(res)
//           if(res.data?.success ===true){
//             // Cookies.set('tokenlogin',res.data.accessToken);
//             // navigate('/home')
//             console.log("hiii login token")
//             alert('aj')
//           }
//           else{
//             console.log(token)
//             alert("wrong crdentials")
//             console.log(data)
//           }
//         })
//         .catch((err)=>{
//           console.log(err)
//         })
//       }

//     return (
//       <div>
//         <div className='sidebar1'>
//           <Admin />
//         </div>
//         <div className='mainpart2'>
//           <Adminnavbar />
//           <div>
//             <div className="card container maincard">
//               <div className="card-header">POST Category</div>
//               <div className="card-body">
//                 <form onSubmit={post}>
//                   <div className="form-group textpad">
//                     <input
//                       type="file"
//                       className="form-control"
//                       id="fileInput"
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <div className="form-group textpad">
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="categoryName"
//                       value={categoryName}
//                       onChange={(e) => setCategoryName(e.target.value)}
//                       placeholder="Enter category name"
//                     />
//                   </div>
//                   <div className='textpad'>
//                     <button type="submit" className="btn btn-primary signinbt1">POST</button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//           <div>
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th scope="col">NO</th>
//                   <th scope="col">PROFILE</th>
//                   <th scope="col">NAME</th>
//                   <th scope="col">ACTION</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {[1, 2, 3, 4, 5].map((no) => (
//                   <tr key={no}>
//                     <th scope="row">{no}</th>
//                     <td>
//                       <img
//                         className='newimg-1'
//                         src={`https://jthemes.net/themes/html/harmony-event/assets/images/event/${no}.event-grid.jpg`}
//                         alt={`Profile ${no}`}
//                       />
//                     </td>
//                     <td>Otto</td>
//                     <td>
//                       <button type="button" className="btn btn-success">EDIT</button>
//                       <button type="button" className="btn btn-success">DELETE</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   }








































































// import React, { useState } from 'react';

// const FileAndTextInputForm = () => {
//   const [URL, setURL] = useState(null);
//   const [category_name, setcategory_name] = useState('');

//   const handleFileChange = (e) => {
//     setURL(e.target.files[0]);
//   };

//   const handleTextInputChange = (e) => {
//     setcategory_name(e.target.value);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Create FormData object
//     const formData = new FormData();
//     formData.append('file', URL);
//     formData.append('text', category_name);

//     // Example: Send formData to a backend server
//     try {
//       const response = await fetch('http://localhost:3046/api/v1/admin/addcategory', {
//         method: 'POST',
//         body: formData,
//       });

//       if (!response.ok) {
//         throw new Error('Failed to submit form');
//       }

//       // Handle successful form submission
//       console.log('Form submitted successfully');
//       console.log(response)
//     } catch (error) {
//       console.error('Error submitting form:', error);
//     }
//   };

//   return (
//     <div>
//       <h2>File and Text Input Form</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label htmlFor="file">Choose a file:</label>
//           <input type="file" id="file" onChange={handleFileChange} />
//         </div>
//         <div>
//           <label htmlFor="textInput">Text input:</label>
//           <input
//             type="text"
//             id="textInput"
//             value={category_name}
//             onChange={handleTextInputChange}
//           />
//         </div>
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default FileAndTextInputForm;











// import React, { useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import './Formsignup.css';
// import './signin.css';
// import './Eventpost.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function PostCategory() {
//   const [URL, setURL] = useState(null);
//   const [categoryName, setCategoryName] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const token = Cookies.get('tokenlogin');

//   function handleChange(event) {
//     setURL(event.target.files[0]);
//   }

//   const post = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     const apiKey = process.env.REACT_APP_API_URL + '/api/v1/admin/addcategory'; // Use environment variable for the API URL

//     const data = new FormData();
//     if (URL) data.append('file', URL);
//     data.append('text', categoryName);

//     const config = {
//       headers: {
//         'content-type': 'multipart/form-data',
//         'Authorization': `Bearer ${token}`,
//       },
//     };

//     try {
//       const res = await axios.post(apiKey, data, config);
//       if (res.data?.success === true) {
//         console.log("Success:", res.data);
//         alert('Category posted successfully');
//         // Handle successful response, e.g., navigate or reset form
//       } else {
//         alert("Failed to post category");
//         console.log("Response data:", res.data);
//       }
//     } catch (err) {
//       console.error("Error:", err);
//       setError('An error occurred while posting the category');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <div className='sidebar1'>
//         <Admin />
//       </div>
//       <div className='mainpart2'>
//         <Adminnavbar />
//         <div>
//           <div className="card container maincard">
//             <div className="card-header">POST Category</div>
//             <div className="card-body">
//               <form onSubmit={post}>
//                 <div className="form-group textpad">
//                   <input
//                     type="file"
//                     className="form-control"
//                     id="fileInput"
//                     onChange={handleChange}
//                   />
//                 </div>
//                 <div className="form-group textpad">
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="categoryName"
//                     value={categoryName}
//                     onChange={(e) => setCategoryName(e.target.value)}
//                     placeholder="Enter category name"
//                   />
//                 </div>
//                 <div className='textpad'>
//                   <button type="submit" className="btn btn-primary signinbt1" disabled={loading}>
//                     {loading ? 'Posting...' : 'POST'}
//                   </button>
//                 </div>
//               </form>
//               {error && <div className="error">{error}</div>}
//             </div>
//           </div>
//         </div>
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {[1, 2, 3, 4, 5].map((no) => (
//                 <tr key={no}>
//                   <th scope="row">{no}</th>
//                   <td>
//                     <img
//                       className='newimg-1'
//                       src={`https://jthemes.net/themes/html/harmony-event/assets/images/event/${no}.event-grid.jpg`}
//                       alt={`Profile ${no}`}
//                     />
//                   </td>
//                   <td>Otto</td>
//                   <td>
//                     <button type="button" className="btn btn-success">EDIT</button>
//                     <button type="button" className="btn btn-success">DELETE</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }
//============================================================================================



//runing code
// import React, { useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import './Formsignup.css';
// import './signin.css';
// import './Eventpost.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function PostCategory() {
//   const [URL, setURL] = useState(null);
//   const [categoryName, setCategoryName] = useState('');

//   // Retrieve the token from cookies
//   const token = Cookies.get('tokenlogin');

//   function handleChange(event) {
//     setURL(event.target.files[0]);
//   }

//   const post = async (e) => {
//     e.preventDefault();
//     const apiKey = `http://localhost:3046/api/v1/admin/addcategory`;

//     const data = new FormData();
//     if (URL) data.append('file', URL);
//     data.append('text', categoryName);

//     const config = {
//       headers: {
//         // 'content-type': 'multipart/form-data',
//         'Authorization': `Bearer ${token}`,
//       },
//     };

//     await axios.post(apiKey, data, config)
//       .then((res) => {
//         console.log(res);
//         if (res.data?.success === true) {
//           console.log("Category posted successfully");
//           alert('Category posted successfully');
//         } else {
//           console.log("Error:", res.data);
//           alert("Error posting category");
//         }
//       })
//       .catch((err) => {
//         console.log("Error:", err);
//       });
//   };

//   return (
//     <div>
//       <div className='sidebar1'>
//         <Admin />
//       </div>
//       <div className='mainpart2'>
//         <Adminnavbar />
//         <div>
//           <div className="card container maincard">
//             <div className="card-header">POST Category</div>
//             <div className="card-body">
//               <form onSubmit={post}>
//                 <div className="form-group textpad">
//                   <input
//                     type="file"
//                     className="form-control"
//                     id="fileInput"
//                     onChange={handleChange}
//                   />
//                 </div>
//                 <div className="form-group textpad">
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="categoryName"
//                     value={categoryName}
//                     onChange={(e) => setCategoryName(e.target.value)}
//                     placeholder="Enter category name"
//                   />
//                 </div>
//                 <div className='textpad'>
//                   <button type="submit" className="btn btn-primary signinbt1">POST</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {[1, 2, 3, 4, 5].map((no) => (
//                 <tr key={no}>
//                   <th scope="row">{no}</th>
//                   <td>
//                     <img
//                       className='newimg-1'
//                       src={`https://jthemes.net/themes/html/harmony-event/assets/images/event/${no}.event-grid.jpg`}
//                       alt={`Profile ${no}`}
//                     />
//                   </td>
//                   <td>Otto</td>
//                   <td>
//                     <button type="button" className="btn btn-success">EDIT</button>
//                     <button type="button" className="btn btn-success">DELETE</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }


//datte-2-8-24

// import React, { useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import './Formsignup.css';
// import './signin.css';
// import './Eventpost.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function PostCategory() {
//   const [URL, setURL] = useState(null);
//   const [categoryName, setCategoryName] = useState('');

//   // Retrieve the token from cookies
//   const token = Cookies.get('tokenlogin');

//   function handleChange(event) {
//     setURL(event.target.files[0]);
//   }

//   const post = async (e) => {
//     e.preventDefault();
//     const apiKey = `http://localhost:3046/api/v1/admin/addcategory`;

//     const data = new FormData();
//     if (URL) data.append('file', URL);
//     data.append('text', categoryName);

//     const config = {
//       headers: {
//         'Authorization': `Bearer ${token}`,
//       },
//     };

//     try {
//       const res = await axios.post(apiKey, data, config);
//       console.log(res);
//       if (res.data?.success === true) {
//         console.log("Category posted successfully");
//         alert('Category posted successfully');
//       } else {
//         console.log("Error:", res.data);
//         alert("Error posting category");
//       }
//     } catch (err) {
//       console.log("Error:", err);
//       alert("Error posting category");
//     }
//   };

//   return (
//     <div>
//       <div className='sidebar1'>
//         <Admin />
//       </div>
//       <div className='mainpart2'>
//         <Adminnavbar />
//         <div>
//           <div className="card container maincard">
//             <div className="card-header">POST Category</div>
//             <div className="card-body">
//               <form onSubmit={post}>
//                 <div className="form-group textpad">
//                   <input
//                     type="file"
//                     className="form-control"
//                     id="fileInput"
//                     onChange={handleChange}
//                   />
//                 </div>
//                 <div className="form-group textpad">
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="categoryName"
//                     value={categoryName}
//                     onChange={(e) => setCategoryName(e.target.value)}
//                     placeholder="Enter category name"
//                   />
//                 </div>
//                 <div className='textpad'>
//                   <button type="submit" className="btn btn-primary signinbt1">POST</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {[1, 2, 3, 4, 5].map((no) => (
//                 <tr key={no}>
//                   <th scope="row">{no}</th>
//                   <td>
//                     <img
//                       className='newimg-1'
//                       src={`https://jthemes.net/themes/html/harmony-event/assets/images/event/${no}.event-grid.jpg`}
//                       alt={`Profile ${no}`}
//                     />
//                   </td>
//                   <td>Otto</td>
//                   <td>
//                     <button type="button" className="btn btn-success">EDIT</button>
//                     <button type="button" className="btn btn-danger">DELETE</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

//date=20-9-24

// import React, { useEffect, useState } from 'react';
// import Admin from './Admin';
// import './Admin.css';
// import './Userlist.css';
// import './Formsignup.css';
// import './signin.css';
// import './Eventpost.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function PostCategory() {
//   const [eventData, setEventData] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [URL, setURL] = useState(null);  // set null initially
//   const [categoryName, setCategoryName] = useState('');
//   const data = new FormData();

//   // Retrieve the token from cookies
//   const token = Cookies.get('tokenlogin');

//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/showcategory', {
//           headers: { Authorization: token },
//         });

//         if (res.data?.success && Array.isArray(res.data.message)) {
//           setEventData(res.data.message);
//         } else {
//           throw new Error("Invalid data format or unsuccessful response.");
//         }
//       } catch (err) {
//         setError("Failed to load events. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   const post = async (e) => {
//     e.preventDefault();

//     if (!URL || !categoryName) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     data.append('URL', URL, URL.name); // Include the filename in append
//     data.append('categoryName', categoryName);

//     try {
//       const res = await axios.post('http://localhost:3046/api/v1/admin/addcategory', data, {
//         headers: { Authorization: token },
//       });

//       if (res.data?.success) {
//         alert("Category posted successfully");
//         setEventData([...eventData, { URL, category_name: categoryName }]); // Update eventData state
//       } else {
//         alert("Wrong credentials");
//         console.log(res.data.message)
//       }
//     } catch (err) {
//       setError("Failed to post category. Please try again later.");
//     }
//   };

//   return (
//     <div>
//       <div className='sidebar1'>
//         <Admin />
//       </div>
//       <div className='mainpart2'>
//         <Adminnavbar />
//         <div>
//           <div className="card container maincard">
//             <div className="card-header">POST Category</div>
//             <div className="card-body">
//               {error && <p className="text-danger">{error}</p>}
//               <form onSubmit={post}>
//                 <div className="form-group textpad">
//                   <input
//                     type="file"
//                     className="form-control"
//                     id="fileInput"
//                     onChange={(e) => setURL(e.target.files[0])}
//                   />
//                 </div>
//                 <div className="form-group textpad">
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="categoryName"
//                     value={categoryName}
//                     onChange={(e) => setCategoryName(e.target.value)}
//                     placeholder="Enter category name"
//                   />
//                 </div>
//                 <div className='textpad'>
//                   <button type="submit" className="btn btn-primary signinbt1">POST</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {eventData.length > 0 ? (
//                 eventData.map((e, i) => (
//                   <tr key={i}>
//                     <th scope="row">{i + 1}</th>
//                     <td>
//                       <img
//                         className='newimg-1'
//                         src={e.URL}
//                         alt={`Profile ${i + 1}`}
//                       />
//                     </td>
//                     <td>{e.category_name}</td>
//                     <td>
//                       {/* <button type="button" className="btn btn-success">EDIT</button> */}
//                       <button  type="button" className="btn btn-danger">DELETE</button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="4">No events available</td>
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
// import './Formsignup.css';
// import './signin.css';
// import './Eventpost.css';
// import Adminnavbar from './Adminnavbar';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// export default function PostCategory() {
//   const [eventData, setEventData] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [URL, setURL] = useState(null);  // set null initially
//   const [category_name, setcategory_name] = useState('');
//   const data = new FormData();

//   // Retrieve the token from cookies
//   const token = Cookies.get('tokenlogin');

//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/showcategory', {
//           headers: { Authorization: token },
//         });

//         if (res.data?.success && Array.isArray(res.data.message)) {
//           setEventData(res.data.message);
//         } else {
//           throw new Error("Invalid data format or unsuccessful response.");
//         }
//       } catch (err) {
//         setError("Failed to load events. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEventData();
//   }, [token]);

//   // Function to handle category posting
//   const post = async (e) => {
//     e.preventDefault();

//     if (!URL || !category_name) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     data.append('URL', URL); // Include the filename in append
//     data.append('categoryName', category_name,);

//     try {
//       const res = await axios.post('http://localhost:3046/api/v1/admin/addcategory', data, {
//         headers: { Authorization: token },
//       });

//       if (res.data?.success) {
//         alert("Category posted successfully");
//         setEventData([...eventData, { URL, category_name }]); // Update eventData state
//       } else {
//         alert("Wrong credentials");
//         console.log(res.data.message)
//       }
//     } catch (err) {
//       setError("Failed to post category. Please try again later.");
//     }
//   };

//   // Function to handle category deletion
//   const deleteCategory = async (id) => {
//     try {
//       const res = await axios.delete(`http://localhost:3046/api/v1/admin/deletecategory/${id}`, {
//         headers: { Authorization: token },
//       });

//       if (res.data?.success) {
//         alert("Category deleted successfully");
//         // Update state by removing the deleted category
//         setEventData(eventData.filter((category) => category._id !== id));
//       } else {
//         alert("Failed to delete category");
//       }
//     } catch (err) {
//       setError("Failed to delete category. Please try again later.");
//     }
//   };

//   return (
//     <div>
//       <div className='sidebar1'>
//         <Admin />
//       </div>
//       <div className='mainpart2'>
//         <Adminnavbar />
//         <div>
//           <div className="card container maincard">
//             <div className="card-header">POST Category</div>
//             <div className="card-body">
//               {error && <p className="text-danger">{error}</p>}
//               <form onSubmit={post}>
//                 <div className="form-group textpad">
//                   <input
//                     type="file"
//                     className="form-control"
//                     id="fileInput"
//                     onChange={(e) => setURL(e.target.files[0])}
//                   />
//                 </div>
//                 <div className="form-group textpad">
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="categoryName"
//                     value={category_name}
//                     onChange={(e) => setcategory_name(e.target.value)}
//                     placeholder="Enter category name"
//                   />
//                 </div>
//                 <div className='textpad'>
//                   <button type="submit" className="btn btn-primary signinbt1">POST</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//         <div>
//           <table className="table">
//             <thead>
//               <tr>
//                 <th scope="col">NO</th>
//                 <th scope="col">PROFILE</th>
//                 <th scope="col">NAME</th>
//                 <th scope="col">ACTION</th>
//               </tr>
//             </thead>
//             <tbody>
//               {eventData.length > 0 ? (
//                 eventData.map((e, i) => (
//                   <tr key={i}>
//                     <th scope="row">{i + 1}</th>
//                     <td>
//                       <img
//                         className='newimg-1'
//                         src={e.URL}
//                         alt={`Profile ${i + 1}`}
//                       />
//                     </td>
//                     <td>{e.category_name}</td>
//                     <td>
//                       {/* Delete button */}
//                       <button
//                         type="button"
//                         className="btn btn-danger"
//                         onClick={() => deleteCategory(e._id)} // Call delete function with category id
//                       >
//                         DELETE
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="4">No events available</td>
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
import './Formsignup.css';
import './signin.css';
import './Eventpost.css';
import Adminnavbar from './Adminnavbar';
import axios from 'axios';
import Cookies from 'js-cookie';

export default function PostCategory() {
  const [eventData, setEventData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [URL, setURL] = useState(null);  // set null initially
  const [category_name, setcategory_name] = useState('');
  const data = new FormData();

  // Retrieve the token from cookies
  const token = Cookies.get('tokenlogin');

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const res = await axios.get('http://localhost:3046/api/v1/admin/showcategory', {
          headers: { Authorization: token },
        });

        if (res.data?.success && Array.isArray(res.data.message)) {
          setEventData(res.data.message);
        } else {
          throw new Error("Invalid data format or unsuccessful response.");
        }
      } catch (err) {
        setError("Failed to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEventData();
  }, [token]);

  // Function to handle category posting
  const post = async (e) => {
    e.preventDefault();

    if (!URL || !category_name) {
      setError("Please fill in all fields.");
      return;
    }

    // Add file to FormData
    data.append('URL', URL); // Include the filename in append
    
    // Add category name to FormData
    data.append('category_name', category_name); // Append category name properly

    try {
      const res = await axios.post('http://localhost:3046/api/v1/admin/addcategory', data, {
        headers: {
          Authorization: token,
          'Content-Type': 'multipart/form-data',  // Ensure content-type is set for FormData
        },
      });

      if (res.data?.success) {
        alert("Category posted successfully");
        setEventData([...eventData, { URL, category_name: category_name }]); // Update eventData state
        setcategory_name('');  // Clear category input after successful post
        setURL(null);  // Clear file input
      } else {
        alert("Failed to post category");
        console.log(res.data.message);
      }
    } catch (err) {
      setError("Failed to post category. Please try again later.");
    }
  };

  // Function to handle category deletion
  const deleteCategory = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:3046/api/v1/admin/deletecategory/${id}`, {
        headers: { Authorization: token },
      });

      if (res.data?.success) {
        alert("Category deleted successfully");
        setEventData(eventData.filter((category) => category._id !== id)); // Update eventData state by filtering out the deleted category
      } else {
        alert("Failed to delete category");
      }
    } catch (err) {
      setError("Failed to delete category. Please try again later.");
    }
  };

  return (
    <div>
      <div className='sidebar1'>
        <Admin />
      </div>
      <div className='mainpart2'>
        <Adminnavbar />
        <div>
          <div className="card container maincard">
            <div className="card-header">POST Category</div>
            <div className="card-body">
              {error && <p className="text-danger">{error}</p>}
              <form onSubmit={post}>
                <div className="form-group textpad">
                  <input
                    type="file"
                    className="form-control"
                    id="fileInput"
                    onChange={(e) => setURL(e.target.files[0])}  // Handle file input correctly
                  />
                </div>
                <div className="form-group textpad">
                  <input
                    type="text"
                    className="form-control"
                    id="categoryName"
                    value={category_name}
                    onChange={(e) => setcategory_name(e.target.value)}  // Handle text input correctly
                    placeholder="Enter category name"
                  />
                </div>
                <div className='textpad'>
                  <button type="submit" className="btn btn-primary signinbt1">POST</button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">NO</th>
                <th scope="col">PROFILE</th>
                <th scope="col">NAME</th>
                <th scope="col">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {eventData.length > 0 ? (
                eventData.map((e, i) => (
                  <tr key={i}>
                    <th scope="row">{i + 1}</th>
                    <td>
                      <img
                        className='newimg-1'
                        src={e.URL}
                        alt={`Profile ${i + 1}`}
                      />
                    </td>
                    <td>{e.category_name}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => deleteCategory(e._id)}  // Call delete function with category id
                      >
                        DELETE
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">No events available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
