import '../assets/style/About.css';
import { Link } from 'react-router-dom';
import {NavHashLink} from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ab from '../assets/images/ab.jpg';


function About () {
    return (

     <section className='about-page py-5'>
            <div className='container'>
      
                <h1 className='sec-title text-center mb-5' data-aos="fade-down">About Turbo Trigger</h1>

                <div className='row align-items-center mb-5 g-5'>
                    <div className='col-lg-6' data-aos="fade-right">
                        <div className='about-img-wrapper'>
                            <img src={ab} alt="Gaming Hub" className='img-fluid rounded-4' />
                        </div>
                    </div>
                    <div className='col-lg-6' data-aos="fade-left">
                        <div className='about-content'>
                            <h2 className='text-white mb-4'>Level Up Your Gaming Experience</h2>
                            <p className='ab-para text-justify'>
        Turbo Trigger is the ultimate destination for gamers. We bridge the gap between passion and play by offering a curated collection of the world's most engaging 
        casual games. Challenge your friends, or just looking for a quick escape from your daily routine, 
        we provide a seamless and immersive experience tailored for all skill levels. Our platform is built 
        with cutting-edge technology for peak performance, ensuring high-speed gaming without any frustrating 
        lag or interruptions. We prioritize user security above all else, providing a safe and moderated 
        environment for all gamers to explore, compete. With no downloads and no waiting time, it’s just pure play—available anytime, anywhere, on any device you choose to level up your game.
    </p>
                        </div>
                    </div>
                </div>

                <hr className='border-secondary my-5' />

                <div className='row g-5 mb-5'>
                    <div className='col-lg-6' data-aos="fade-up">
                        <div className='support-box p-4 rounded-4'>
                            <h2 className='auth-title text-start mb-4'>Support</h2>
                            <form>
                                <div className='mb-3'>
                                    <label className='text-light'>Name</label>
                                    <input type='text' className='form-control ' placeholder='Your Name' required />
                                </div>
                                <div className='mb-3'>
                                    <label className='text-light'>Email</label>
                                    <input type='email' className='form-control' placeholder='Your Email' required />
                                </div>
                                <div className='mb-3'>
                                    <label className='text-light'>Message</label>
                                    <textarea className='form-control' rows='4' placeholder='How can we help you?' required></textarea>
                                </div>
                                <button type='submit' className='auth-btn w-100'>Send Message</button>
                            </form>
                        </div>
                    </div>
                    <div className='col-lg-6' data-aos="fade-up" data-aos-delay="200">
                        <div className='map-container h-100 rounded-4 overflow-hidden'>
                            <iframe 
                                title="location-map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125061.2263989396!2d78.07761183359376!3d11.658010199999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf1bb59411ebb%3A0x149399ef27a059a7!2sSalem%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714550000000!5m2!1sen!2sin" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0, minHeight: '400px' }} 
                                allowFullScreen="" 
                                loading="lazy">
                            </iframe>
                        </div>
                    </div>
                </div>

                <div className='contact-stats py-5 mt-5' data-aos="zoom-in">
                    <h2 className='sec-title text-center mb-5'>Contact Us</h2>
                    <div className='row text-center g-4'>
                        <div className='col-md-4'>
                            <a href="https://wa.me/+91-9563587596" className='stat-card' target="_blank" rel="noreferrer">
                                <i className="bi bi-whatsapp display-4 mb-3 d-block text-success"></i>
                                <h4>WhatsApp</h4>
                                <p className='text-muted'>Chat with us 24/7</p>
                            </a>
                        </div>
                        <div className='col-md-4'>
                            <a href="mailto:support@turbotrigger.com" className='stat-card'>
                                <i className="bi bi-envelope-at display-4 mb-3 d-block text-info"></i>
                                <h4>Email Us</h4>
                                <p className='text-muted'>support@turbotrigger.com</p>
                            </a>
                        </div>
                        <div className='col-md-4'>
                            <a href="tel:+919876543210" className='stat-card'>
                                <i className="bi bi-telephone-outbound display-4 mb-3 d-block text-primary"></i>
                                <h4>Call Now</h4>
                                <p className='text-muted'>+91 9563587596</p>
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>

    )
}

export default About;