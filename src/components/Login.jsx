import '../assets/style/Login.css';
import { Link } from 'react-router-dom';
import {NavHashLink} from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';


function Login () {
    return (

     <section className='login-sec py-5'>
            <div className='container'>
              
                <h1 className='main-heading text-center mb-5' data-aos="fade-down">
                    <i className="bi bi-controller me-2"></i>Turbo Trigger Portal
                </h1>

                <div className='row g-5 align-items-stretch'>
                  
                    <div className='col-lg-6' data-aos="fade-right">
                        <div className='auth-card h-100'>
                            <h2 className='auth-title'>Login</h2>
                            <form>
                                <div className='mb-4'>
                                    <label>User Name</label>
                                    <input type='text' className='form-control' placeholder='Enter Username' required />
                                </div>
                                <div className='mb-4'>
                                    <label>Email Address</label>
                                    <input type='email' className='form-control' placeholder='Enter Email' required />
                                </div>
                                <div className='mb-4'>
                                    <label>Password</label>
                                    <input type='password' className='form-control' placeholder='Enter Password' required />
                                </div>
                                <button type='submit' className='auth-btn w-100 mb-3'>Login</button>
                                <p className='switch-text text-center'>Don't have an account? <span className='text-highlight'>Register Below</span></p>
                            </form>
                        </div>
                    </div>

                    <div className='col-lg-6' data-aos="fade-left">
                        <div className='auth-card h-100'>
                            <h2 className='auth-title'>Registration</h2>
                            <form>
                                <div className='mb-3'>
                                    <label>Full Name</label>
                                    <input type='text' className='form-control' placeholder='Enter Name' required />
                                </div>
                                <div className='mb-3'>
                                    <label>Email Address</label>
                                    <input type='email' className='form-control' placeholder='Enter Email' required />
                                </div>
                                <div className='mb-3'>
                                    <label>Create Password</label>
                                    <input type='password' className='form-control' placeholder='Create Password' required />
                                </div>
                                <div className='mb-4'>
                                    <label>Confirm Password</label>
                                    <input type='password' className='form-control' placeholder='Confirm Password' required />
                                </div>
                                <button type='submit' className='auth-btn w-100 mb-3'>Register Now</button>
                                <p className='switch-text text-center'>Already have an account? <span className='text-highlight'>Login</span></p>
                            </form>
                        </div>
                    </div>
                </div>

                <div className='text-center mt-5' data-aos="zoom-in">
                    <Link to="/" className='back-home-btn'>
                        <i className="bi bi-arrow-left me-2"></i>Back to Home
                    </Link>
                </div>
            </div>
        </section>

    )
}

export default Login;