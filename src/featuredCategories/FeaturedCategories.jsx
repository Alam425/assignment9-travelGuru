import { useEffect, useState } from "react";
import Category from "./Category";


const FeaturedCategories = () => {

    const [data, setData] = useState([])
    useEffect(() => {
        fetch('featuredCategories.json').then(res => res.json()).then(dsata => setData(dsata)).catch(er => console.log(er.message))
    }, [])

    return (
        <div className="py-5">
            <p className="text-2xl text-center my-5">Featured Categories</p>
            <div className="flex justify-between items-center">
                {
                    data.map(datta => <Category data={datta} key={datta.id} />)
                }
            </div>
        </div>
    );
};

export default FeaturedCategories;