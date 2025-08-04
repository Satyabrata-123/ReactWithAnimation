import React from 'react';
import { NavbarData } from '../data/MockData';
import { CiMenuBurger } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";
import { RiDrinks2Fill } from "react-icons/ri";
import { motion } from 'framer-motion';
const Navbar = () => {
    return (
        <nav className='text-white py-5'>
            <motion.div
        
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{ duration: 2, delay: 0.3 }}
            
            className='container flex justify-between items-center'>
                {/* Logo Section */}
                <div className='flex items-center gap-2 text-3xl font-semibold'>
                    <RiDrinks2Fill />
                    Drinks
                </div>

                {/* Menu section */}
                <div className='hidden md:block'>
                    <ul className='flex items-center gap-4'>
                        {NavbarData.map((item) => (
                            <li key={item.id}>
                                <a href={item.link} className='inline-block text-base py-2 px-3 uppercase'>
                                    {item.title}
                                </a>
                            </li>
                        ))}

                        <button className='text-xl ps-14'>
                            <FaRegUser />
                        </button>
                    </ul>
                </div>

                {/* Mobile menu icon */}
                <div className='md:hidden'>
                    <CiMenuBurger className='text-4xl' />
                </div>
            </motion.div>
        </nav>
    );
};

export default Navbar;