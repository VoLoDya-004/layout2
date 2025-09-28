


const Section2 = () => {
    

    return (
        <section className="motivation">
            <ul className="motivation__list">
                <li className="motivation__item">
                    <div className="motivation__card container">
                        <div className="motivation__card-body">
                            <h3 
                                className="motivation__card-title backdrop-title"
                                data-title="Strong"
                            >
                                Be you, just stronger! <br />
                                Power is in you
                            </h3>
                            <div className="motivation__card-description">
                                <p style={{margin: 0}}>
                                    Unum solum justo ex ius. Pro cu probo laboramus eius insolens euripidis te eos, ut agam tota.
                                </p>
                            </div>
                            <a className="motivation__card-button button transparent" href="/">
                                View more
                            </a>
                        </div>
                        <img 
                            src="motivation1.jpg" 
                            alt="img" 
                            className="motivation__card-image" 
                            loading="lazy"
                            width="518"
                            height="760"
                        />
                    </div>
                </li>
            </ul>
            <ul className="motivation__list">
                <li className="motivation__item">
                    <div className="motivation__card container">
                        <div className="motivation__card-body">
                            <h3 
                                className="motivation__card-title backdrop-title"
                                data-title="Start"
                            >
                                Today is the best <br />
                                day to start!
                            </h3>
                            <div className="motivation__card-description">
                                <p style={{margin: 0}}>
                                    Sed abhorreant constituam consectetuer eu. At mei clita deserunt, his movet molestie nemore.
                                </p>
                            </div>
                            <a className="motivation__card-button button transparent" href="/">
                                View more
                            </a>
                        </div>
                        <img 
                            src="/motivation2.jpg" 
                            alt="img" 
                            className="motivation__card-image" 
                            loading="lazy"
                            width="518"
                            height="760"
                        />
                    </div>
                </li>
            </ul>
        </section>
    )
}

export default Section2