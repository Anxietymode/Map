import React from 'react';
import { NavbarList } from './java.js';
import './Header.css';

function Header(){
  return(
    <div className='Navbar'>
      <h2>Products</h2>
      <div className='nav'>
        {NavbarList.map((link, index)=>{
          return(
            <nav className='nav' key={index}>
              <a href="">{link}</a>
            </nav>
          )
        })}
      </div>
    </div>
  )
}

export default Header