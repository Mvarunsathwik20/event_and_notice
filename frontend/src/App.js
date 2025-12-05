import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import NoticeList from "./components/NoticeList";
import EventList from "./components/EventList";
import AdminForm from "./components/AdminForm";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/">NoticeBoard</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/notices">Notices</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/events">Events</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<NoticeList />} />
          <Route path="/notices" element={<NoticeList />} />
          <Route path="/events" element={<EventList />} />
          <Route path="/admin" element={<AdminForm />} />
        </Routes>
      </main>
      <footer className="bg-light py-3 mt-auto">
        <div className="container text-center text-muted">© School Notice Board</div>
      </footer>
    </BrowserRouter>
  );
}

export default App;


