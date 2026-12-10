export default function Card({ title, text, price, image, onBuy }) {
    
    const cleanPath = image.startsWith('/') ? image.slice(1) : image;
    const fullImageUrl = `${import.meta.env.BASE_URL}${cleanPath}`;

    return (
        <div className="col-12 col-md-6 col-lg-4">
            <article className="card h-100 product-card shadow-sm">
                <div className="card-img-wrap d-flex justify-content-center align-items-center p-3">
                    <img src={fullImageUrl} className="card-img-top img-fluid" alt={title} />
                </div>
                <div className="card-body d-flex flex-column">
                    <h3 className="card-title h4">{title}</h3>
                    <p className="card-text text-secondary-custom small mb-4" style={{ whiteSpace: "pre-line" }}>
                        {text}
                    </p>
                    <div className="mt-auto d-flex justify-content-between align-items-center pt-3 border-top border-secondary-subtle">
                        <span className="fs-4 fw-bold text-accent">{price} грн</span>
                        <button type="button" className="btn btn-primary" onClick={onBuy}>
                            Купити
                        </button>
                    </div>
                </div>
            </article>
        </div>
    );
}