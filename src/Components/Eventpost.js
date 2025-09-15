import React, { useState } from 'react'
import Admin from './Admin'
import './Admin.css'
import './Userlist.css'
import './Formsignup.css'
import './signin.css'
import './Eventpost.css'
import Adminnavbar from './Adminnavbar'
import axios from 'axios';
import Cookies from 'js-cookie';




export default function Eventpost() {
  const [title, settitle] = useState('');
  const [s_date, sets_date] = useState('');
  const [e_date, sete_date] = useState('');
  const [s_time, sets_time] = useState('');
  const [e_time, sete_time] = useState('');
  const [location, setlocation] = useState('');
  const [description, setdescription] = useState('');
  const [category_id, setcategory_id] = useState('');
  const [category_name, setcategory_name] = useState('');
  const [image, setimage] = useState();



  const data = new FormData();

  const token = Cookies.get('tokenlogin');
  console.log(token)

  const Eventpost = async (e) => {
    e.preventDefault();

    data.append('title', title);
    data.append('s_date', s_date);
    data.append('e_date', e_date);
    data.append('s_time', s_time);
    data.append('e_time', e_time);
    data.append('location', location);
    data.append('description', description);
    data.append('category_id', category_id);
    data.append('category_name', category_name);
    data.append('image', image);



    await axios.post(`http://localhost:3046/api/v1/admin/addevent`, data, {
      headers: { Authorization: token },
    })
      .then((res) => {
        console.log(res)
        if (res.data?.success === true) {
          // navigate('/home')
          alert("post event succes")
        }
        else {
          alert("wrong crdentials")
          console.log(data)
        }
      })
      .catch((err) => {
        console.log(err)

      })


  }

  return (
    <div>
      <div className='sidebar1'>

        <Admin />
      </div>
      <div className='mainpart2'>
        <Adminnavbar />
        <div className='maincardwidth'>
          <div className='maincard'>
            <card className="container ">
              <div className="card-header  ">

                POST EVENTt
              </div>
              <div className="card-body">
                <form>
                  <div className="form-group textpad">
                    <input type="text"
                      value={title}
                      className="form-control"
                      id="name"
                      placeholder="TITLE"
                      onChange={(e) => settitle(e.target.value)}
                    />
                  </div>
                  <div className="form-group textpad">
                    <input type="DATE"
                      value={s_date}
                      className="form-control"
                      id="email"
                      placeholder="Enter email"
                      onChange={(e) => sets_date(e.target.value)}
                    />
                  </div>
                  <div className="form-group textpad">
                    <input type="DATE"
                      value={e_date}
                      className="form-control"
                      id="email"
                      placeholder="Enter email"
                      onChange={(e) => sete_date(e.target.value)}

                    />
                  </div>
                  <div className="form-group textpad">
                    <input type="TIME"
                      value={s_time}
                      className="form-control"
                      id="email"
                      placeholder="Enter email"
                      onChange={(e) => sets_time(e.target.value)}
                    />
                  </div>
                  <div className="form-group textpad">
                    <input type="TIME"
                      value={e_time}
                      className="form-control"
                      id="email"
                      placeholder="Enter email"
                      onChange={(e) => sete_time(e.target.value)}

                    />
                  </div>
                  <div className="form-group textpad">
                    <input type="text"
                      value={location}
                      className="form-control"
                      id="name"
                      aria-describedby="emailHelp"
                      placeholder="location"
                      onChange={(e) => setlocation(e.target.value)}
                    />
                  </div>

                  <div className="form-group textpad">
                    <input type="TEXT"
                      value={description}
                      className="form-control"
                      id="number"
                      aria-describedby="emailHelp"
                      placeholder="discription"
                      onChange={(e) => setdescription(e.target.value)}
                    />
                  </div>

                  <div className="form-group textpad">
                    <input type="text"
                      value={category_id}
                      className="form-control"
                      id="password"
                      placeholder="c-id"
                      onChange={(e) => setcategory_id(e.target.value)}
                    />
                  </div>
                  <div className="form-group textpad">
                    <input type="text"
                      value={category_name}
                      className="form-control"
                      id="password"
                      placeholder="category-name"
                      onChange={(e) => setcategory_name(e.target.value)}
                    />
                  </div>

                  <div className="form-group textpad">
                    <input type="file"
                      // value={image}
                      className="form-control"
                      onChange={(e) => setimage(e.target.files[0])}
                    />
                  </div>

                  <div className='textpad'>

                    <button onClick={Eventpost}
                      type="submit"
                      className="btn btn-primary signinbt1">POST</button>
                  </div>


                </form>
              </div>
            </card>
          </div>
        </div>

      </div>

    </div>
  )
}
