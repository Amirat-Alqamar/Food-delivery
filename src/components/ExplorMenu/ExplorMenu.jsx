import React from 'react';
import './ExplorMenu.css';
import { menu_list } from '../../assets/assets';

function ExplorMenu({category,setCategory}) {
    return (
        <div className='explor-menu' id='explor-menu'>
            <h1>Explor our menu</h1>
            <p className='explor-menu-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam sequi labore asperiores magni porro eveniet impedit nostrum beatae, vel amet?</p>
            <div className="explor-menu-list">
                {menu_list.map((item,index)=>{
                    return (
                        <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="explore-menu-list-item">
                            <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                            <p>{item.menu_name}</p>
                        </div>
                        
                    )
                })}
            </div>
            <hr />

        </div>
    );
}

export default ExplorMenu;