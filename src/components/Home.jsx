import '../assets/style/Home.css';
import { Link } from 'react-router-dom';
import {NavHashLink} from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import car1 from '../assets/images/car3.jpg';
import car2 from '../assets/images/car2.jpg';
import car3 from '../assets/images/car4.jpg';
import pp1 from '../assets/images/pp1.jpg';
import pp2 from '../assets/images/pp2.jpg';
import pp3 from '../assets/images/pp3.jpg';
import pp4 from '../assets/images/pp4.jpg';


function Home () {

     const games = [
       { id: 1, name: "Split Fiction", img: pp1 },
       { id: 2, name: "Football 26", img: pp2 },
       { id: 3, name: "Madden Mobile", img: pp3 },
       { id: 4, name: "FC 26", img: pp4 },
     ];

    return (

     <>
     
     {/* {herosection} */}

     <section className='hero-sec py-5' data-aos="fade-up">
          <div className='container'>
                 <div className='row'>
                     <div className='col-12'>
                         <p className='hero-para' data-aos="zoom-in" data-aos-delay="200">Pogo is home to the best free online casual games</p>
                         <button className='hero-but' data-aos="fade-right" data-aos-delay="400">Explore Now</button>
                     </div>
                 </div>
          </div>
     </section>

     {/* {carouselsection} */}

     <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel" data-aos="fade-in">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={car1} className="d-block w-100" alt="game" />
    </div>
    <div className="carousel-item">
      <img src={car2} className="d-block w-100" alt="game" />
    </div>
    <div className="carousel-item">
      <img src={car3} className="d-block w-100" alt="game" />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>

{/* {productsection} */}

<section className='prod-sec py-5'>
    <div className='container'>
        <h2 className='sec-title fw-bold mb-5' data-aos="fade-right">Popular Games</h2>
         <div className='row'>
             
          {games.map((game) => (

            <div className='col-md-3 col-12 mb-4 key={game.id}'>
                <div className='game-card'>
                     <div className='game-img'>
                         <img src={game.img} alt={game.name} className='img-fluid' />
                     </div>
                     <div className='game-text'>
                          <h4 className='game-title'>{game.name}</h4>
                           <button className='btn-game'>Play Game</button>
                     </div>
                </div>
           </div>

          ))}

         </div>
    </div>
</section>

{/* {featuresection} */}

<section className='feat-sec py-5'>
    <div className='container'>
        <div className='row text-center mb-5'>
           
          <div className='col-12'>
               <h2 className='sec-title' data-aos="zoom-out">Why Turbo Trigger</h2>
          </div>

          <div className='row mt-5'>
             
             <div className='col-md-4 mb-4' data-aos="flip-left">
                  <div className='feature-box'>
                    <i className="bi bi-controller display-4 icon-feat"></i>
                    <h3 className='mt-3 feat-title'>Instant Play</h3>
                    <p className='text-muted feat-para'>No downloads required. Click and start your adventure instantly.</p>
                  </div>
             </div>

            <div className='col-md-4 mb-4' data-aos="flip-up" data-aos-delay="200">
                  <div className='feature-box'>
                    <i className="bi bi-trophy display-4 icon-feat"></i>
                    <h3 className='mt-3 feat-title'>Global Ranks</h3>
                    <p className='text-muted feat-para'>Compete with players worldwide and climb the leaderboard.</p>
                  </div>
             </div>

             <div className='col-md-4 mb-4'>
                  <div className='feature-box' data-aos="flip-up" data-aos-delay="400">
                    <i className="bi bi-shield-check display-4 icon-feat"></i>
                    <h3 className='mt-3 feat-title'>Safe Gaming</h3>
                    <p className='text-muted feat-para'>A secure environment for all gamers to explore and enjoy.</p>
                  </div>
             </div>

          </div>

        </div>
    </div>
</section>

{/* {aboutsection} */}

<section className='about-sec py-5'>
    <div className='container'>
      <h2 className='sec-title'>Who-We-Are</h2>
         <div className='row text-center'>

             <div className='col-12 mt-3' data-aos="fade-up">
                 <p className='ab-para text-center' >
                  Turbo Trigger is the ultimate destination for gamers who crave instant action and 
    unparalleled excitement. We bridge the gap between passion and play by offering 
    a curated collection of the world's most engaging casual games. Whether you're 
    here to climb the global leaderboards or just looking for a quick escape, we 
    provide a seamless, secure, and high-performance gaming environment—no downloads, 
    just pure play.
                 </p>
                 <Link to="/about"><button className='about-but' data-aos="zoom-in">More About Us</button></Link>
             </div>

         </div>
    </div>
</section>

     </>

    )
}

export default Home;