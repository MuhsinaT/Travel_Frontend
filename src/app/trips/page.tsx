"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  getAllTrip,
  searchTrips,
  getSavedTrips,
  toggleSaveTrip,
} from "../../api/tripApi";
import "./trips.css";

export default function TripsPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [filters, setFilters] = useState<any>({
    destination: "",
    budget: "",
    days: "",
    interests: [],
  });

  const [savedIds, setSavedIds] = useState<string[]>([]);

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "{}")
      : {};

  useEffect(() => {
    fetchAllTrips();
    fetchSavedTrips();
  }, []);

  const fetchSavedTrips = async () => {
    const res = await getSavedTrips();
    if (res?.status === 200) {
      setSavedIds(res.data.map((t: any) => t._id));
    }
  };

  const fetchAllTrips = async () => {
    const res = await getAllTrip();
    if (res?.status === 200) {
      setTrips(res.data);
    }
  };

  const handleChange = (e: any) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const toggleInterest = (value: string) => {
    setFilters((prev: any) => ({
      ...prev,
      interests: prev.interests.includes(value)
        ? prev.interests.filter((i: string) => i !== value)
        : [...prev.interests, value],
    }));
  };

  const handleSearch = async () => {
    const params = {
      destination: filters.destination,
      budget: filters.budget,
      days: filters.days,
      interests: filters.interests.join(","),
    };

    const res = await searchTrips(params);
    if (res?.status === 200) {
      setTrips(res.data);
    }
  };

  const resetFilters = () => {
    setFilters({
      destination: "",
      budget: "",
      days: "",
      interests: [],
    });
    fetchAllTrips();
  };

  const handleSaveTrip = async (tripId: string, e: any) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const res = await toggleSaveTrip(tripId);
      if (res?.status === 200) {
        setSavedIds(res.data.savedTrips);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="trips-container">
      <h1>
        Popular <span>Destinations</span>
      </h1>
      <p className="subtitle">Explore our most loved travel experiences</p>

      {/* 🔍 FILTER SECTION */}
      <div className="search-box">
        <input
          name="destination"
          placeholder="Destination"
          value={filters.destination}
          onChange={handleChange}
        />

        <input
          name="budget"
          type="number"
          placeholder="Max Budget"
          value={filters.budget}
          onChange={handleChange}
        />

        <input
          name="days"
          type="number"
          placeholder="Days"
          value={filters.days}
          onChange={handleChange}
        />

        <div className="interest-box">
          {["nature", "food", "history", "adventure", "shopping"].map(
            (item) => (
              <button
                key={item}
                className={
                  filters.interests.includes(item)
                    ? "interest active"
                    : "interest"
                }
                onClick={() => toggleInterest(item)}
              >
                {item}
              </button>
            ),
          )}
        </div>

        <div className="search-actions">
          <button className="search-btn" onClick={handleSearch}>
            Search Trips
          </button>
          <button className="reset-btn" onClick={resetFilters}>
            Reset
          </button>
        </div>
      </div>

      {/* ADMIN */}
      {user?.role === "admin" && (
        <div className="admin-action">
          <Link href="/admin" className="admin-btn">
            + Manage Popular Trips
          </Link>
        </div>
      )}

      {/* TRIPS GRID */}
      <div className="row">
        {trips.length === 0 && <p>No trips found</p>}

        {trips.map((item) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={item._id}>
            <Link href={`/trips/${item._id}`} className="trip-card">
              <div className="image-box">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  className="trip-image"
                />
              </div>

              <div className="trip-content">
                <h3>{item.title}</h3>
                <div className="trip-info">
                  <span>🗓 {item.days} days</span>
                  <span className="price">${item.budget}</span>
                </div>

                <div className="highlight-box">
                  <p className="highlight-title">HIGHLIGHTS</p>
                  <ul>
                    {item.highlights
                      ?.slice(0, 3)
                      .map((h: string, i: number) => (
                        <li key={i}>› {h}</li>
                      ))}
                  </ul>
                </div>
                <button
                  className={`save-btn ${
                    savedIds.includes(item._id) ? "saved" : ""
                  }`}
                  onClick={(e) => handleSaveTrip(item._id, e)}
                >
                  {savedIds.includes(item._id) ? "❤️ Saved" : "🤍 Save"}
                </button>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

