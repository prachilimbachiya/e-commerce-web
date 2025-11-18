import React from 'react'
import { Link } from 'react-router-dom'

const addcart = () => {
  return (
    <>
     <div class="container py-5">
        <h2 class="text-center mb-1">Shopping Cart</h2>
        <p class="text-center small">Home Your Shopping Cart</p>

    
        <div class="row fw-bold border-bottom pb-2 mt-4 d-none d-md-flex">
            <div class="col-md-6">Product</div>
            <div class="col-md-2">Price</div>
            <div class="col-md-2">Quantity</div>
            <div class="col-md-2">Total</div>
        </div>

        
        <div class="row align-items-start py-3 border-bottom">

        
            <div class="col-md-6 d-flex  cart">
                 <img src={require('../addcart.png')} ></img>
                <div className="px-3">
                    <h6 class="fw-bold mb-1">Mini Dress With<br/>Ruffled Straps</h6>
                    <p class="small mb-1">Color:Red</p>
                    <a href="#" class="remove-link">Remove</a>
                </div>
            </div>

        
            <div class="col-md-2 mt-3 mt-md-0">
                <p class="fw-bold">$14.90</p>
            </div>

        
            <div class="col-md-2 mt-3 mt-md-0">
                <div class="quantity-box d-flex align-items-center">
                    <button class="btn btn-outline-dark btn-sm">-</button>
                    <span class="px-3">01</span>
                    <button class="btn btn-outline-dark btn-sm">+</button>
                </div>
            </div>

            
            <div class="col-md-2 mt-3 mt-md-0">
                <p class="fw-bold">$14.90</p>
            </div>
        </div>
        

        
        <div class="d-flex align-items-center mt-3">
            <input type="checkbox" class="form-check-input me-2"></input>
            <label>For $10.00 Please Wrap The Product</label>
        </div>

        
        <div class="row mt-4">
            <div class="col-md-6"></div>
            <div class="col-md-6 text-end">
                <h6>Subtotal <span class="fw-bold">$100.00</span></h6>

                <button class="btn btn-dark mt-3 w-100"><Link to='/Checkout'className='nav-link'>checkout</Link></button>

                <a href="#" class="view-cart mt-2 d-block">View Cart</a>
            </div>
        </div>

    </div>
    </>
  )
}

export default addcart