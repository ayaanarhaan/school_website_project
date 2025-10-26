import React from "react";
import "../App.css";
import { Link } from 'react-router';

import facebook_icon from "../assests/icons/facebook.svg";
import twitter_icon from "../assests/icons/twitter.svg";
import instagram_icon from "../assests/icons/instagram.svg";
import teacher_1 from "../assests/images/teacher_img_1.webp";
import teacher_2 from "../assests/images/teacher_img_2.avif";
import teacher_3 from "../assests/images/teacher_img_3.webp";
import teacher_4 from "../assests/images/teacher_img_4.jpg";


export default function About_page() {
  return (
    <>
      <section className="about-hero">
        <h1>Discover Our Story</h1>
        <p>
          Learn more about our mission, vision, and the dedicated team that
          makes our school a <br /> special place.
        </p>
      </section>
      <section className="mission main-box">
        <h2>Our Mission</h2>
        <p>
          To provide a nurturing and challenging learning environment that
          fosters intellectual curiosity, creativity, and a lifelong love of
          learning. We are dedicated to developing well-rounded individuals who
          are prepared to contribute positively to a global society.
        </p>
      </section>
      <section className="vision main-box ">
        <h2>Our Vision</h2>
        <p>
          To be a leading educational institution recognized for our commitment
          to academic excellence, innovation, and the holistic development of
          each student. We aspire to create a community of learners who are
          compassionate, resilient, and ready to meet the challenges of the
          future.
        </p>
      </section>
      <section className="history main-box">
        <h2>Our History</h2>
        <div className="main-content">
          <h3>Founded in 1952</h3>
          <p>
            Our school was founded with the vision of creating an inclusive
            space for quality education. From a single building, we have grown
            into a vibrant campus, consistently adapting to the needs of our
            students and the evolving landscape of education.
          </p>
          <p>
            Over the decades, we've celebrated numerous milestones, from
            academic achievements to the expansion of our arts and sports
            programs. Our history is a testament to the enduring spirit of our
            community and our unwavering commitment to student success.
          </p>
        </div>
      </section>
      <section className="team">
        <h2>Meet Our Team</h2>
        <div className="main-teachers">
          <div className="teacher-item">
            <img alt="Portrait of Jane Doe" src={teacher_1} />
            <h3>Jane Doe</h3>
            <p style={{color:"grey"}}>Principal</p>
            <p>
              "Guiding our school with a passion for excellence and a commitment
              to every student's success."
            </p>
          </div>
          <div className="teacher-item">
            <img alt="Portrait of John Smith" src={teacher_2} />
            <h3>John Smith</h3>
            <p style={{color:"grey"}}>Head of Science</p>
            <p>
              "Inspiring the next generation of innovators and critical thinkers
              through the wonders of science."
            </p>
          </div>
          <div className="teacher-item">
            <img alt="Portrait of Emily Johnson" src={teacher_3} />
            <h3>Emily Johnson</h3>
            <p style={{color:"grey"}}>Arts &amp; Music Teacher</p>
            <p>
              "Fostering creativity and self-expression through the universal
              language of art and music."
            </p>
          </div>
          <div className="teacher-item">
            <img alt="Portrait of Michael Brown" src={teacher_4} />
            <h3>Michael Brown</h3>
            <p style={{color:"grey"}}>Athletics Director</p>
            <p>
              "Building character, teamwork, and resilience on and off the
              field."
            </p>
          </div>
        </div>
      </section>
      <section className="admission">
        <h1>Ready to Join Our Community?</h1>
        <p>We are excited to welcome new students and families. Discover more
            about our admissions process and how to become part of our story.</p>
        <button><Link to="/admission">Learn More About Admissions</Link></button>
      </section>
      <section className="footer">
        <div className="left-section">
          <h1>Our School</h1>
          <p>123 Education Lane, Knowledge City, 12345</p>
          <p>Phone: (123) 456-7890 | Email: info@ourschool.edu</p>
        </div>
        <div className="right-section">
          <img src={facebook_icon} alt="" />
          <img src={twitter_icon} alt="" />
          <img src={instagram_icon} alt="" />
        </div>
        <div className="bottom-section">
          <p>© 2024 Our School. All Rights Reserved.</p>
        </div>
      </section>
    </>
  );
}
