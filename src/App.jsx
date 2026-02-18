import { useState } from "react";
import "./App.css";

/* ---------- Card ---------- */

const Card = ({ title, text, button, onClick }) => (
  <div className="card">
    <h3>{title}</h3>
    <p>{text}</p>
    <button onClick={onClick}>{button}</button>
  </div>
);

const Stat = ({ label, value }) => (
  <div className="stat">
    <p>{label}</p>
    <h3>{value}</h3>
  </div>
);

/* ---------- Admin Form ---------- */

const AdminForm = ({ onClose }) => {
  const [formTitle, setFormTitle] = useState("");
  const [question, setQuestion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form created successfully!");
    setFormTitle("");
    setQuestion("");
    onClose();
  };

  return (
    <div className="admin-form">
      <h3>Create Feedback Form</h3>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Form Title"
          value={formTitle}
          onChange={(e) => setFormTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />

        <div className="form-actions">
          <button type="submit">Save Form</button>
          <button type="button" className="cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

/* ---------- Admin Dashboard ---------- */

const AdminDashboard = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>

      <div className="card-grid">
        <Card
          title="Create Feedback Form"
          text="Design and publish feedback surveys."
          button="Create Form"
          onClick={() => setShowForm(true)}
        />
        <Card
          title="Analyze Feedback"
          text="View and analyze collected feedback."
          button="View Analytics"
        />
        <Card
          title="Improve Course Content"
          text="Review insights and enhance curriculum."
          button="View Reports"
        />
      </div>

      {showForm && <AdminForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

/* ---------- Student Dashboard ---------- */

const StudentDashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setShowForm(false);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="dashboard">
      <h2>Student Feedback</h2>

      <div className="card-grid">
        <Card
          title="Provide Course Feedback"
          text="Share feedback on courses and instructors."
          button="Give Feedback"
          onClick={() => setShowForm(true)}
        />
        <Card
          title="View Results"
          text="See aggregated ratings and feedback."
          button="View Results"
        />
      </div>

      {showForm && (
        <div className="student-form">
          <h3>Submit Feedback</h3>

          <form onSubmit={handleSubmit}>
            <input placeholder="Student Name" required />
            <input placeholder="Course Name" required />

            <select required>
              <option value="">Select Rating</option>
              <option>5 - Excellent</option>
              <option>4 - Good</option>
              <option>3 - Average</option>
              <option>2 - Poor</option>
              <option>1 - Bad</option>
            </select>

            <textarea placeholder="Write your feedback..." required />

            <div className="form-actions">
              <button type="submit">Submit</button>
              <button
                type="button"
                className="cancel"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {submitted && (
        <p className="success">✅ Feedback submitted successfully!</p>
      )}

      <div className="stats">
        <Stat label="Total Feedback" value="8" />
        <Stat label="Responses" value="420" />
        <Stat label="Avg Rating" value="4.5" />
        <Stat label="Satisfaction" value="88%" />
      </div>
    </div>
  );
};


/* ---------- App ---------- */

export default function App() {
  const [role, setRole] = useState("admin");

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Course Feedback Portal</h1>
          <p className="subtitle">
            Improve learning through student insights
          </p>
        </div>

        <div className="role-switch">
          <button
            className={`admin-btn ${role === "admin" ? "active" : ""}`}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>

          <button
            className={`student-btn ${role === "student" ? "active" : ""}`}
            onClick={() => setRole("student")}
          >
            Student
          </button>
        </div>
      </header>

      <div className="container">
        <aside className="sidebar">
          <h3>Menu</h3>
          <ul>
            <li>Dashboard</li>
            <li>Feedback Forms</li>
            <li>Analytics</li>
          </ul>
        </aside>

        <main className="main">
          {role === "admin" ? <AdminDashboard /> : <StudentDashboard />}
        </main>
      </div>
    </div>
  );
}
