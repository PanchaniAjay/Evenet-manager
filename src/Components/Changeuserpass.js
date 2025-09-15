import React from 'react'
import './Admin.css'
import './Userlist.css'
import './Adminprofile.css'
import './signin.css'
import './Userditail.css'
import './Changeuserpass.css'


export default function Changeuserpass() {
  return (
    <div>
      <div>

<div className='container-flud overx changeuserpass'>
    <div className='row  '>
        <div className='col-sm-6 signining '>
            <img src='https://img.freepik.com/free-vector/geometric-gradient-futuristic-background_23-2149116406.jpg?size=626&ext=jpg' alt='src' />
        </div>
        <div className='col-sm-6 '>
            <div >
                <div className="row justify-content-center ">
                    <div className="col-sm-6 justify-content-center">
                        <div className=" card card-userpassword">
                            <div className="card-header  ">

                               <bold>
                                 Change Password
                                </bold>
                            </div>
                            <div className="card-body">
                                <form>
                                    <div className="form-group padsignform-1">
                                        <input type='password' className="form-control" id="email" aria-describedby="emailHelp" placeholder="Password" />
                                    </div>
                                    <div className="form-group padsignform-1">
                                        <input type="password" className="form-control" id="password" placeholder="New Password" />
                                    </div>
                                    <div className="form-group padsignform-1">
                                        <input type="password" className="form-control" id="password" placeholder="Confrim Password" />
                                    </div>
                                    
                                    <div className='padsignform-1'>

                                        <label >
                                            <input class="form-check-input  " type="checkbox" value=""
                                            />Remember me
                                        </label>
                                    </div>
                                    <div className='padsignform-1'>

                                        <button type="submit" className="btn btn-primary signinbtn-1 ">Change</button>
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




                ``

            </div>
        </div>

    </div>
</div>
</div>
    </div>
  )
}
