import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

const AuthProvider = ({ children }) => {

    const [allProducts, setAllProducts] = useState([])

    useEffect(() => {
        fetch("/products.json").then(res => res.json()).then(data => setAllProducts(data))
    }, [])

    const authInfo = {
        allProducts
    }

    return (
        <AuthContext value={authInfo}>{children}</AuthContext>
    );
};

export default AuthProvider;