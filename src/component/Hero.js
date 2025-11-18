import React, { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { FaStar } from "react-icons/fa6";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero = () => {

  {
    var settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 2,
      slidesToScroll: 1,
    }
  };

  return (
    <>

      <div class="container pt-3">
        <div class="row hed">
          <div class="  col-md-4 demo hed1 ">

            <img src={require('../bg1.png')} ></img>

          </div>

          <div class=" col-md-4 ">
            <div class="row demo  ">
              <img src={require('../girls.png')} width={'100%'} ></img>
            </div>


            <div class="row">
              <p class="text">ultimate <br /><span>sale</span></p>
              <p class="p">new collection</p>
              <div class="mt-1"><button type="button" class="btn btn-dark">shop now</button></div>

            </div>

            <div class="row mt-2  demo">
              <img src={require('../girl2.png')} width={'100%'}></img>
            </div>

          </div>

          <div class="  col-6 col-md-4 demo hed1 ">
            <img src={require('../bg2.png')} ></img>
          </div>
        </div>
      </div>


      <div class="container pt-5">
        <h1 class="h1">new arrivals</h1>
        <p class="p1">Contrary to popular belief, Lorem Ipsum is not simply random text. <br />It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.</p>

        <Row className='justify-content-center'>
          <Col xs="auto"> <button type="button" class="btn btn-light">men's fashion</button></Col>
          <Col xs="auto"><button type="button" class="btn btn-dark">women's fashion</button></Col>
          <Col xs="auto"><button type="button" class="btn btn-light">women accessories</button></Col>
          <Col xs="auto"><button type="button" class="btn btn-light">men accessories</button></Col>
          <Col xs="auto"><button type="button" class="btn btn-light">discount deals</button></Col>

        </Row>


        <div class="row pt-5 g-4">
          <div class="col-md-4  ">
            <div class="card border-0 demo1 ">
              <div class="card-body cd  ">
                <img src={require('../shine drees.png')} width={'100%'} ></img>
                <div className='d-flex align-items-start justify-content-between'>
                  <p className="ph">shiny dress<br />
                    <span>AI karam</span></p>
                  <div>
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                  </div>
                </div>
                <div className='d-flex align-items-start justify-content-between'>
                  <p>(4.ik) customer reviews <br />
                    <span className="p2">$95.50</span></p>

                  <div>
                    <p className="p-red">almost sold out</p>
                  </div>
                </div>


              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card border-0">
              <div class="card-body cd">
                <img src={require('../longdress.png')} width={'100%'}></img>

                <div className='d-flex align-items-start justify-content-between'>
                  <p className="ph">long dress<br />
                    <span>AI karam</span></p>
                  <div>
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                  </div>
                </div>

                <div className='d-flex align-items-start justify-content-between'>
                  <p>(4.ik) customer reviews <br />
                    <span className="p2">$95.50</span></p>

                  <div>
                    <p className="p-red">almost sold out</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card  border-0">
              <div class="card-body  cd">
                <div className='test'>
                  <img src={require('../fullsweter.png')} width={'100%'}></img>
                </div>


                <div className='d-flex align-items-start justify-content-between'>
                  <p className="ph">full sweater<br />
                    <span>AI karam</span></p>

                  <div>
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                  </div>
                </div>
                <div className='d-flex align-items-start justify-content-between'>
                  <p>(4.ik) customer reviews <br />
                    <span className="p2">$95.50</span></p>

                  <div>
                    <p className="p-red">almost sold out</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card  border-0">
              <div class="card-body cd">
                <img src={require('../whitedress.png')} width={'100%'} ></img>
                <div className='d-flex align-items-start justify-content-between'>
                  <p className="ph">white dress<br />
                    <span>AI karam</span></p>
                  <div>
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                  </div>
                </div>
                <div className='d-flex align-items-start justify-content-between'>
                  <p>(4.ik) customer reviews <br />
                    <span className="p2">$95.50</span></p>

                  <div>
                    <p className="p-red">almost sold out</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card  border-0">
              <div class="card-body  cd">

                <img src={require('../colorfulldress.png')} width={'100%'} ></img>


                <div className='d-flex align-items-start justify-content-between'>
                  <p className="ph">colorfull dress<br />
                    <span>AI karam</span></p>
                  <div>
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                  </div>
                </div>
                <div className='d-flex align-items-start justify-content-between'>
                  <p>(4.ik) customer reviews <br />
                    <span className="p2">$95.50</span></p>

                  <div>
                    <p className="p-red">almost sold out</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card  border-0">
              <div class="card-body  cd">
                <img src={require('../shirt.png')} width={'100%'} ></img>
                <div className='d-flex align-items-start justify-content-between'>
                  <p className="ph">white shirt<br />
                    <span>AI karam</span></p>
                  <div>
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                    <FaStar className='icon_star' />
                  </div>
                </div>
                <div className='d-flex align-items-start justify-content-between'>
                  <p>(4.ik) customer reviews <br />
                    <span className="p2">$95.50</span></p>

                  <div>
                    <p className="p-red">almost sold out</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
        <div className='text-center my-5'>
          <button className='btn btn-dark'>View More</button>
        </div>
      </div>


      <div className='loop loop1'>
        <div class="container">
          <div class="row">
            <div class="col-md-5 ">
              <div >
                <h1 >deals of the month</h1>
                The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also
              </div>

              <div>
                <button type="button" class="btn btn-dark mt-3">buy now</button>
              </div>

              <div class="pt-5 ">
                <h3>hurry,before it's tool late!</h3>
              </div>


              <div class="row">
                <div class="col-6 col-sm-3 col-md-6 col-xl-3">
                  <div class="card  time">02</div>
                  <div className="time1">days</div>
                </div>
                <div class="col-6 col-sm-3 col-md-6 col-xl-3">
                  <div class="card  time">06</div>
                  <div className="time1">hr</div>
                </div>
                <div class="col-6 col-sm-3 col-md-6 col-xl-3">
                  <div class="card  time">05</div>
                  <div className="time1">mins</div>
                </div>
                <div class="col-6 col-sm-3 col-md-6 col-xl-3">
                  <div class="card  time">30 </div>
                  <div className="time1">sec</div>
                </div>
              </div>

            </div>
            <div class="col-md-7">
              <Slider {...settings}>
                <div className='px-2'>
                  <img src={require('../sld1.png')} width={'100%'}></img>
                </div>
                <div className='px-2'>
                  <img src={require('../sld2.png')} width={'100%'}></img>
                </div>
                <div className='px-2'>
                  <img src={require('../agirl.png')} width={'100%'}></img>
                </div>
                <div className='px-2'>
                  <img src={require('../sld2.png')} width={'100%'}></img>
                </div>
                <div className='px-2'>
                  <img src={require('../sld3.png')} width={'100%'}></img>
                </div>
                <div className='px-2'>
                  <img src={require('../sld4.png')} width={'100%'}></img>
                </div>
              </Slider>


            </div>



          </div>
        </div>
      </div>

    </>
  )
}

export default Hero