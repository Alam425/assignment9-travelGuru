import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { IoMdPerson } from "react-icons/io";
import { LuTableOfContents } from "react-icons/lu";
import { TbCurrentLocation } from "react-icons/tb";
import { NavLink } from "react-router";

const NavItems = () => {

    const iconsClass = "mx-auto"

    const handleLogin = () => {
        console.log("now")
    }

    return (
        <>
            <div className={`space-x-4 flex items-center`}>
                <NavLink>
                    <TbCurrentLocation className={iconsClass} size={24} />
                    <p>Track Order</p>
                </NavLink>
                <NavLink>
                    <IoMdPerson className={iconsClass} size={24} />
                    <p>Sign In</p>
                </NavLink>
                <NavLink>
                    <FaHeart className={iconsClass} size={24} />
                    <p>Wishlist</p>
                </NavLink>
                <NavLink className='relative'>
                    <FaShoppingCart className={iconsClass} size={24} />
                    <p>Cart</p>
                    <span className="absolute -top-1 -right-2 w-5 h-4 rounded-4xl mx-auto my-auto text-center text-white text-xs bg-amber-400">d</span>
                </NavLink>
                <NavLink>
                    <LuTableOfContents className={iconsClass} size={24} />
                    <p>More</p>
                </NavLink>
            </div>
        </>
    );
};

export default NavItems;