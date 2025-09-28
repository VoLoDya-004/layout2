


const Section7 = () => {


    return (
        <section className="calculute">
            <div className="calculute__inner">
                <div className="calculute__body">
                    <h2 
                        data-title="BMI"
                        className="calculute__title backdrop-title"
                    >
                        Input your BMI
                    </h2>
                    <div className="calculute__description">
                        <p>
                            Duo graece ponderum ne, ei mel aliquando. Pro te 
                            tamquam nonumes, nam no nemore epicurei
                        </p>
                    </div>
                    <form className="calculute__form">
                        <div className="calculute__form-body">
                            <label 
                                className="visually-hidden" 
                                htmlFor="height"
                            >
                                Height / cm
                            </label>
                            <input 
                                type="number"
                                name="height"
                                placeholder="Height / cm"
                                className="calculute__input input" 
                            />
                            <label 
                                className="visually-hidden" 
                                htmlFor="username"
                            >
                                Weight / kg
                            </label>
                            <input 
                                type="number"
                                name="weight"
                                placeholder=" Weight / kg"
                                className="calculute__input input" 
                            />
                            <label 
                                className="visually-hidden" 
                                htmlFor="age"
                            >
                                Age
                            </label>
                            <input 
                                type="number"
                                name="age"
                                placeholder="Age"
                                className="calculute__input input" 
                            />
                            <label 
                            className="visually-hidden" 
                                htmlFor="gender"
                            >
                            </label>
                            <select 
                                className="calculute__input input"
                                id="gender"
                                required
                            >
                                <option value="" disabled selected>Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                            <label c
                                lassName="visually-hidden" 
                                htmlFor="activity-factor"
                            >
                            </label>
                            <select 
                                className="calculute__input input wide"
                                id="activity-factor"
                                required
                            >
                                <option value="" disabled selected>
                                    Select an activity factor:
                                </option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            className="calculute__button button transparent"
                        >
                            Calculute
                        </button>
                    </form>
                </div>
                <div className="calculute__table-wrapper">
                    <table className="calculute__table">
                        <thead>
                            <tr>
                                <th>BMI</th>
                                <th>Weight status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Below 18.5</td>
                                <td>Underweight</td>
                            </tr>
                            <tr>
                                <td>18.5 - 24.9</td>
                                <td>Healthy</td>
                            </tr>
                            <tr>
                                <td>25.0 - 29.9</td>
                                <td>Overweight</td>
                            </tr>
                            <tr>
                                <td>30.0 - and Above</td>
                                <td>Obese</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan="2">
                                    <b>BMR</b>  Metabolic Rate / <b>BMI</b>  Body Mass Index
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </section>
    )
}

export default Section7