import Navbar from "../navbar/Navbar";
import recImg from '../../../public/Rectangle1.png'
import BgImg from "../../bgImg/BgImg";

const Home = () => {

    return (
        <section>
            <BgImg
                children={<Navbar />} imgsrc={recImg}>
            </BgImg>
        </section >
    );
};

export default Home;