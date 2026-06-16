import { Link } from "react-router";
import './category.css'

const Category = ({ data }) => {
    return (
        <Link className="cat text-center font-semibold">
            <div className="w-32 h-32">
                <img src={data.image} className="rounded-3xl" alt="" />
            </div>
            <p>{data.name}</p>
        </Link>
    );
};

export default Category;