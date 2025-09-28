


const Footer = () => {


    return (
        <footer className="footer">
            <div className="footer__main">
                <div className="footer__main-inner container">
                    <header className="footer__header">
                        <a href="/" className="footer__logo">
                            <img 
                                src="/logo.png" 
                                alt="Kropp Logo" 
                                className="footer__img" 
                                width="270"
                                height="50"
                                loading="lazy"
                            />
                        </a>
                        <p className="footer__description">
                            please feel free to send us an e-mail at 
                            <a href="mailto:kropp@qodeinteractive.com"> 
                                &nbsp; kropp@qodeinteractive.com &nbsp;
                            </a> 
                            For any additional inquiries
                        </p>
                    </header>
                    <div className="footer__body">
                        <div className="footer__column">
                            <h2 className="footer__column-item">About</h2>
                            <p className="footer__about">
                                Shape up your site with Kropp,
                                a theme especially made for
                                fitness & gym websites.
                            </p>
                        </div>
                        <div className="footer__column">
                            <h2 className="footer__column-item">Working hours</h2>
                            <div className="footer__schedule">
                                Monday - Friday <br />
                                <time datatime="05:30/24:00">05:30 - 24:00</time>
                            </div>
                            <div className="footer__schedule">
                                Weekdays <br />
                                <time datatime="00:00/24:00">00:00 - 24:00</time>
                            </div>
                        </div>
                        <div className="footer__column">
                            <h2 className="footer__column-item">Location</h2>
                            <address className="footer__address">
                                68 Jay Street, Brooklyn, <br />
                                NY 11201, United States
                            </address>
                            <div className="footer__contacts">
                                <ul className="footer__contacts-list">
                                    <li className="footer__contacts-item">
                                        <a 
                                            href="mailto:kropp@qodeinteractive.com" 
                                            className="footer__contacts-link"
                                        >
                                            kropp@qodeinteractive.com
                                        </a>
                                    </li>
                                    <li className="footer__contacts-item">
                                        <a 
                                            href="tel:+17184076400" 
                                            className="footer__contacts-link"
                                        >
                                            + (1) 718 - 407 - 6400
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="footer__column">
                            <h2 className="footer__column-item has-arrow">Start now</h2>
                            <form className="footer__subscribe">
                                <label 
                                    className="visually-hidden" 
                                    htmlFor="subscribe-email"
                                >
                                    Email
                                </label>
                                <input 
                                    type="email"
                                    placeholder="Email"
                                    id="subscribe-email" 
                                    className="footer__subscribe-input input" 
                                />
                                <button 
                                    type="submit"
                                    className="footer__subscribe-button"
                                >
                                    <span className="visually-hidden">Subscribe</span>
                                </button>
                            </form>
                            <div className="footer__soc1als">
                                <ul className="footer__soc1als-list">
                                    <li className="footer__soc1als-item">
                                        <a 
                                            href="" 
                                            target="_blank" 
                                            className="footer__soc1als-link"
                                        >
                                            <img 
                                                src="/tiktok.svg" 
                                                alt="img"
                                                loading="lazy" 
                                            />
                                        </a>
                                    </li>
                                    <li className="footer__soc1als-item">
                                        <a 
                                            href="" 
                                            target="_blank" 
                                            className="footer__soc1als-link"
                                        >
                                            <img 
                                                src="/you-tube.svg" 
                                                alt="img"
                                                loading="lazy" 
                                            />
                                        </a>
                                    </li>
                                    <li className="footer__soc1als-item">
                                        <a 
                                            href="" 
                                            target="_blank" 
                                            className="footer__soc1als-link"
                                        >
                                            <img 
                                                src="/insta.svg" 
                                                alt="img"
                                                loading="lazy" 
                                            />
                                        </a>
                                    </li>
                                    <li className="footer__soc1als-item">
                                        <a 
                                            href="" 
                                            target="_blank" 
                                            className="footer__soc1als-link"
                                        >
                                            <img 
                                                src="/facebook.svg" 
                                                alt="img"
                                                loading="lazy" 
                                            />
                                        </a>
                                    </li>
                                    <li className="footer__soc1als-item">
                                        <a 
                                            href="" 
                                            target="_blank" 
                                            className="footer__soc1als-link"
                                        >
                                            <img 
                                                src="/twitter.svg" 
                                                alt="img"
                                                loading="lazy" 
                                            />
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer__extra">
                <div className="footer__extra-inner container">
                    <div className="footer__copyright">
                        © <time datetime="2022">2022 </time> 
                        Qode Interactive, All Rights Reserved | &nbsp;
                        <a href="/">Privacy Policy</a> | &nbsp;
                        <a href="/">Contact Us</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer