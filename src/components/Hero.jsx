export default function Hero() {
    return (
        <section id="hero" className="container py-5 my-lg-4">
            <div className="row">
                <div className="col-12 col-lg-8">
                    <p className="text-uppercase fw-semibold mb-2 text-secondary-custom" style={{ letterSpacing: "2px", fontSize: "0.85rem" }}>
                        Магазин іграшок
                    </p>
                    <h1 className="display-5 fw-bold mb-3">Каталог плюшевих іграшок</h1>
                    <p className="lead text-secondary-custom mb-4">
                        Найбільша плюшева планета у світі. Обирайте улюблених персонажів з популярних ігор та аніме.
                    </p>
                    <a className="btn btn-primary btn-lg px-4" href="#catalog">Обрати товар</a>
                </div>
            </div>
        </section>
    );
}