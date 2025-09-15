import React, { useState } from 'react'
import './Login.css'
import axios from 'axios'
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';



export default function Login() {
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()

    const navigate = useNavigate();


    const loginuser = async (e) => {
        e.preventDefault();
        const data = { email, password }
        await axios.post(`http://localhost:3046/api/v1/admin/login`, data)
            .then((res) => {
                console.log(res)
                if (res.data?.success === true) {
                    Cookies.set('tokenlogin', res.data.accessToken);
                    alert("LOGIN")
                    console.log(res.data.accessToken)
                    // navigate('/Postcategery')
                    navigate('/Eventpost')
                }
                else {
                    alert("wrong crdentials")
                    console.log(res.data.message)
                    // console.log(errer)
                }
            })
            .catch((err) => {
                console.log(err)
            })
    }

    return (
        <div className='bg'>
            <div class=" container">
                <div class="row justify-content-center opacitycard">
                    <div class="col-sm-md-6">
                        <form id="login-form" class="card mt-5">
                            <div class="card-body">
                                <h3 class="card-title text-center">Login</h3>
                                <div class="form-group">
                                    <label for="username">Username</label>
                                    <input
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        type="email"
                                        id="username"
                                        class="form-control" />
                                </div>
                                <div class="form-group">
                                    <label for="password">Password</label>
                                    <input
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        type="password"
                                        id="password"
                                        class="form-control" />
                                </div>
                                <button onClick={loginuser} type="submit" class="btn btn-primary btn-block">Login</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
