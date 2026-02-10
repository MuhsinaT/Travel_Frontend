"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  getAllTrip,
  createTrip,
  updateTrip,
  deleteTrip,
} from "@/api/tripApi";
import "../trips/trips.css";
import './admin.css'

export default function AdminPage() {
  const router = useRouter();
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState<any>({
    title: "",
    description: "",
    days: "",
    budget: "",
    interests: "",
    highlights: "",
    itenary: "",
    image: null,
  });

  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user?.role !== "admin") {
      router.replace("/trips");
      return;
    }
    fetchTrips();
    setLoading(false);
  }, []);

  const fetchTrips = async () => {
    const res = await getAllTrip();
    if (res?.status === 200) setTrips(res.data);
  };

  // single onchange
  const handleChange = (e: any) => {
    const { name, value, files } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // CREATE
  const handleCreate = async () => {
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("days", formData.days);
    data.append("budget", formData.budget);
    data.append(
      "interests",
      JSON.stringify(formData.interests.split(","))
    );
    data.append(
      "highlights",
      JSON.stringify(formData.highlights.split(","))
    );
    data.append(
      "itenary",
      JSON.stringify(formData.itenary.split(","))
    );
    if (formData.image) data.append("image", formData.image);

    await createTrip(data);
    fetchTrips();
    (document.getElementById("closeAddModal") as any)?.click();
  };

  // OPEN EDIT MODAL
  const openEditModal = (trip: any) => {
    setEditId(trip._id);
    setFormData({
      title: trip.title,
      description: trip.description,
      days: trip.days,
      budget: trip.budget,
      interests: trip.interests.join(","),
      highlights: trip.highlights.join(","),
      itenary: trip.itenary.join(","),
      image: null,
    });

    const modal = new (window as any).bootstrap.Modal(
      document.getElementById("editModal")
    );
    modal.show();
  };

  // UPDATE
  const handleUpdate = async () => {
    if (!editId) return;

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("days", formData.days);
    data.append("budget", formData.budget);
    data.append(
      "interests",
      JSON.stringify(formData.interests.split(","))
    );
    data.append(
      "highlights",
      JSON.stringify(formData.highlights.split(","))
    );
    data.append(
      "itenary",
      JSON.stringify(formData.itenary.split(","))
    );
    if (formData.image) data.append("image", formData.image);

    await updateTrip(editId, data);
    fetchTrips();
    (document.getElementById("closeEditModal") as any)?.click();
  };

  // DELETE
  const handleDelete = async (id: string) => {
    if (!confirm("Delete this trip?")) return;
    await deleteTrip(id);
    fetchTrips();
  };

  if (loading) return null;

  return (
    <div className="trips-container">
      <h1>Admin Dashboard</h1>
      <p className="subtitle">Manage Popular Trips</p>

      <div className="admin-action">
        <button
          className="admin-btn"
          data-bs-toggle="modal"
          data-bs-target="#addModal"
        >
          + Add New Trip
        </button>
      </div>

      {/* TRIPS */}
      <div className="row">
        {trips.map((trip) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={trip._id}>
            <div className="trip-card">
              <div className="image-box">
                <Image src={trip.image} alt={trip.title} fill unoptimized />
              </div>

              <div className="trip-content">
                <h3>{trip.title}</h3>
                <p>{trip.days} days</p>
                <p>${trip.budget}</p>

                <div className="admin-actions">
                  <button
                    className="edit-btn"
                    onClick={() => openEditModal(trip)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(trip._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD MODAL */}
      <div
        className="modal fade"
        id="addModal"
        tabIndex={-1}
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5>Add Trip</h5>
              <button
                type="button"
                className="btn-close"
                id="closeAddModal"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <input name="title" className="form-control mb-2" placeholder="Title" onChange={handleChange} />
              <textarea name="description" className="form-control mb-2" placeholder="Description" onChange={handleChange} />
              <input name="days" className="form-control mb-2" placeholder="Days" onChange={handleChange} />
              <input name="budget" className="form-control mb-2" placeholder="Budget" onChange={handleChange} />
              <input name="interests" className="form-control mb-2" placeholder="Interests (comma)" onChange={handleChange} />
              <input name="highlights" className="form-control mb-2" placeholder="Highlights (comma)" onChange={handleChange} />
              <input name="itenary" className="form-control mb-2" placeholder="Itinerary (comma)" onChange={handleChange} />
              <input type="file" name="image" className="form-control" onChange={handleChange} />
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleCreate}>
                Save
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* EDIT MODAL */}
      <div
        className="modal fade"
        id="editModal"
        tabIndex={-1}
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5>Edit Trip</h5>
              <button
                type="button"
                className="btn-close"
                id="closeEditModal"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <input name="title" value={formData.title} className="form-control mb-2" onChange={handleChange} />
              <textarea name="description" value={formData.description} className="form-control mb-2" onChange={handleChange} />
              <input name="days" value={formData.days} className="form-control mb-2" onChange={handleChange} />
              <input name="budget" value={formData.budget} className="form-control mb-2" onChange={handleChange} />
              <input name="interests" value={formData.interests} className="form-control mb-2" onChange={handleChange} />
              <input name="highlights" value={formData.highlights} className="form-control mb-2" onChange={handleChange} />
              <input name="itenary" value={formData.itenary} className="form-control mb-2" onChange={handleChange} />
              <input type="file" name="image" className="form-control" onChange={handleChange} />
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleUpdate}>
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
