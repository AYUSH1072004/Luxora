import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const [isMenu, setIsMenu] = React.useState(false);

    const menuToggle = () => setIsMenu((prev) => !prev);
    const closeMenu = () => setIsMenu(false);

    return (
        <header className="bg-white  top-0 left-0 w-full z-50">
            <nav className="flex justify-between items-center h-16 sm:h-20 px-10">
                {/* Logo */}
                <h2 className="text-2xl font-serif font-semibold select-none">Luxora</h2>

                {/* Menu */}
                <div
                    className={`
            absolute top-0 ${isMenu ? "left-0" : "left-[-100%]"} w-full min-h-[80vh]
            bg-white text-black
            transform transition-all duration-300 ease-in-out
            flex justify-center items-center
            md:static md:min-h-fit md:w-auto md:bg-transparent
          `}
                >
                    <ul
                        className="flex md:flex-row flex-col items-center gap-6 font-serif text-[18px]"
                        onClick={closeMenu}
                    >
                        <li><NavLink to="/" >Home</NavLink></li>
                        <li><NavLink to="/product" >Product</NavLink></li>
                        <li><NavLink to="/feature" >Feature</NavLink></li>
                        <li><NavLink to="/review" >Review</NavLink></li>
                        <li><NavLink to="/about" >About Us</NavLink></li>
                    </ul>
                </div>

                {/* Right Icons */}
                <div className="hidden md:flex items-center gap-6 text-xl">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <i className="fa-solid fa-bag-shopping"></i>
                    <i className="fa-regular fa-user"></i>
                </div>

                {/* Mobile Toggle Button */}
                <div className="text-2xl cursor-pointer z-50 md:hidden">
                    <i
                        className={`${isMenu ? "fa-solid fa-xmark" : "fa-solid fa-bars"}`}
                        onClick={menuToggle}
                    ></i>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
