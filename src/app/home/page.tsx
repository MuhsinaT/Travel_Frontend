"use client";

import Link from "next/link";
import "./home.css";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    console.log(user);
    if(user?.role==="admin"){
      setIsAdmin(true)
    }
  },[]);
  return (
    <div className="home-wrapper">
      <section className="hero">
        <div className="hero-content">
          {/* <div className="hero-icon"></div> */}

          <h1>
            Your Next Adventure <br />
            <span>Starts Here</span>
          </h1>

          <p>
            Discover handpicked destinations or craft your perfect journey based
            on your budget, time, and dreams.
          </p>

          <div className="hero-buttons">
            <Link href="/trips" className="btn primary">
              Explore Popular Trips
            </Link>


            {isAdmin &&
               <Link href="/admin" className="btn secondary">
              Create Custom Trip
            </Link>
             }

         
          </div>
        </div>
      </section>

      {/* WHY CHOOSE SECTION */}
      <section className="why">
        <h2>Why Choose TripSpark?</h2>

        <div className="why-cards">
          <div className="why-card">
            <div className="why-icon">📘</div>
            <h4>Expert Curation</h4>
            <p>
              Handpicked destinations and experiences from travel experts
              worldwide.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">✨</div>
            <h4>AI-Powered Planning</h4>
            <p>
              Smart algorithms create personalized itineraries matching your
              style.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">❤️</div>
            <h4>Save & Share</h4>
            <p>
              Bookmark your favorite trips and share them with fellow travelers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
