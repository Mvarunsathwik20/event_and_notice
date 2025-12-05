import React, { useState } from "react";
import api from "../api";

export default function AdminForm() {
  const [type, setType] = useState("notice");
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState("");

  function onChange(e) {
    const { name, value, files } = e.target;
    setForm(prev => ({ ...prev, [name]: files ? files[0] : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k,v])=>{ if (v !== undefined) data.append(k, v) });
      if (type === "notice") {
        await api.post("notices/", data);
      } else {
        await api.post("events/", data);
      }
      setMsg("Created successfully");
      setForm({});
    } catch (err) {
      setMsg("Error creating item");
    }
  }

  return (
    <div className="card mx-auto" style={{maxWidth:720}}>
      <div className="card-body">
        <h3 className="card-title">Admin: Create</h3>
        {msg && <div className="alert alert-info">{msg}</div>}
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select className="form-select" value={type} onChange={e=>setType(e.target.value)}>
            <option value="notice">Notice</option>
            <option value="event">Event</option>
          </select>
        </div>
        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input name="title" className="form-control" onChange={onChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea name="description" className="form-control" rows="4" onChange={onChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Category</label>
            <input name="category" className="form-control" onChange={onChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">{type === "notice" ? "Date" : "Event Date"}</label>
            <input name={type==="notice"?"date":"event_date"} type="date" className="form-control" onChange={onChange} required />
          </div>
          {type === "event" && (
            <>
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input name="location" className="form-control" onChange={onChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Image (optional)</label>
                <input name="image" type="file" className="form-control" accept="image/*" onChange={onChange} />
              </div>
            </>
          )}
          <button className="btn btn-primary">Create</button>
        </form>
      </div>
    </div>
  );
}


