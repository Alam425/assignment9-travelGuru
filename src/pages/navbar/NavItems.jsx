import { NavLink } from "react-router";

const NavItems = ({ vertical }) => {
    return (
        <>

            <div className={`text-white space-x-2 font-serif text-lg ${vertical ? "grid grid-cols-1 space-y-1.5" : ""}}`}>
                <NavLink>News</NavLink>
                <NavLink>Destination</NavLink>
                <NavLink>Blog</NavLink>
                <NavLink>Contact</NavLink>
            </div>
        </>
    );
};

export default NavItems;