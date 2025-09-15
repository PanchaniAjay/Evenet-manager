import React ,{useState}from 'react'
import './Contect.css'
import './About.css'
import './signin.css'
import Footer from './Footer'
import axios from 'axios';
import Cookies from 'js-cookie';




export default function Contect() {

  const[fullName,setfullName]=useState();
  const[email,setemail]=useState();
  const[mobile_no,setmobile_no]=useState();
  const[message,setmessage]=useState();
  const data = new FormData();


  const token = Cookies.get('tokenlogin');

  const contectpost=async(e)=>{
    e.preventDefault();
    data.append('fullName', fullName);
    data.append('email', email);
    data.append('mobile_no', mobile_no);
    data.append('message', message);

    await axios.post(`http://localhost:3046/api/v1/contact/sendmessage` ,data,{
      headers:{Authorization:token},
    })
    .then((res)=>{
      console.log(res)
      if(res.data?.success === true){
        // navigate('/home')
        alert("send mesej")
      }
      else{
        alert("wrong crdentials")
        console.log(data)
      }
    })
    .catch((err)=>{
      console.log(err)
    })
  




    
  };

  
  return (
    <>
      <div className='contect'>
        <div className='about'>
          <div className='abouttop'>

            <img className='aboutimg' src="https://jthemes.net/themes/html/harmony-event/assets/images/conference/pexels-photo-262669.jpg" alt='s' />
            <div className='abouttoptext'>
              <p>C O N T A C T &nbsp;  U S &nbsp; N O W</p>
            </div>
            <div className='abouttoptext1'>
              <p className='abooutinkeep'>KEEPP <strong className='aboutintouch'>IN TOUCH</strong> </p>
            </div>
            <div className='abouttoptext2'>
              <p>Home &nbsp; |&nbsp; Contect us</p>
            </div>
          </div>
        </div>
        <div className='contectbg '>
          <div className='CONTECTUSFORM' >
            <div className='row  '>
              <div className='col-sm-6 signining '>
                <img src='https://img.freepik.com/free-vector/geometric-gradient-futuristic-background_23-2149116406.jpg?size=626&ext=jpg' alt='src' />
              </div>
              <div className='col-sm-6 '>
                <div >
                  <div className="row justify-content-center ">
                    <div className="col-sm-6 justify-content-center">
                      <div className="card">
                        <div className="card-header  ">

                          Contect Us
                        </div>
                        <div className="card-body">
                          <form>
                            <div className="form-group padsignform">
                              <input type='text'
                              value={fullName}
                               className="form-control" 
                               id="fullname" 
                               placeholder="Enter Full Name" 
                               onChange={(e)=>setfullName(e.target.value)}
                               />
                            </div>
                            <div className="form-group padsignform">
                              <input type='text'
                              value={email}
                               className="form-control" 
                               id="email"  
                               placeholder="Enter Email" 
                               onChange={(e)=>setemail(e.target.value)}
                               />
                            </div>
                            <div className="form-group padsignform">
                              <input type='text'
                              value={mobile_no} 
                              className="form-control" 
                              id="mobail number" 
                              placeholder="Enter obail number" 
                              onChange={(e)=>setmobile_no(e.target.value)}
                              />
                            </div>
                            <div className="form-group padsignform">
                              <input type='text' 
                              value={message}
                              className="form-control" 
                              id="email" 
                              placeholder="Enter mesej"
                              onChange={(e)=>setmessage(e.target.value)}
                              />
                            </div>
                           

                            <div className='padsignform'>
                              <button onClick={contectpost} type="submit" className="btn btn-primary signinbtn ">SEND</button>
                            </div>



                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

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
          <Footer />
        </div>



      </div>
    </>
  )
}
