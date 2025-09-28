


const Section4 = () => {


    return (
        <section className="join-us">
            <div className="join-us__video-wrapper">
                <video 
                    src="" 
                    className="join-us__video"
                    width="960"
                    height="600"
                    poster="/video-placeholder.jpg"
                >

                </video>
                <button className="join-us__video-play-button">
                    Play
                </button>
            </div>
            <div className="join-us__body container">
                <h2 className="join-us__title">Join us</h2>
                <form className="join-us__form">
                    <header className="join-us__form-header">
                        <h3 
                            className="join-us__form-title backdrop-title centered"
                            data-title="Go!"
                        >
                            Start here
                        </h3>
                        <div className="join-us__form-subtitle">
                            fill the form below to start your journey    
                        </div> 
                    </header>
                    <div className="join-us__form-body">
                        <label 
                            className="visually-hidden" 
                            htmlFor="username"
                        >
                            Name
                        </label>
                        <input 
                            name="username"
                            placeholder="Name"
                            className="join-us__form-input input" 
                        />
                        <label 
                            className="visually-hidden" 
                            htmlFor="email"
                        >
                            Email
                        </label>
                        <input 
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="join-us__form-input input" 
                        />
                        <button
                            type="submit" 
                            className="join-us__form-button button transparent"
                        >
                            Subscribe
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Section4