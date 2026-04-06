import './Dashboard.css';

const SUBJECTS = ["Math", "Physics", "Chemistry", "English", "CS"];

const Dashboard = ({ student }) => {
  const avg = (Object.values(student.marks).reduce((a, b) => a + b, 0) / SUBJECTS.length).toFixed(1);

  const stats = [
    { title: "Attendance", value: student.attendance + "%", color: "#4caf50" },
    { title: "Avg Marks",  value: avg + "/100",              color: "#2196f3" },
    { title: "Due Fees",   value: "₹0",                      color: "#f44336" },
    { title: "Credits",    value: "63.5/164",                 color: "#ff9800" },
  ];

  return (
    <main className="dashboard-container">
      <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#243b55' }}>
        Welcome, {student.name}!
      </h2>

      <section className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <span className="stat-label">{stat.title}</span>
            <h2 style={{ color: stat.color }}>{stat.value}</h2>
          </div>
        ))}
      </section>

      <section className="content-grid">
        <div className="card large-card">
          <h3>Today's Schedule</h3>
          <ul className="schedule-list">
            <li><strong>09:00 AM</strong> - Data Structures (Room 302)</li>
            <li><strong>11:30 AM</strong> - Web Development Lab (Lab 4)</li>
            <li><strong>02:00 PM</strong> - Discrete Mathematics (Room 101)</li>
          </ul>
        </div>

        <div className="card small-card">
          <h3>Upcoming Events</h3>
          <p className="event-item">📌 Hackathon Registration - Starts tomorrow</p>
          <p className="event-item">📌 Riviera Cultural Fest - Feb 26th</p>
        </div>

        <div className="card small-card">
          <h3>Notifications</h3>
          <p className="notif-text">Marks for CAT-1 have been uploaded.</p>
          <button className="view-btn">View All</button>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
