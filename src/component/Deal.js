import React from 'react'

const deal = () => {
  return (
    <>
    
    <div class="container pt-5">
        <div class="row">
            <div class=" col-6  col-md-3">
            <h1>filters</h1>
            <div>
                <h5>size:</h5>
            <div class="row">
                <div class=" col-6 col-md-3 ">
                    <div class="card size">s</div>
                </div>
            

            <div class=" col-6 col-md-3 ">
                    <div class="card size">s</div>
                </div>
            

            <div class=" col-6 col-md-3 ">
                    <div class="card size">s</div>
                </div>
            </div>
            
            <div class="row pt-3">
                <div class=" col-6 col-md-3 ">
                    <div class="card size"> xl</div>
                </div>
            </div>  

            </div>

            <div>
                <h5>prices</h5>
                <p>$0-$50</p>
                <p>$50-$100</p>
                <p>$100-$150</p>
                <p>$150-$200</p>
                <p>$300-$400</p>
            </div>

            <div>
                 <h5>Brands</h5>
                 <p>minimog retrolie brook</p>
                 <p>learts vagabond abby</p>

            </div>

            <div className="collection">
                 <h5>Collections</h5>
                <p>all products</p>
                <p>best seller</p>
                <p>new arrivals</p>
                <p>accessories</p>
                </div>

            <div className="tags">
                 <h5>Tags</h5>
                 <p> fashion  hats  sandal belt bags<br/>snacker denim minimog vagabond<br/>sunglasses  beachwear</p>
            </div>
            </div>
            <div class="col-md-9">
                <div class="row pt-3">
                    <div class="col-md-4">
                        <img src={require('../pro1.png')}></img>
                        <div className="product-detail pt-3">
                            <p>Rounded Red Hat</p>
                             <p>$ 8.00</p>

                        </div>
                    </div>
                    
                    <div class="col-md-4">
                        <img src={require('../pro2.png')}></img>
                         <div className="product-detail  pt-3 ">
                            <p>linen-blend shirt</p>
                             <p>$17.00</p>

                        </div>
                    </div>
                    <div class="col-md-4">
                        <img src={require('../pro3.png')}></img>
                         <div className="product-detail  pt-3">
                            <p>long-sleeve coat</p>
                             <p>$ 106.00</p>

                        </div>
                    </div>
                </div>


                 <div class="row pt-3">
                    <div class="col-md-4">
                        <img src={require('../pro9.png')}></img>
                         <div className="product-detail  pt-3">
                            <p>boxy denim hat</p>
                             <p>$ 25.00</p>

                        </div>
                    </div>
                    <div class="col-md-4">
                        <img src={require('../pro4.png')}></img>
                         <div className="product-detail   pt-3">
                            <p>linen plain top</p>
                             <p>$25.00</p>

                        </div>
                    </div>
                    <div class="col-md-4">
                        <img src={require('../pro8.png')}></img>
                         <div className="product-detail  pt-3">
                            <p>oversized t-shirt</p>
                             <p>$ 11.00<strike>$14.00</strike></p>

                        </div>
                    </div>
                </div>


                 <div class="row pt-3">
                    <div class="col-md-4">
                        <img src={require('../pro5.png')}></img>
                         <div className="product-detail  pt-3">
                            <p>polarised sunglasses</p>
                             <p>$18.00<strike>$21.00</strike></p>

                        </div>
                    </div>
                    <div class="col-md-4">
                        <img src={require('../pro6.png')}></img>
                         <div className="product-detail  pt-3">
                            <p>rockstart jacket</p>
                             <p>$ 22.00</p>

                        </div>
                    </div>
                    <div class="col-md-4">
                        <img src={require('../pro7.png')}></img>
                         <div className="product-detail  pt-3">
                            <p>dotted black dress</p>
                             <p>$ 20.00</p>

                        </div>
                    </div>
                </div>


                
            </div>
        </div>


    </div>
    </>
  )
}

export default deal