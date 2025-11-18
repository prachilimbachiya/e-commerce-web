import React from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const navbar = () => {
    return (
        <>

            {/* <nav class="navbar navbar-expand-lg">
                <div class="container-fluid">
                    <a class="navbar-brand" href="#">FASCO</a>


                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>


                    <div class="collapse navbar-collapse justify-content-center" id="navbarNav">
                        <ul class="navbar-nav mb-2 mb-lg-0">
                            <li class="nav-item"><a class="nav-link" href="#">Home</a></li>
                            <li class="nav-item"><a class="nav-link" href="#">Deals</a></li>
                            <li class="nav-item"><a class="nav-link" href="#">New Arrivals</a></li>
                            <li class="nav-item"><a class="nav-link" href="#">Packages</a></li>
                            <li class="nav-item"><a class="nav-link" href="#">Sign in</a></li>
                        </ul>
                    </div>


                    <a href="#" class="btn btn-dark btn-signup">Sign Up</a>
                </div>
            </nav> */}

            <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand href="#home">FASCO</Navbar.Brand>
                    <div className='order-last'>
                        <Button variant='dark'>SignUp</Button>
                        <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    </div>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="mx-auto">
                            <Link to='/'className='nav-link'>Home</Link>
                            <Link to='/Deal'className='nav-link'>deals</Link>
                             <Link to='/About'className='nav-link'>new arrivals</Link>
                           
                            <li class="nav-item"><a class="nav-link" href="#">Packages</a></li>
                            <li class="nav-item"><a class="nav-link" href="#">Sign in</a></li>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

        </>
    );
}

export default navbar