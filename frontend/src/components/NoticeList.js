import React, { useEffect, useState } from "react";
import api from "../api";

export default function NoticeList() {
  const [notices, setNotices] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchNotices();
  }, []);

  async function fetchNotices() {
    const res = await api.get("notices/");
    setNotices(res.data);
  }

  const filtered = notices.filter(n =>
    n.title.toLowerCase().includes(query.toLowerCase()) ||
    n.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Notices</h2>
        <input className="form-control w-50" placeholder="Search title or category" value={query} onChange={e=>setQuery(e.target.value)} />
      </div>
      <div className="row">
        {filtered.map(notice => (
          <div className="col-md-6" key={notice.id}>
            <div className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{notice.title}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{notice.category} • {notice.date}</h6>
                <p className="card-text">{notice.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


