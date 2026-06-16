import { useContext } from "react";
import HeroCarousel from "../../carousel/HeroCarousel";
import CategoryTabs from "../../category tab/CategoryTabs";
import FeaturedCategories from "../../featuredCategories/FeaturedCategories";
import OurBrands from "../../ourbrands/OurBrands";
import TopSellingProducts from "../../topSellingProducts/TopSellingProducts";
import Navbar from "../navbar/Navbar";
import AllNaturalHoney from "../../allNaturalHoney/AllNaturalHoney";

const Home = () => {

    return (
        <section className="relative">
            {/* <BgImg
                children={<Navbar />} imgsrc={recImg}>
            </BgImg> */}
            <Navbar />
            {/* <div className=""> */}
            <CategoryTabs />
            <div className="bg-base-200 px-10">
                <HeroCarousel />
                <FeaturedCategories />
                <TopSellingProducts />
                <OurBrands />
                <AllNaturalHoney />
            </div>
        </section >
    );
};

export default Home;