import { useState } from "react";
import Card from "./Card";
import { products } from "../data/products";

export default function Catalog({ onBuy }) {
    const [query, setQuery] = useState("");

    const filteredProducts = products.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <section id="catalog" className="container py-5">
            <h2 className="section-title mb-3">Каталог</h2>

            <div className="row mb-4">
                <div className="col-12 col-md-6 col-lg-5">
                    <input
                        type="search"
                        className="form-control search-input"
                        placeholder="Пошук іграшки за назвою..."
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <p className="text-secondary-custom small mt-2">
                        Знайдено товарів: {filteredProducts.length}
                    </p>
                </div>
            </div>

            <div className="row g-4">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((item) => (
                        <Card key={item.id} {...item} onBuy={onBuy} />
                    ))
                ) : (
                    <div className="col-12">
                        <p className="text-secondary-custom">
                            За запитом &quot;{query}&quot; товарів не знайдено.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}