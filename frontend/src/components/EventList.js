import React, { useEffect, useState } from "react";
import api from "../api";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await api.get("events/");
        if (!cancelled) setEvents(res.data);
      } catch (err) {
        console.error("Failed to load events", err);
        if (!cancelled) setError(err.message || "Failed to load events");
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const filtered = events.filter(e =>
    e.title.toLowerCase().includes(query.toLowerCase()) ||
    e.category.toLowerCase().includes(query.toLowerCase()) ||
    e.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Events</h2>
        <input className="form-control w-50" placeholder="Search events" value={query} onChange={e=>setQuery(e.target.value)} />
      </div>
      <div className="row">
        {error && <div className="alert alert-danger">{error}</div>}
        {filtered.map(event => (
          <div className="col-md-6" key={event.id}>
            <div className="card mb-3 shadow-sm" role="button" tabIndex={0} onClick={() => {}}>
              {event.image && (
                <img
                  src={event.image || ""}
                  className="card-img-top"
                  alt={event.title}
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              )}
              <div className="card-body">
                <h5 className="card-title">{event.title}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{event.category} • {event.event_date}</h6>
                <p className="card-text">{event.description}</p>
                <p className="text-muted small">{event.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


