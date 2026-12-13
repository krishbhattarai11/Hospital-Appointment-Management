
import { Link } from "react-router-dom";

export default function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">
                <p className="hero-tag">YOUR HEALTH, OUR PRIORITY</p>

                <h1>
                    Quality Healthcare <br />
                    Made Simple.
                </h1>

                <p className="hero-description">
                    Find experienced doctors and book your
                    hospital appointments easily. Your health
                    deserves the best care.
                </p>

                <div className="hero-buttons">
                    <Link to="/doctors" className="primary-btn">
                        Find a Doctor
                    </Link>

                    <Link to="/register" className="secondary-btn">
                        Get Started
                    </Link>
                </div>
            </div>

            <div className="hero-image">
                <img
                    src="/src/assests/hero.jpg"
                    alt="Doctor in a hospital"
                />
            </div>

        </section>
    );
}
