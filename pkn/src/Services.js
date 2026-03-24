import React from "react";
import cctvImg from "./Images/cctv.png";
import fiberImg from "./Images/fiber_cables.png";
import lanImg from "./Images/lan_cables.png";
import splicingImg from "./Images/Splicing_Img.png";
import "./App.css";

// Using placeholder image URLs. Replace these with images from your assets folder.
const servicesData = [
    { id: 1, img: lanImg, alt: 'Network Cables' },
    { id: 2, img:fiberImg, alt: 'Fiber Optic Cable' },
    { id: 3, img: splicingImg, alt: 'Connectivity Tools' },
    { id: 4, img: cctvImg, alt: 'Security Camera' },
];

const ServiceCard = ({ img, alt }) => {
    return (
        <div className="service-card">
            <img src={img} alt={alt} />
        </div>
    );
};

const Services = () => {
  return (
    <section className="services">
      <div className="container">
        <div className="services-header">
          
          <span className='service-title'> Network Connectivity</span>
        </div>
        <div className="services-grid">
          {servicesData.map(service => (
            <>
            <ServiceCard key={service.id} img={service.img} alt={service.alt} />
               
            </>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;