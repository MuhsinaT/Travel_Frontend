"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { getTripById, toggleSaveTrip, getSavedTrips } from "@/api/tripApi";
import "./details.css";

export default function TripDetails() {
  const params = useParams();
  const id = params?.id as string;

  const [trip, setTrip] = useState<any>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTrip();
      checkSaved();
    }
  }, [id]);

  const fetchTrip = async () => {
    const res = await getTripById(id);
    if (res?.status === 200) {
      setTrip(res.data);
    }
  };

  const checkSaved = async () => {
    const res = await getSavedTrips();
    if (res?.status === 200) {
      const ids = res.data.map((t: any) => t._id);
      setIsSaved(ids.includes(id));
    }
  };

  const handleSaveTrip = async (tripId: string) => {
    try {
      const res = await toggleSaveTrip(tripId);
      if (res?.status === 200) {
        setIsSaved(res.data.saved);
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (!trip) return <h2>Loading...</h2>;

  return (
    <div className="details-container">
      <h1>{trip.title}</h1>

      <Image
        src={trip.image}
        alt={trip.title}
        width={500}
        height={300}
        unoptimized
      />

      <p className="description">{trip.description}</p>

      <div className="info">
        <p>🗓 {trip.days} days</p>
        <p>💰 ${trip.budget}</p>
      </div>

      <h3>Highlights</h3>
      <ul>
        {trip.highlights.map((h: string, i: number) => (
          <li key={i}>{h}</li>
        ))}
      </ul>

      <h3>Itinerary</h3>
      <ul>
        {trip.itenary.map((d: string, i: number) => (
          <li key={i}>{d}</li>
        ))}
      </ul>

      {/* SAVE BUTTON */}
      <button
        className={`save ${isSaved ? "saved" : ""}`}
        onClick={() => handleSaveTrip(id)}
      >
        {isSaved ? "❤️ Saved" : "🤍 Save"}
      </button>
    </div>
  );
}
