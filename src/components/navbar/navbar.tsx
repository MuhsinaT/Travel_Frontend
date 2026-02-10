"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import "./navbar.css";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.clear();
    router.push("/auth");
    window.dispatchEvent(new Event("authChanged"));
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand brand" href="/home">
          <span className="logo-icon">🧭</span> TripSpark
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            <li className="nav-item">
              <Link className="nav-link " href="/home">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="/trips">
                Popular Trips
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="/saved">
                Saved
              </Link>
            </li>

            <li className="nav-item">
              <button className="logout-btn" onClick={handleLogout}>
                ⎋ Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
