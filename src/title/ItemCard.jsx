import { IoCartOutline } from "react-icons/io5";

const ItemCard = ({ honey, outlineBtn, imgBadge, leftBadge, rigthBadge }) => {

    const { image, name, price } = honey
    const beforePrice = Math.ceil(price * 1.15)

    return (
        <div className="text-lg space-y-1 bg-white border border-slate-300 p-3">
            <section className="w-1/2 mx-auto">
                <img src={image} className=" rounded" />
                {/* <img src={image} className="w-full h-52 rounded" /> */}
            </section>
            <p>{name}</p>
            <p className="flex gap-2 items-center font-bold">
                <p className="text-orange-500">${price}</p>
                <p className="text-gray-500 line-through">${beforePrice}</p>
            </p>
            {
                outlineBtn ?
                    <button className='btn w-full btn-outline text-orange-500 hover:text-white hover:bg-orange-500'>
                        <IoCartOutline size={20} />Add to Cart</button> :
                    <button className='btn text-white bg-orange-500 hover:bg-black w-full'>View Details</button>
            }
        </div>
    );
};

export default ItemCard;