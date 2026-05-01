import '../assets/style/Product.css';
import { Link } from 'react-router-dom';
import {NavHashLink} from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import p1 from '../assets/images/p1.jpg';
import p2 from '../assets/images/p2.jpg';
import p3 from '../assets/images/p3.jpg';
import p4 from '../assets/images/p4.jpg';
import p5 from '../assets/images/p5.jpg';
import p6 from '../assets/images/p6.jpg';
import p7 from '../assets/images/p7.jpg';
import p8 from '../assets/images/p8.jpg';
import p9 from '../assets/images/p9.jpg';



function Product () {

    const products = [
        { id: 1, name: "Frostpunk", price: "$48.99", para: "The city must survive. Build the last city on Earth.", img: p1 },
        { id: 2, name: "Resident Evil Bundle", price: "$59.99", para: "Experience the survival horror classic collection.", img: p2 },
        { id: 3, name: "Heroes Of Might", price: "$9.99", para: "Classic strategy meets legendary fantasy battles.", img: p3 },
        { id: 4, name: "Saga Scarlet Grace", price: "$29.99", para: "A deep RPG adventure with unique battle systems.", img: p4 },
        { id: 5, name: "Against The Storm", price: "$31.12", para: "A dark fantasy city builder set in a dying world.", img: p5 },
        { id: 6, name: "Xenonauts 2", price: "$39.99", para: "Command a global resistance against alien invasion.", img: p6 },
        { id: 7, name: "Iron Harvest", price: "$45.33", para: "Real-time strategy set in an alternate 1920s.", img: p7 },
        { id: 8, name: "Frostpunk 2", price: "$44.99", para: "The ice age continues. Face the new threats.", img: p8 },
        { id: 9, name: "Carrion", price: "$31.00", para: "Become the monster in this reverse horror game.", img: p9 },
    ];

    return (

 <section className='prod-sec py-5'>
     <div className='container'>
         <h1 className='sec-title' data-aos="fade-down" >Our Featured Games</h1>

         <div className='marquee-container mb-5' data-aos="zoom-in">
               <marquee behavior="scroll" direction="left" scrollamount="10" >
                  <span>
                     <i className="bi bi-fire"></i>"Action" 
                     <i className="bi bi-compass"></i>"Adventure" 
                     <i className="bi bi-magic"></i>"Fantasy" 
                     <i className="bi-shield-shaded"></i>"War" 
                     <i className="bi bi-target"></i>"Shooting"
                     <i className="bi bi-map"></i>"Battleground" 
                     <i className="bi bi-virus"></i>"Zombie" 
                  </span>
               </marquee>
         </div>

         <div className='row g-4'>
             {products.map((item) => (
                <div className='col-lg-4 col-md-6 col-12' key={item.id}>
                    <div className='card product-card'>
                      <img src={item.img} alt={item.name} />
                      <div className='card-body'>
                            <h4 className='card-title'>{item.name}</h4>
                            <h5 className='card-price'>{item.price}</h5>
                            <p className='card-para'>{item.para}</p>
                            <button className='prod-btn'>Buy Now</button>
                      </div>
                    </div>
                </div>
             ))}
         </div>

     </div>
 </section>


    );
}

export default Product;