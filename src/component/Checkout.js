import React from 'react'

const checkout = () => {
  return (
    <>



<div class="text-center py-3 fs-4 fw-semibold">FASCO Demo Checkout</div>
<div class="header-line"></div>

<div class="container mt-4">
    <div class="row justify-content-center">

        
        <div class=" col-lg-7 col-md-12 pe-lg-5">

        
            <h5 class="section-title">Contact</h5>

            <div class="d-flex justify-content-end small mb-1">
                Have an account? <a href="#" class="ms-1">Create Account</a>
            </div>

            <input type="email" class="form-control input-box mb-4" placeholder="Email Address"></input>

            
            <h5 class="section-title">Delivery</h5>

            <select class="form-select input-box mb-3">
                <option>Country / Region</option>
            </select>

            <div class="row g-3">
                <div class="col-md-6">
                    <input type="text" class="form-control input-box" placeholder="First Name"></input>
                </div>
                <div class="col-md-6">
                    <input type="text" class="form-control input-box" placeholder="Last Name"></input>
                </div>
            </div>

            <input type="text" class="form-control input-box mt-3" placeholder="Address"></input>

            <div class="row g-3 mt-1">
                <div class="col-md-6">
                    <input type="text" class="form-control input-box" placeholder="City"></input>
                </div>
                <div class="col-md-6">
                    <input type="text" class="form-control input-box" placeholder="Postal Code"></input>
                </div>
            </div>

            <div class="form-check mt-3">
                <input class="form-check-input" type="checkbox"></input>
                <label class="form-check-label">Save this info for future</label>
            </div>

           
            <h5 class="section-title mt-4">Payment</h5>

            <select class="form-select input-box mb-3">
                <option>Credit Card</option>
            </select>

            <input type="text" class="form-control input-box mb-3" placeholder="Card Number"></input>

            <div class="row g-3">
                <div class="col-md-6">
                    <input type="text" class="form-control input-box" placeholder="Expiration Date"></input>
                </div>
                <div class="col-md-6">
                    <input type="text" class="form-control input-box" placeholder="Security Code"></input>
                </div>
            </div>

            <input type="text" class="form-control input-box mt-3" placeholder="Card Holder Name"></input>

            <div class="form-check mt-3">
                <input class="form-check-input" type="checkbox"></input>
                <label class="form-check-label">Save this info for future</label>
            </div>

            <button class="btn btn-dark w-100 py-2 mt-4 pay-btn">Pay Now</button>

            <p class="text-center small mt-4 mb-5">Copyright © 2025 FASCO. All Rights Reserved.</p>

        </div>

        
        <div class="col-lg-5 col-md-12 ps-lg-5 mt-4 mt-lg-0">

            <div class="d-flex align-items-center pb-3 border-bottom  cart ">
                <img src={require('../addcart.png')} ></img>
                <div>
                    <p class="fw-semibold mb-1 px-3" >Mini Dress With Ruffled Straps</p>
                    <p class="text-muted small mb-0 px-3">Red</p>
                </div>
                <span class="ms-auto fw-semibold">$100.00</span>
            </div>

            <div class="input-group my-3">
                <input type="text" class="form-control input-box" placeholder="Discount code"></input>
                <button class="btn btn-dark">Apply</button>
            </div>

            <div class="d-flex justify-content-between mb-1">
                <span>Subtotal</span> <span>$100.00</span>
            </div>

            <div class="d-flex justify-content-between mb-1">
                <span>Shipping</span> <span>$40.00</span>
            </div>

            <div class="d-flex justify-content-between fw-semibold mt-2">
                <span>Total</span> <span>$140.00</span>
            </div>

        </div>

    </div>
</div>




    </>
  )
}

export default checkout