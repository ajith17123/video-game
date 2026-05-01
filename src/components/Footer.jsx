import '../assets/style/Footer.css';
import { Link } from 'react-router-dom';
import {NavHashLink} from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';


function Footer () {
    return (

     <footer className='foot-sec py-5'>
          <div className='container'>
                <div className='row'>
                      
                     <div className='col-md-3 col-12'>
                          <h2 className='foot-title'><i className="bi bi-controller"></i>Turbo Trigger</h2>
                          <p className='foot-para'>
                            "Elevate your gameplay with Turbo Trigger. Your ultimate destination for the latest titles, pro-grade consoles, and exclusive gaming gear."
                          </p>
                          <div className='social-icons'>
                               <ul>
                                <li><i className="bi bi-facebook"></i></li>
                                <li><i className="bi bi-whatsapp"></i></li>
                                <li><i className="bi bi-instagram"></i></li>
                                <li><i className="bi bi-twitter-x"></i></li>
                               </ul>
                          </div>
                     </div>

                     <div className='col-md-3 col-12'>
                          <h2 className='foot-header'>Quick Links</h2>
                          <li><Link to="/">Home</Link></li>
                          <li><NavHashLink to="/product">Games</NavHashLink></li>
                          <li><NavHashLink to="/about">Who We Are</NavHashLink></li>
                          <li><NavHashLink to="/login">Membership</NavHashLink></li>
                     </div>

                        <div className='col-md-3 col-12'>
                            <h2 className='foot-header'>Games</h2>
                            <li><NavHashLink to="/product">PC Games</NavHashLink></li>
                            <li><NavHashLink to="/product">Joystick</NavHashLink></li>
                            <li><NavHashLink to="/product">Playstation</NavHashLink></li>
                            <li><NavHashLink to="/product">X Box</NavHashLink></li>
                        </div>

                        <div className='col-md-3 col-12'>
                             <h2 className='foot-header'>Support</h2>
                             <input type="text" className='form-control' placeholder='Your Mail-Id' />
                             <button className='but-foot'>Subscribe</button>
                             <p className='foot-cont'></p>
                        </div>

                        <hr className='foot-line' />

                 <div className='text-center'>
                     <p className='foot-copy'>&copy; All Rights Reserved.</p>
                 </div>

                </div>
          </div>
     </footer>

    )
}

export default Footer;