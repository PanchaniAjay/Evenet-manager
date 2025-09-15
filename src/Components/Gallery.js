import React , { useEffect, useState }from 'react'
import './About.css'
import './Gallery.css'
import './Contect.css'
import Footer from './Footer'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';





export default function Gallery() {
  const navigate = useNavigate();
  const [deta, setdata] = useState([]); // Ensure the initial state is an empty array

  const token = Cookies.get('tokenlogin');
   useEffect(() => {
    const fetchEventData = async () => {
      try {
        const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
          headers: { Authorization: token },
        });

        console.log('API Response:', res.data.message); // Inspect the response

        if (res.data?.success === true && Array.isArray(res.data.message)) {
          setdata(res.data.message); // Ensure only an array is set in state
          // alert("Event posted successfully");
        } else if (!res.data?.success) {
          // alert("Wrong credentials. Please check your login details.");
        } else if (!Array.isArray(res.data.message)) {
          console.error("Invalid data format:", res.data.message);
          // alert("Invalid data format received from the server. Please contact support.");
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchEventData();
  }, [token]);

  return (
    <>
      <div className='maingallery'>
        <div className=' about abouttop'>

          <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />
          <div className='abouttoptext'>
            <p>A L L Y O U  &nbsp;  N E E D &nbsp; T O&nbsp; K N O W</p>
          </div>
          <div className='abouttoptext1'>
            <p className='abooutinkeep'>HARMONI <strong className='aboutintouch'>GALLERY</strong> </p>
          </div>
          <div className='abouttoptext2'>
            <p>Home &nbsp; |&nbsp; Gallery</p>
          </div>

        </div>
        <div className='aboutbg'>
          <div className='starg' >
          
            <p className='starforgallery'>qOVER GALLERY</p>
          </div>
          <div className='galleryphoto'>
            <div className='row container'>
              <div className='col-sm-6 '>


                <a class="photoLink" href="/">
                  <div id="item1" class="item red">
                    <div class="color red">
                      <i class="fa fa-camera"></i>
                    </div>
                  </div>
                </a>


















              </div>
              <div className='col-sm-6'>
                <a class="photoLink" href="/">
                  <div id="item3" class="item">
                    <div class="color green">
                      <i class="fas fa-server"></i>
                    </div>
                  </div>
                </a>
              </div>

              <div className='col-sm-6'>
                <a class="photolink3" href="/">
                  <div id="item3" class="item">
                    <div class="color green">
                      <i class="fas fa-server"></i>
                    </div>
                  </div>
                </a>
              </div>
              <div className='col-sm-6'>


                <a class="photoLink" href="/">
                  <div id="item1" class="item red">
                    <div class="color red">
                      <i class="fa fa-camera"></i>
                    </div>
                  </div>
                </a>
              </div>
              <div className='col-sm-6'>
                <a class="photoLink" href="/">
                  <div id="item2" class="item">
                    <div class="color blue">
                      <i class="fas fa-film"></i>
                    </div>
                  </div>
                </a>
              </div>
              <div className='col-sm-6'>
                <a class="photoLink" href="/">
                  <div id="item3" class="item">
                    <div class="color green">
                      <i class="fas fa-server"></i>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className=' row star-contect'>
            <div className=' star-contect-a'>
              <p>your location</p>
            </div>
          </div>
          <div className='contect-map'>
            <iframe title={'aj'} className='mapforclass' src='https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d117472.97653969172!2d72.46680170910417!3d23.059342753801698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1siscon!5e0!3m2!1sen!2sin!4v1710146204392!5m2!1sen!2sin'
            >

            </iframe>

          </div>
          <div className='galleryofer'>
            <div className='row fontcolorofer'>
              <div className='col-sm-9'>
                <div className='container'>

                  <h1>30%off in june ~ july for birthday Events</h1>
                </div>
              </div>
              <div className='col-sm-3 '>
                <div className='container'>

                  <button className='oferbtn'>MAKE AN EVENT NOW</button>
                </div>
              </div>
            </div>
          </div>
          <Footer/>
        </div>



      </div>
    </>
  )
}


// import React, { useEffect, useState } from 'react';
// import './About.css';
// import './Gallery.css';
// // import './Contact.css'; 
// // Renamed to 'Contact.css'
// import Footer from './Footer';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import Cookies from 'js-cookie';

// export default function Gallery() {
//   const navigate = useNavigate();
//   const [deta, setdata] = useState([]); // Ensure the initial state is an empty array

//   const token = Cookies.get('tokenlogin');
  
//     useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
//           headers: { Authorization: token },
//         });

//         console.log('API Response:', res.data.message); // Inspect the response

//         if (res.data?.success === true && Array.isArray(res.data.message)) {
//           console.log(res.data.message)
//           Array.isArray(res.data.message)
//           setdata(res.data.message); // Ensure only an array is set in state
//           alert("Event posted successfully");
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
//       <div className='maingallery'>
//         <div className='about abouttop'>
//           <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />
//           <div className='abouttoptext'>
//             <p>A L L Y O U  &nbsp;  N E E D &nbsp; T O&nbsp; K N O W</p>
//           </div>
//           <div className='abouttoptext1'>
//             <p className='abooutinkeep'>HARMONI <strong className='aboutintouch'>GALLERY</strong> </p>
//           </div>
//           <div className='abouttoptext2'>
//             <p>Home &nbsp; |&nbsp; Gallery</p>
//           </div>
//         </div>

//         <div className='aboutbg'>
//           <div className='starg'>
//             <p className='starforgallery'>qOVER GALLERY</p>
//           </div>
//           <div className='galleryphoto'>
//             <div className='row container'>
//             {Array.isArray(deta) && deta.length > 0 ? (
//               deta.map((e, i) => (
//                 <div key={i} className='col-sm-4 '>
//                   <div className='card'>
//                     <img src={e.image} alt="Avatar" style={{ width: "100%" }} />
                    
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p>No events available</p> // Handle cases where there are no events or an error occurred
//             )}
             
              

              

              

              

              
//             </div>
//           </div>

//           <div className='row star-contect'>
//             <div className='star-contect-a'>
//               <p>your location</p>
//             </div>
//           </div>

//           <div className='contect-map'>
//             <iframe 
//               title='aj' 
//               className='mapforclass' 
//               src='https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d117472.97653969172!2d72.46680170910417!3d23.059342753801698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1siscon!5e0!3m2!1sen!2sin!4v1710146204392!5m2!1sen!2sin'>
//             </iframe>
//           </div>

//           <div className='galleryofer'>
//             <div className='row fontcolorofer'>
//               <div className='col-sm-9'>
//                 <div className='container'>
//                   <h1>30% off in June ~ July for birthday Events</h1>
//                 </div>
//               </div>
//               <div className='col-sm-3'>
//                 <div className='container'>
//                   <button className='oferbtn'>MAKE AN EVENT NOW</button>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <Footer />
//         </div>
//       </div>
//     </>
//   );
// }


// import React, { useEffect, useState } from 'react';
// import './About.css';
// import './Gallery.css';
// import Footer from './Footer';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import Cookies from 'js-cookie';




// export default function Gallery() {
//   const navigate = useNavigate();
//   const [deta, setdata] = useState([]); // Initialize as an empty array for holding event data

//   const token = Cookies.get('tokenlogin');
  
//   useEffect(() => {
//     const fetchEventData = async () => {
//       try {
//         const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
//           headers: { Authorization: token },
//         });

//         console.log('API Response:', res.data); // Inspect the response

//         if (res.data?.success === true ) {
//           setdata(res.data.message); // Ensure only an array is set in state
//           alert(" get successfully");
//           console.log(res.data.message)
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
//       <div className='maingallery'>
//         <div className='about abouttop'>
//           <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />
//           <div className='abouttoptext'>
//             <p>A L L Y O U  &nbsp;  N E E D &nbsp; T O&nbsp; K N O W</p>
//           </div>
//           <div className='abouttoptext1'>
//             <p className='abooutinkeep'>HARMONI <strong className='aboutintouch'>GALLERY</strong> </p>
//           </div>
//           <div className='abouttoptext2'>
//             <p>Home &nbsp; |&nbsp; Gallery</p>
//           </div>
//         </div>

//         <div className='aboutbg'>
//           <div className='starg'>
//             <p className='starforgallery'>OVER GALLERY</p>
//           </div>
//           <div className='galleryphoto'>
//             {/* <div className='row container'>
//               {Array.isArray(deta) && deta.length > 0 ? (
//                 deta.map((e, i) => (
//                   <div key={i} className='col-sm-4'>
//                     <div className='card'>
//                       <img src={e.image} alt="Event" style={{ width: "100%" }} />
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <p>No events available</p>
//               )}
//             </div> */}
//           </div>

//           <div className='row star-contect'>
//             <div className='star-contect-a'>
//               <p>your location</p>
//             </div>
//           </div>

//           <div className='contect-map'>
//             <iframe 
//               title='aj' 
//               className='mapforclass' 
//               src='https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d117472.97653969172!2d72.46680170910417!3d23.059342753801698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1siscon!5e0!3m2!1sen!2sin!4v1710146204392!5m2!1sen!2sin'>
//             </iframe>
//           </div>

//           <div className='galleryofer'>
//             <div className='row fontcolorofer'>
//               <div className='col-sm-9'>
//                 <div className='container'>
//                   <h1>30% off in June ~ July for birthday Events</h1>
//                 </div>
//               </div>
//               <div className='col-sm-3'>
//                 <div className='container'>
//                   <button className='oferbtn'>MAKE AN EVENT NOW</button>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <Footer />
//         </div>
//       </div>
//     </>
//   );
// }
