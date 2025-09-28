


const Header = () => {


    return (
        <header className="header">
            <a href="/" className="header__logo">
                <img 
                    src="/logo.png" 
                    alt="Kropp Logo" 
                    className="header__img" 
                    width="135"
                    height="25"
                    loading="lazy"
                />
            </a>
            <nav className="header__menu">
                <ul className="header__menu-list">
                    <li className="header__menu-item">
                        <a href="/" className="header__menu-link is-current">Home</a>
                    </li>
                    <li className="header__menu-item">
                        <a href="/" className="header__menu-link">Pages</a>
                    </li>
                    <li className="header__menu-item">
                        <a href="/" className="header__menu-link">Portfolio</a>
                    </li>
                    <li className="header__menu-item">
                        <a href="/" className="header__menu-link">Blog</a>
                    </li>
                    <li className="header__menu-item">
                        <a href="/" className="header__menu-link">Shop</a>
                    </li>
                </ul>
            </nav>
            <div className="header__actions">
                <button className="header__actions-book-btn button">
                    Book now
                </button>
                <button className="header__actions-burger" title="Open menu">
                    <span className="visually-hidden">Open menu</span>
                    <svg 
                        width="23" 
                        height="12" 
                        viewBox="0 0 23 12" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M0.5 1H22.5" stroke="white" stroke-dasharray="22 22"/>
                        <path d="M0.5 1H22.5" stroke="white" stroke-dasharray="22 22"/>
                        <path d="M0.5 6H22.5" stroke="white" stroke-dasharray="22 22"/>
                        <path d="M0.5 6H22.5" stroke="white" stroke-dasharray="22 22"/>
                        <path d="M0.5 11H22.5" stroke="white" stroke-dasharray="22 22"/>
                        <path d="M0.5 11H22.5" stroke="white" stroke-dasharray="22 22"/>
                    </svg>
                </button>
            </div>
        </header>
    )
}

export default Header