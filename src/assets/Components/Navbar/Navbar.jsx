import React from 'react';
import logoImg from '../../pic/logo.png'
import dollarImg from '../../pic/dollar-1.png'
const Navbar = ({availableBalance}) => {
    return (
        <div>
            <div className="navbar max-w-[1200px] mx-auto">
                <div className="flex-1">
                    <a className="text-xl">
                        <img className="w-15 h-15" src={logoImg} alt="" />
                    </a>
                </div>
                <div className="flex items-center">
                    <span className='mr-1'>{availableBalance}</span>
                    <span className='mr-1'>coin</span>
                    <img src={dollarImg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Navbar;