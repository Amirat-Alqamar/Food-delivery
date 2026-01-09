import React, { useState } from 'react';
import './Header.css';
function Header(props) {

    
    return (
        <div className='header'>
            <div className="header-contents">
               <h2>Order your favourite food here</h2> 
               <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur perferendis quos harum at dolores minima consectetur reiciendis fugit doloremque optio!</p>
                <button>View Menu</button>

            </div>

        </div>
    );
}

export default Header;