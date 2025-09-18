import logo from '../images/logo.png';
import React from 'react';
 import './Header.css';

function Header() {
    return ( 
        <div>
         <header className='amazon-header'>
         <div> <img src={logo} height={80} width={100}></img></div> 
         <div className="logo"></div>
        <input className="search-bar" type="text" placeholder="Search..." />
        <div className="nav-items">
        <span>Sign In</span>
        <span>Orders</span>
        <span>Accounts&Lists</span>
        <span>Cart</span>
       
        </div>
        </header>
        </div>
     );
}

export default Header;
