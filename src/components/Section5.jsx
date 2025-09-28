


const Section5 = () => {


    return (
        <section className="location">
            <img 
                src="/map.jpg" 
                alt="img" 
                className="location__map-image" 
                loading="lazy"
                width="960"
                height="600"
            />
            <div className="location__body">
                <h2 
                    className="location__title backdrop-title centered"
                    data-title= "Look"
                >
                    Find us near you
                </h2>
                <div className="location__description">
                    Nec suas signiferumque id. An eum labore commodo principes. 
                    Usu diam noluisse cu, nam adipisci
                </div>
                <a 
                    href="/" 
                    className="location__button button transparent"
                >
                    View more
                </a>
            </div>
        </section>
    )
}

export default Section5