import React, { useEffect, useState } from 'react'
import './Home.css'

function Home() {

  // const [value , newvalue ]  = useState(5)

  // const countt=1;
  // const neww=0
  // const addvalue =() =>{
  //   // console.log(value);
  //   if(value>=20){
  //     newvalue(value)

  //   }
  //   else{
  //     newvalue(value+1)

  //   }
    
  //   // console.log(newvalue);
  // }
  // const remove =() =>{
  //   if(value===0 && value<=0){
  //     newvalue(value)
  //   }
  //   else{

  //     newvalue(value-1)
  //   }
  // }
  const [count , setCount ]  = useState(0)

  // useEffect(()=>{
  //   setTimeout(() => {
  //     setCount((count)=>(count+1))
  //   }, 1000);
  // },[count])


  // console.log(count)

  return (
    <>
    {/* <div className='fortesting'>
    <p>YOUR NUMBER IS : {value}</p>
    <button onClick={addvalue}>ADD </button>
    <br/>
    <button onClick={remove}>DELET</button>

    </div> */}
    <div className='homebg'>


    <img src='https://jthemes.net/themes/html/harmony-event/assets/images/event/2.event-grid.jpg' alt='party'/>
      <div className='container'>
        <div className='row'>
          <div className='col-sm-6'>

            <h1 className='hometitle'>ONE STOP EVENT PLANER </h1>
            <p className='homeptext'>Ullamco ex enim aliqua tempor tempor aliquip.Dolor cillum deserunt proident aliqua
              laborum consectetur laboris minim sunt deserunt elit ullamco.Ad do proident enim esse dolor ex esse ea.
              Qui culpa proident duis pariatur aliquip aliqua nisi occaecat labore aliquip mollit. Est voluptate qui
              deserunt esse sint mollit Lorem ipsum quis sint est. Consectetur mollit

            </p>
            <p className='homeptext'>Nulla enim in sint velit voluptate do fugiat ullamco.</p>
            <div class="input-group mb-3">
              <input type="text" class="form-control bgemail" placeholder="Your Email address" aria-label="Recipient's username" aria-describedby="basic-addon2" />
              <span class="input-group-text getbg" id="basic-addon2">Get Started</span>
            </div>
            <p className='useinfotext'>16000+ people Deserunt id nulla enim mollit consequat.</p>
          </div>
          <div className='col-sm-6'>

          </div>
        </div>

      </div>
      </div>

    </>
  )
}

export default Home
