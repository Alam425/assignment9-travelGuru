import { useContext } from "react";
import { AuthContext } from "../authProvider/AuthContext";
import ItemCard from "../title/ItemCard";
import Title from "../title/Title"

const AllNaturalHoney = () => {

    const { allProducts } = useContext(AuthContext)

    const allHoney = allProducts.filter(honey => honey.type === "Honey")

    return (
        <div className="py-3">
            <Title title='All Natural Honey' side='View All Items' />
            <div className="grid grid-cols-5 gap-5">
                {allHoney.map(honey => <ItemCard outlineBtn={true} key={honey.id} honey={honey} />)}
            </div>
        </div>
    );
};

export default AllNaturalHoney;