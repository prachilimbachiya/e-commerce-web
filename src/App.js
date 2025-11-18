import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './component/navbar';
import Hero from './component/Hero';
import Deal from './component/Deal';
import Footer from './component/footer';
import About from './component/About';
import Addcart from './component/Addcart';
import Checkout from './component/Checkout';
import { Route, Routes } from 'react-router-dom';


function App() {
  return (
    <>
      <Navbar/>
      <Routes>
            <Route path='/' element={<Hero/>}></Route>
            <Route path='/About' element={<About/>}></Route>
            <Route path='/Deal' element={<Deal/>}></Route>
            <Route path='/Addcart' element={<Addcart/>}></Route>
            <Route path='/Checkout' element={<Checkout/>}></Route> 
      </Routes>
      <Footer/>

</>
      
      );




}

      export default App;
