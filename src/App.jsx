import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Footer from "./components/Footer";

export default function App() {
    const [cartCount, setCartCount] = useState(0);

    function handleAddToCart() {
        setCartCount((prevCount) => prevCount + 1);
    }

    return (
        <div className="app-container">
            <Header count={cartCount} />
            <main>
                <Hero />
                <Catalog onBuy={handleAddToCart} />
            </main>
            <Footer />
        </div>
    );
}