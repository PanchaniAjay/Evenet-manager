import React from 'react'
import './Acount.css'
import { useNavigate } from 'react-router-dom'



export default function Acount() {
    const navigate = useNavigate('')

    return (
        <div className='mainbg'>
            <div className='mainbg-1'>
                <div className='mainbg-1-a'>
                    ACOUNT DETAIL

                </div>
                <div class="d-flex bd-highlight mainbg-1-b">


                    <div class="p-2 flex-grow-1 bd-highlight">
                        <a href='/'>
                            Home
                        </a>

                    </div>
                    <a onClick={() => navigate('/Changeuserpass')} class="nav-link active" href="/Changeuserpass">

                        <div class="p-2 bd-highlight">Change Password</div>
                    </a>
                </div>
                <div className='mainbg-1-c'>

                    <div>

                        Change Acount Detail
                    </div>
                    <div class="d-flex bd-highlight ">
                        <div class="p-2 flex-grow-1 bd-highlight">User -1 </div>
                        <div class="p-2 bd-highlight"> <button className='btnforedit'>
                            <a onClick={() => navigate('/Userditail')} class="nav-link active" href="/Userditail">
                                EDIT</a></button></div>
                    </div>
                    <div class="d-flex bd-highlight ">
                        <div class="p-2 flex-grow-1 bd-highlight">User-2 </div>
                        <div class="p-2 bd-highlight"> <button className='btnforedit'>
                            <a onClick={() => navigate('/Userditail')} class="nav-link active" href="/Userditail">
                                EDIT</a></button></div>
                    </div>
                    <div class="d-flex bd-highlight ">
                        <div class="p-2 flex-grow-1 bd-highlight">User-3 </div>
                        <div class="p-2 bd-highlight"> <button className='btnforedit'>
                            <a onClick={() => navigate('/Userditail')} class="nav-link active" href="/Userditail">
                                EDIT
                                </a>
                        </button>
                        </div>
                    </div>
                    <div class="d-flex bd-highlight ">
                        <div class="p-2 flex-grow-1 bd-highlight">User-4 </div>
                        <div class="p-2 bd-highlight"> <button className='btnforedit'>
                            <a onClick={() => navigate('/Userditail')} class="nav-link active" href="/Userditail">
                                EDIT</a>
                        </button>
                        </div>
                    </div>

                </div>
            </div>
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
    )
}
