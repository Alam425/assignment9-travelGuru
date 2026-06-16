import Title from "../title/Title";
import img1 from "../assets/Logo1.png"
import img2 from "../assets/IMAGES/shostiLOGO.png"
import img3 from "../assets/IMAGES/honeyrajLOGO.png"
import img4 from "../assets/IMAGES/khejuri.png"

const OurBrands = () => {
    return (
        <div>
            <Title title={'Our Brands'} side={'SEE ALL'} />
            <div className="flex justify-between items-center gap-5">
                <div className="bg-white rounded-lg px-20 py-5 w-full h-20 outline-1 outline-slate-300 flex items-center">
                    <img src={img1} className="" />
                </div>
                <div className="bg-white rounded-lg px-20 py-5 w-full h-20 outline-1 outline-slate-300 flex items-center">
                    <img src={img2} className="" />
                </div>
                <div className="bg-white rounded-lg px-20 py-5 w-full h-20 outline-1 outline-slate-300 flex items-center">
                    <img src={img3} className="" />
                </div>
                <div className="bg-white rounded-lg px-20 py-5 w-full h-20 outline-1 outline-slate-300 flex items-center">
                    <img src={img4} className="" />
                </div>
            </div>
        </div>
    );
};

export default OurBrands;