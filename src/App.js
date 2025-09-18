import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import React from 'react';
import Home from './components/home/Home';
import Footer from './components/footer/Footer';
import ProductCard from './components/product-card/ProductCard';
import ProductList from './components/productlist/Productlist';

function App() {
  return (
    <div>
      <Header/>
      <Home/>
      <ProductCard/>
      <ProductList/>
      <Footer/>
    </div>
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
  );
}

export default App;
