import React from 'react'

const footer = () => {
  return (
    <>
      <div class="container pt-5">
        <div class="row align-items-center justify-content-cente">
          <div class="col-md-3 demo d-none d-md-block">
            <img src={require('../fw3.avif')} width={'100%'} ></img>
            
          </div>

          <div class="col-md-6 text-center">
            <div className="foot-content">
              <h1>subscribe to our newsletter</h1>
              <p>Contrary to popular belief, Lorem Ipsum is not simply random text.
                It has roots in a piece of classical Latin literature from 45 BC</p>
            </div>
            <div className="pt-4"><buttton type=" button" class="btn btn-dark shadow-lg ">subscribe now</buttton></div>
          </div>

          <div class="col-md-3 demo d-none d-md-block">
            <img src={require('../fw4.webp')} width={'100%'} ></img>
            
          </div>
        </div>
        </div><hr></hr>


    <div class="container">
      <div class="row">
        <div class="col-md-4 text-center">
          <h4>FASCO</h4>
        </div>

        <div class="col-md-8">
          <ul class="list-inline mb-3 text-md-end">
            <li class="list-inline-item mx-2"><a class="text-decoration-none text-dark" href="">support center</a></li>
            <li  class="list-inline-item mx-2"><a class="text-decoration-none text-dark" href="">invoicing</a></li>
            <li  class="list-inline-item mx-2"><a class="text-decoration-none text-dark" href="">contract</a></li>
            <li  class="list-inline-item mx-2"><a class="text-decoration-none text-dark" href="">careers</a></li>
            <li  class="list-inline-item mx-2"><a class="text-decoration-none text-dark" href="">blog</a></li>
            <li  class="list-inline-item mx-2"><a class="text-decoration-none text-dark" href="">FAQs</a></li>
          </ul>
        </div>
      </div>
    </div>


  <div class="container">
    <div class="row">
      <div class="col-md-12 text-center">
        <p>@copyright @2025 FASCO.all rights reversed</p>
      </div>
    </div>
    </div>
    


      




    </>
  )
}

export default footer