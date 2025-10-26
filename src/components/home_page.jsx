import "../App.css";
import { Link } from 'react-router-dom';
import icon_1 from "../assests/icons/calender-icon.svg";
import icon_2 from "../assests/icons/news-icon.svg";
import icon_4 from "../assests/icons/icon_4.png";
import facebook_icon from "../assests/icons/facebook.svg";
import twitter_icon from "../assests/icons/twitter.svg";
import instagram_icon from "../assests/icons/instagram.svg";

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>ABC School</h1>
          <p>Excellence in Education, Nurturing Future Leaders</p>
          <div className="button-section">
            <Link to="/admission" className="button">Apply Now</Link>
            <Link to="/about" className="button secondary">Learn more</Link>
          </div>
        </div>
      </section>

      <section className="feature-tab">
        <h1>Why Choose ABC School?</h1>
        <p>
          We provide a nurturing environment where students can thrive academically, socially, and spiritually.
        </p>
        <div className="feature-content">
          <div className="feature-box">
            <div className="icon">
              <img src={icon_1} alt="Upcoming Events Icon" />
            </div>
            <h2>Upcoming Events</h2>
            <p>
              Stay up-to-date with our school calendar, including parent-teacher conferences, sports events, and holidays.
            </p>
          </div>
          <div className="feature-box">
            <div className="icon">
              <img src={icon_2} alt="Latest News Icon" />
            </div>
            <h2>Latest News</h2>
            <p>
              Read about the latest achievements of our students and faculty, and get information about upcoming initiatives.
            </p>
          </div>
          <div className="feature-box">
            <div className="icon">
              <img src={icon_4} alt="Testimonials Icon" />
            </div>
            <h2>Testimonials</h2>
            <p>
              Hear from students, parents, and alumni about their experiences at ABC School.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <div className="upper-portion">
          <h3><Link to="/about">About us</Link></h3>
          <h3><Link to="/admission">Admission</Link></h3>
        </div>
        <div className="middle-portion" aria-label="Social media links">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <img src={facebook_icon} alt="Facebook" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <img src={twitter_icon} alt="Twitter" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <img src={instagram_icon} alt="Instagram" />
          </a>
        </div>
        <div className="lower-portion">
          <p>© 2025 ABC School. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}