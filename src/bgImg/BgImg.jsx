
const BgImg = ({ imgsrc, children }) => {
    return (
        <div
            style={{
                width: "100vw",
                minHeight: "100vh",
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7),rgba(0,0,0,0.7)), url(${imgsrc})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
            }}
            className="p-4">
            {children}
        </div>
    );
};

export default BgImg;