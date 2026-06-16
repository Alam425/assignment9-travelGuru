import NavItems from "./NavItems";
import logo from '../../assets/Logo1.png'
import { IoSearch } from "react-icons/io5";
import { useState } from "react";
import { Link } from "react-router";

const Navbar = () => {

    const [value, setValue] = useState("")

    return (
        <div className="flex justify-between py-5 px-10 items-center mx-auto">
            <Link to="/">
                <img className="w-28" src={logo} alt="" />
            </Link>
            {/* <IoSearch /><input className="border p-2 rounded-2xl" type="text" name="search" placeholder="🔍 Search Your Destination" id="" /> */}
            <div className="flex items-center rounded bg-gray-100 px-3 focus-within:border focus-within:border-amber-500 ">

                {/* search icon */}
                {/* {!value && <IoSearch className="text-gray-400" />} */}

                {/* seacrh input */}
                <input
                    className="py-3  w-96 outline-none placeholder:text-black"
                    type="text"
                    value={value}
                    onChange={e => setValue(e.target.value)}
                    placeholder="Search in..."
                />
                <IoSearch size={24} />
            </div>
            <NavItems />
        </div>
    );
};

export default Navbar;