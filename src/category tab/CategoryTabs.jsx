import { IoIosArrowDown } from "react-icons/io";
import { NavLink } from "react-router";
import "./catTab.css"

const CategoryTabs = () => {
    return (
        <div className="flex sticky z-10 top-0  gap-8 bg-black text-white py-3 px-10 catTab">
            <NavLink>Oil & Ghee</NavLink>
            <NavLink className="flex items-center gap-2">Honey<IoIosArrowDown /></NavLink>
            <NavLink className="flex items-center gap-2">Dates <IoIosArrowDown /></NavLink>
            <NavLink className="flex items-center gap-2">Spices <IoIosArrowDown /></NavLink>
            <NavLink className="flex items-center gap-2">Nuts & Seeds <IoIosArrowDown /></NavLink>
            <NavLink className="flex items-center gap-2">Beverage <IoIosArrowDown /></NavLink>
            <NavLink>Rice</NavLink>
            <NavLink className="flex items-center gap-2">Flours & Lentils <IoIosArrowDown /></NavLink>
            <NavLink>Certified</NavLink>
            <NavLink>Pickle</NavLink>
        </div>
    );
};

export default CategoryTabs;