


const Section1 = () => {


    return (
        <section className="banner">
            <div className="banner__body">
                <div className="banner__body-info">
                    New event <br />
                    coming up / <time datatime="06-07">june 7</time>&nbsp;-&nbsp;
                    <time datatime="06-13">13</time>
                </div>
                <h3 className="banner__title">Crossfit</h3>
            </div>
            <div className="banner__pagination">
                <ul className="banner__pagination-list">
                    <li className="banner__pagination-item">
                        <button 
                        type="button" 
                        className="banner__pagination-button"
                    >

                    </button>
                    </li>
                    <li className="banner__pagination-item">
                        <button 
                        type="button" 
                        className="banner__pagination-button"
                    >

                    </button>
                    </li>
                    <li className="banner__pagination-item">
                        <button 
                        type="button" 
                        className="banner__pagination-button is-current"
                    >

                    </button>
                    </li>
                </ul>
            </div>
        </section>
    )
}

export default Section1