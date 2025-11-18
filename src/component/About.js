import React, { useEffect, useRef, useState } from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom';
import { MdStarRate } from "react-icons/md";
import { MdOutlineStarOutline } from "react-icons/md";


const About = () => {

  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);
  let sliderRef1 = useRef(null);
  let sliderRef2 = useRef(null);

  useEffect(() => {
    setNav1(sliderRef1);
    setNav2(sliderRef2);
  }, []);

  return (

    <>
      <div class="container">
        <div class="row">
          <div class="col-md-6">
            {/* <div class="row">
              <div class="col-md-3">
                <div className="slider-container">
                  <Slider {...settings}>
                    <div>
                      <h3>1</h3>
                    </div>
                    <div>
                      <h3>2</h3>
                    </div>
                    <div>
                      <h3>3</h3>
                    </div>
                    <div>
                      <h3>4</h3>
                    </div>
                    <div>
                      <h3>5</h3>
                    </div>
                    <div>
                      <h3>6</h3>
                    </div>
                  </Slider>
                </div>
              </div>

              <div class="col-md-9">
                <Slider {...setting}>
                  <div>
                    <img src={require('../agirl.png')} width={'100%'} ></img>
                  </div>
                  <div>
                    <img src={require('../agirl.png')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../agirl.png')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../agirl.png')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../agirl.png')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../agirl.png')} width={'100%'} ></img>

                  </div>
                </Slider>
              </div> */}

            <div className='row'>
              <div className='col-3'>
                <Slider
                  asNavFor={nav1}
                  ref={slider => (sliderRef2 = slider)}
                  slidesToShow={3}
                  swipeToSlide={true}
                  focusOnSelect={true}
                  vertical={true}
                >
                  <div>
                    <img src={require('../model1.jpg')} width={'100%'} ></img>
                  </div>
                  <div>
                    <img src={require('../model2.jpg')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../model3.jpg')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../model4.jpg')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../model7.jpg')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../model6.jpg')} width={'100%'} ></img>

                  </div>
                </Slider>
              </div>
              <div className='col-9'>
                <Slider asNavFor={nav2} ref={slider => (sliderRef1 = slider)}>
                  <div>
                    <img src={require('../model1.jpg')} width={'100%'} ></img>
                  </div>
                  <div>
                    <img src={require('../model2.jpg')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../model3.jpg')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../model4.jpg')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../model7.jpg')} width={'100%'} ></img>

                  </div>
                  <div>
                    <img src={require('../model6.jpg')} width={'100%'} ></img>

                  </div>
                </Slider>
              </div>

            </div>
          </div>



          <div class="col-12 col-md-6 product-details">


            <h6 class="brand pt-3">FASCO</h6>
            <h2 class="product-title">Denim Jacket</h2>


            <div class="rating-row mt-2">
              <div>
                <MdStarRate />
                <MdStarRate />
                <MdStarRate />
                <MdStarRate />
                <MdOutlineStarOutline />
              </div>
              <small>(3)</small>
            </div>


            <div class="price-row">
              <h3 class="price pt-3">$39.00</h3>
              <span class="old-price">$59.00</span>
              <span class="discount">SAVE 33%</span>
            </div>


            <p class="info-line">👁️ 24 people are viewing this right now</p>

            <div className="timer_div d-inline-flex">
              <div className="timer-box d-flex align-items-center justify-content-between">
                <span className="label">Hurry up! Sale ends in:</span>
                <div>
                  <span className="time">00</span> :
                  <span className="time">05</span> :
                  <span className="time">59</span> :
                  <span className="time">47</span>
                </div>
              </div>
            </div>



            <p class="stock-text">Only 9 item(s) left in stock!</p>
            <div class="progress stock-bar">
              <div class="progress-bar"></div>
            </div>


            <h6 class="section-title">Size: M</h6>
            <div class="size-box">
              <button class="size-btn">M</button>
              <button class="size-btn">L</button>
              <button class="size-btn">XL</button>
              <button class="size-btn">XXL</button>
            </div>


            <h6 class="section-title">Color: Blue</h6>
            <div class="color-box">
              <div class="color-circle blue"></div>
              <div class="color-circle black"></div>
              <div class="color-circle pink"></div>
            </div>


            <div class="cart-row">
              <div class="qty-box">
                <button class="qty-btn">−</button>
                <input type="text" class="qty-input" value="1"></input>
                <button class="qty-btn">+</button>
              </div>

              <button class="btn btn-dark add-cart-btn"><Link to='/Addcart' className='nav-link'>Add to cart</Link></button>
            </div>


            <div class="link-row">
              <span>⇆ Compare</span>
              <span>❓ Ask a question</span>
              <span>🔗 Share</span>
            </div>


            <p class="delivery">🚚 <strong>Estimated Delivery:</strong> Jul 30 - Aug 03</p>
            <p class="shipping">📦 <strong>Free Shipping:</strong> On all orders over $75</p>


            <div class="secure-box">

              <p class="secure-text">Guarantee safe & secure checkout</p>
            </div>

          </div>


        </div>
      </div>

    </>

  )
}

export default About