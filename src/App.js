import React from "react";
import StudentCard from "./components/StudentCard";
import './App.css';


function App() {
  return (
    <div className="container mt-5 p-5 " style={{background : "#FFBDBD"}}>
      <div id="studentCarousel" className="carousel slide"  data-ride="carousel"  data-interval="false">

        <div className="carousel-inner">

          <div className="carousel-item active">
            <StudentCard name="Sara" />
          </div>

          <div className="carousel-item">
            <StudentCard name="Rama" />
          </div>

          <div className="carousel-item">
            <StudentCard name="Mera" />
          </div>

        </div>

        <a
          className="carousel-control-prev"
          href="#studentCarousel"
          role="button"
          data-slide="prev"
        >
          <span className="carousel-control-prev-icon" />
        </a>

        <a
          className="carousel-control-next"
          href="#studentCarousel"
          role="button"
          data-slide="next"
        >
          <span className="carousel-control-next-icon" />
        </a>

      </div>
    </div>
  );
}

export default App;