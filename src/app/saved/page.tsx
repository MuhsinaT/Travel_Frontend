"use client";

import { useEffect, useState } from "react";
import { getSavedTrips, toggleSaveTrip } from "@/api/tripApi";
import Image from "next/image";
import "./saved.css";

export default function SavedTrips() {
  const [trips, setTrips] = useState<any[]>([]);

  useEffect(() => {
    fetchSaved();
  }, []);

  const fetchSaved = async () => {
    const res = await getSavedTrips();
    if (res?.status === 200) {
      setTrips(res.data);
    }
  };

  const handleUnsave = async (tripId: string) => {
    await toggleSaveTrip(tripId);
    fetchSaved(); // refresh list
  };

  return (
    <div className="saved-container">
      <h1>Saved Trips</h1>

      <div className="row">
        {trips.length === 0 && (
          <p className="empty-text">No saved trips yet</p>
        )}

        {trips.map((trip) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={trip._id}>
            <div className="trip-card">
              <div className="image-box">
                <Image
                  src={trip.image}
                  alt={trip.title}
                  fill
                  unoptimized
                />
              </div>

              <div className="trip-content">
                <h3>{trip.title}</h3>

                <button
                  className="unsave-btn"
                  onClick={() => handleUnsave(trip._id)}
                >
                  ❤️ Unsave
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
