import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

import Icon_1 from "../assests/icons/upload.svg";
import Icon_2 from "../assests/icons/qualification.svg";
import Icon_3 from "../assests/icons/bag.svg";

function Admission() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [grade, setGrade] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = { name, age, grade, email, phone, address };
        localStorage.setItem("user_data", JSON.stringify(data));
        Swal.fire({
            title: 'Application Submitted!',
            text: 'Your admission application has been received.',
            icon: 'success',
            confirmButtonText: 'OK'
        }).then(() => {
            navigate('/');
        });
    };

    return (
        <>
            <section className="info admission-hero">
                <h1>Your Journey to Excellence Starts Here</h1>
                <h2>
                    Discover a place where curiosity is sparked, talents are nurtured, and lifelong friendships are forged.<br />
                    At our school, we are dedicated to providing an inspiring and supportive environment that empowers students
                    to achieve their full potential. Explore our programs and see how we can be a part of your child's journey
                    to success.
                </h2>
                <Link to="/admission" className="button link">Apply Now</Link>
            </section>

            <section className="admission-process">
                <h2>Admission Process</h2>
                <div className="process-cards">
                    <div className="process-card">
                        <img src={Icon_1} alt="Upload Documents" />
                        <h3>Submit Application</h3>
                        <p>Complete and submit the online application form with all required documents.</p>
                    </div>
                    <div className="process-card">
                        <img src={Icon_2} alt="Qualification" />
                        <h3>Campus Tour & Interview</h3>
                        <p>Visit our campus, meet our faculty, and participate in a friendly interview.</p>
                    </div>
                    <div className="process-card">
                        <img src={Icon_3} alt="Admission Decision" />
                        <h3>Admission Decision</h3>
                        <p>Receive your admission decision via email.</p>
                    </div>
                </div>
            </section>

            <section className="admission-form-section">
                <h2>Apply Online</h2>
                <form className="admission-form" autoComplete="off" onSubmit={handleSubmit}>
                    <label htmlFor="name">Full Name</label>
                    <input type="text" name="name" id="name" placeholder="Full Name" required onChange={(e)=>setName(e.target.value)} />

                    <div className="form-row">
                        <div>
                            <label htmlFor="age">Age</label>
                            <input type="number" name="age" id="age" placeholder="Age" required maxLength={2} onChange={(e)=>setAge(e.target.value)} />
                        </div>
                        <div>
                            <label htmlFor="grade">Grade</label>
                            <input type="number" name="grade" id="grade" placeholder="Grade" required maxLength={2} onChange={(e)=>setGrade(e.target.value)} />
                        </div>
                    </div>

                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" placeholder="Email" required onChange={(e)=>setEmail(e.target.value)} />

                    <label htmlFor="phone">Parent Phone Number</label>
                    <input type="tel" name="phone" id="phone" placeholder="Phone Number" required maxLength={10} onChange={(e)=>setPhone(e.target.value)} />

                    <label htmlFor="address">Address</label>
                    <textarea name="address" id="address" placeholder="Enter your Address" required onChange={(e)=>setAddress(e.target.value)} />

                    <button type="submit" className="button submit">Submit Application</button>
                </form>
            </section>
        </>
    );
}

export default Admission;
