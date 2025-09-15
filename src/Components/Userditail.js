import React from 'react'
// import Adminnavbar from './Adminnavbar'
import './Admin.css'
import './Userlist.css'
import './Adminprofile.css'
import './signin.css'
import './Userditail.css'
import axios from 'axios'
// import { useNavigate } from 'react-router-dom'
import { useState } from 'react'







export default function Userditail() {
    const [fullName, setfullName] = useState()

    const [email, setemail] = useState()
    const [gender, setgender] = useState('')

    const changeuser = async (e) => {
        e.preventDefault();
        const data = { fullName, email, gender }
        await axios.post(`http://localhost:3046/api/v1/users/update`, data)

            .then((res) => {
                console.log(res);
                if (res.data?.success === true) {
                    console.log("ajay update")
                }
                else {
                    alert("wrong crdentials")
                                                            
                    console.log(data)
                }
            })
            .catch((err) => {
                console.error(err)
            });
    }

    return (
        <div>

            <div className='container-flud overx changeuserditail'>
                <div className='row  '>
                    <div className='col-sm-6 signining '>
                        <img src='https://img.freepik.com/free-vector/geometric-gradient-futuristic-background_23-2149116406.jpg?size=626&ext=jpg' alt='src' />
                    </div>
                    <div className='col-sm-6 '>
                        <div >
                            <div className="row justify-content-center mobail">
                                <div className="col-sm-6 justify-content-center card-in">
                                    <div className="card ">
                                        <div className="card-header  ">

                                            CHANGE USER DETAIL
                                        </div>
                                        <div className="card-body">
                                            <form>
                                                <div className="form-group padsignform-1">
                                                    <label for="name">NAME</label>
                                                    <input value={fullName} onChange={(e) => setfullName(e.target.value)} type="text" className="form-control" id="name"  placeholder="Enter Name" />
                                                </div>
                                                <div className="form-group padsignform-1">
                                                    <label for="email">Email</label>
                                                    <input value={email} onChange={(e) => setemail(e.target.value)} type="email" className="form-control" id="password" placeholder="Email" />
                                                </div>
                                                {/* <div className="form-group padsignform-1">
                                                    <label for="email">number</label>
                                                    <input  type="number" className="form-control" id="password" placeholder="Number" />
                                                </div> */}
                                                <div class="form-check">
                                                    <div class="form-check form-check-inline">
                                                        <input
                                                            class="form-check-input"
                                                            type="radio"
                                                            name="male"
                                                            id="inlineRadio1"
                                                            value="male"
                                                            onChange={(e) => setgender(e.target.value)} />
                                                        <label class="form-check-label" for="inlineRadio1">MALE</label>
                                                    </div>
                                                    <div class="form-check form-check-inline">
                                                        <input class="form-check-input"
                                                            type="radio"
                                                            name="female"
                                                            id="inlineRadio2"
                                                            value="female"
                                                            onChange={(e) => setgender(e.target.value)} />
                                                        <label class="form-check-label" for="inlineRadio1">FEMALE</label>
                                                    </div>
                                                    <div class="form-check form-check-inline">
                                                        <input class="form-check-input"
                                                            type="radio"
                                                            name="other"
                                                            id="inlineRadio3"
                                                            value="other"
                                                            onChange={(e) => setgender(e.target.value)} />
                                                        <label class="form-check-label" for="inlineRadio1">OTHER</label>
                                                    </div>
                                                </div>
                                                <div className='padsignform-1'>

                                                    <label >
                                                        <input class="form-check-input  " type="checkbox" value=""
                                                        />Remember me
                                                    </label>
                                                </div>
                                                <div className='padsignform-1'>

                                                    <button onClick={changeuser} type="submit" className="btn btn-primary signinbtn-1 ">Change</button>
                                                </div>

                                                <div >
                                                    <p className='copyright'>
                                                        <a className='copyrightatag' href='/'> Copyright</a> <strong> @</strong>Your Website 2024
                                                    </p>
                                                </div>

                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div  >






                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
