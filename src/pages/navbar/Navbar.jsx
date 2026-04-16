import NavItems from "./NavItems";
import logo from '../../assets/logo.png'

const Navbar = () => {
    return (
        <div className="flex justify-between py-5 px-2 items-center">
            <img className="w-24 invert" src={logo} alt="" />
            <input className="text-white border p-2 rounded-2xl" type="text" name="search" placeholder="🔍 Search Your Destination" id="" />
            <NavItems />
            <button className="btn btn-warning">LogIn</button>
        </div>
    );
};

export default Navbar;