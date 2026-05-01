import '../assets/style/Nav.css';
import { Link } from 'react-router-dom';
import {NavHashLink} from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';


function Nav () {
    return (

        <section className='nav-sec'>
     <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/"><i className="bi bi-controller"></i>Turbo Trigger</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavDropdown">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">Home<i className="bi bi-house"></i></Link>
        </li>
         <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Games
          </a>
          <ul className="dropdown-menu">
            <li><NavHashLink className="dropdown-item" to="/product">PC</NavHashLink></li>
            <li><NavHashLink className="dropdown-item" to="/product">Play Station</NavHashLink></li>
            <li><NavHashLink className="dropdown-item" to="/product">X Box</NavHashLink></li>
          </ul>
        </li>
        <li className="nav-item">
          <NavHashLink className="nav-link" to="/about">About<i className="bi bi-question-octagon-fill"></i></NavHashLink>
        </li>
        <li className="nav-item">
          <NavHashLink className="nav-link" to="/login">Login<i className="bi bi-person"></i></NavHashLink>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/">Cart<i className="bi bi-cart4"></i></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/">WishList<i className="bi bi-heart-fill"></i></Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
</section>

    )
}

export default Nav;