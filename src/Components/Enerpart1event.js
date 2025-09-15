import React, { useEffect, useState } from 'react';
import './Enerpart1event.css'
import './About.css'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useLocation } from 'react-router-dom';



export default function Enerpart1event() {
  const [eventData, setEventData] = useState([]);

  const location = useLocation();
  const { id } = location.state || {};

  const token = Cookies.get('tokenlogin');
  const tokenuser = Cookies.get('tokenloginuser');

  const navigate = useNavigate();


  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const res = await axios.get('http://localhost:3046/api/v1/admin/showallevents', {
          headers: { Authorization: token },
        });

        if (res.data?.success === true) {
          const filteredEvents = res.data.data.filter(event => event._id === id);
          setEventData(filteredEvents);
          console.log(filteredEvents)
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
  const handleBook = async (event_id) => {
    // const data = { _id:_id };

    try {
      const res = await axios.post(
        'http://localhost:3046/api/v1/users/booking',
        { event_id }, 
        {
          headers: { Authorization: tokenuser },
        }
      );
      if (res.data?.success === true) {
        // Update local state to reflect the block/unblock status
        // setEventData((prevData) =>
          //   prevData.map((user) =>
            //     user._id === _id ? { ...user, block: !isBlocked } : user
        //   )
        // );
        // alert(isBlocked ? 'User Unblocked' : 'User Blocked');
        alert(res.data.message)


      } else {
        console.log('Failed', res.data.message);
      }
    } catch (err) {
      console.error('Error updating user block status', err);
    }
  };
  return (
    <>
      {eventData.length > 0 ? (
        eventData.map((e, i) => (
          <div key={i}>
            <div >
              <img className='enerimg' src={e.image} alt='d' />
            </div>
            <div>
              <div className='row backtext'>
                <div className='col-sm-11'>
                  <h3>{e.title}</h3>
                  <p>{e.location}</p>
                  <p>{e.description}</p>
                </div>
                <div className='col-sm-1'>
                  <button type="button"
                   class="btn btn-danger enerbtn"
                   onClick={() => handleBook(e._id)}
                   >Book</button>

                </div>
              </div>
            </div>
            <div className='enerfooter'>
              <div className='textforabout container'>
                <p>
                  Do You Want To Step In To The Future Of Your Upcoming Event
                </p>
              </div>
              <div className='container aboutbtn row'>
                <div className='container'></div>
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
                      <li ><a className='stylenone' href='/'>Overons</a></li>
                      <li><a className='stylenone' href='/'>Social Media</a></li>
                      <li><a className='stylenone' href='/'>Counters</a></li>
                      <li><a className='stylenone' href='/'>Contact</a></li>

                    </ul>

                  </div>
                  <div className='col-sm-4'>
                    <ul className='stylenone'>

                      <h4>company</h4>
                      <li><a className='stylenone' href='/'>Terms&cpndition</a></li>
                      <li><a className='stylenone' href='/'>Privacy Policy</a></li>
                      <li><a className='stylenone' href='/'>Contect</a></li>

                    </ul>

                  </div>
                  <div className='col-sm-4'>
                    <h4>get on touch</h4>
                    <p>CreachtewoodK12 182 DK ALKnjkn</p>

                    <p>085-132567</p>

                    <p>info@payme.net</p>


                  </div>

                </div>
              </div>
              <div className='container'>
                <div className='row'>
                  <p className='lastabout'>@2021GPT.All right reserced</p>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p>No events available</p>
      )}

    </>
  )
}
