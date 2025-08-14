import React from "react";
import './App.css';// or Home.css if separated
import 'boxicons/css/boxicons.min.css';
function Home() {
  return (
    <section className="home" id="Home">
      <div className="home-content">
        <h1>
          Hi I am <span>Falguni Patel</span>
        </h1>
        <h3 className="text-animation">
          I'm a <span></span>
        </h3>
       
        <p>
      Highly skilled Software with expertise in full-stack development and a proven track record of
delivering innovative, scalable solutions. Proficient in Java, Spring Boot, React and Flutter, with
experience in devloping Optimizing backend Performance, and collaborating with teams to
deliver high-quality products. Passioate about sloving complex Problems and driving technical
excellence.
        </p>

        {/* <div className="social-icons">
          <a href="#"><i className="bx bxl-linkedin"></i></a>
          <a href="#"><i className="bx bxl-github"></i></a>
          <a href="#"><i className="bx bxl-twitter"></i></a>
        </div> */}

        {/* <div className="btn-group">
          <a href="#" className="btn">Hire</a>
          <a href="#contact" className="btn">Contact</a>
        </div> */}
      </div>

      <div className="home-img">
        <img src="WhatsApp Image 2025-08-10 at 7.31.22 PM.png" alt="Falguni Patel" />
      </div>
    </section>
  );
}

export default Home;
