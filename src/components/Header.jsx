export default function Header({ count }) {
    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark site-navbar sticky-top border-bottom">
                <div className="container">
                    <a className="navbar-brand logo-text" href="#">Plush IT</a>
                    
                    <div className="d-flex align-items-center gap-3 ms-auto">
                        <ul className="navbar-nav d-none d-sm-flex flex-row gap-3">
                            <li className="nav-item">
                                <a className="nav-link" href="#catalog">Каталог</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#hero">Про нас</a>
                            </li>
                        </ul>

                        <button type="button" className="btn btn-primary d-flex align-items-center gap-2">
                            <span>Кошик:</span>
                            <span className="badge bg-light text-dark rounded-pill">{count}</span>
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
}