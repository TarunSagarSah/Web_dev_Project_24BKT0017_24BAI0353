import React, { useState } from 'react';
import './Header.css';

function Header({ student, onNavigate }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const toggle = (menu) => setActiveMenu(activeMenu === menu ? null : menu);

  return (
    <header className="portal-header">
      <div className="logo-section">
        STUDENT<span className="logo-accent">PORTAL</span>
      </div>

      <nav className="nav-links">
        {/* ---- Academics ---- */}
        <span className="nav-item">
          <button onClick={() => toggle('academics')}>Academics</button>
          {activeMenu === 'academics' && (
            <div className="dropdown-menu">
              <div className="column">
                <h2 style={{ position: 'relative', top: '50px' }}>ACADEMICS</h2>
              </div>
              <div className="column">
                <h4>General</h4>
                <p>My Curriculum</p><p>HOD and Dean Info</p><p>Faculty Info</p>
                <p>Biometric Info</p><p>Class Messages</p><p>ATTENDANCE</p>
              </div>
              <div className="column">
                <h4>Academics</h4>
                <p>Course Page Consolidated</p><p>Digital Assignment Upload</p>
                <p>QCM View</p><p>Outcome SET Conference</p><p>Academics Calendar</p>
              </div>
              <div className="column">
                <h4>Registration</h4>
                <p>Course Registration</p><p>WishList</p>
                <p>Course Withdraw</p><p>MOOC Registration</p>
              </div>
            </div>
          )}
        </span>

        {/* ---- Examinations ---- */}
        <span className="nav-item">
          <button onClick={() => toggle('Examinations')}>Examinations</button>
          {activeMenu === 'Examinations' && (
            <div className="dropdown-menu">
              <div className="column">
                <h2 style={{ position: 'relative', top: '50px' }}>EXAMINATIONS</h2>
              </div>
              <div className="column">
                <h4>General</h4>
                <p>Marks</p><p>Grades</p><p>Regular Paper See/Rev</p>
                <p>Grade history</p><p>Code of Conduct</p>
              </div>
              <div className="column">
                <h4>Arrear - Regular Arrear / ReFAT</h4>
                <p>Registration</p><p>Registration Details</p>
                <p>Exam Schedule</p><p>Grade View</p><p>Paper See/Rev</p>
              </div>
              <div className="column">
                <h4>Online Examinations</h4>
                <p>Comprehensive Exam</p><p>Question Preview</p><p>Exam Information</p>
              </div>
              <div className="column">
                <h4>Make-up Exam</h4>
                <p>Registration</p><p>ME Exam Schedule</p>
              </div>
            </div>
          )}
        </span>

        {/* ---- Finance ---- */}
        <span className="nav-item">
          <button onClick={() => toggle('Finance')}>Finance</button>
          {activeMenu === 'Finance' && (
            <div className="dropdown-menu">
              <div className="column">
                <h2 style={{ position: 'relative', top: '50px' }}>FINANCE</h2>
              </div>
              <div className="column">
                <h4>Online Payments</h4>
                <p>Payments</p><p>Wallet Amount Add</p><p>Payment Receipts</p>
                <p>Fees Intimation</p><p>Online Transfer</p><p>Library Due</p>
              </div>
            </div>
          )}
        </span>

        {/* ---- Events ---- */}
        <span className="nav-item">
          <button onClick={() => toggle('Events')}>Events</button>
          {activeMenu === 'Events' && (
            <div className="dropdown-menu">
              <div className="column">
                <h2 style={{ position: 'relative', top: '50px' }}>EVENTS</h2>
              </div>
              <div className="column">
                <h4>General</h4>
                <p>SixSigma Certificate</p><p>Certificate Download</p>
                <h4>University Day</h4><p>eCertificates</p>
                <h4>Convocation</h4><p>Registration</p>
              </div>
              <div className="column">
                <h4>SW Events</h4>
                <p>Club/Chapter Enrollment</p><p>Event Requisition</p>
                <p>Event Attendance</p><p>Event Registration</p>
              </div>
              <div className="column">
                <h4>Riviera</h4>
                <p>Event Proposal Form</p>
              </div>
            </div>
          )}
        </span>

        {/* ---- SAP/IR ---- */}
        <span className="nav-item">
          <button onClick={() => toggle('SAP/IR')}>SAP/IR</button>
          {activeMenu === 'SAP/IR' && (
            <div className="dropdown-menu">
              <div className="column">
                <h2 style={{ position: 'relative', top: '50px' }}>SAP/IR</h2>
              </div>
              <div className="column">
                <h4>SAP Application</h4>
                <p>SAP Project</p><p>Apply Credit Transfer</p>
              </div>
              <div className="column">
                <h4>International Relations (IR)</h4>
                <p>Student Inbound Request</p><p>Student Outbound Request</p>
              </div>
            </div>
          )}
        </span>

        {/* ---- Services ---- */}
        <span className="nav-item">
          <button onClick={() => toggle('Services')}>Services</button>
          {activeMenu === 'Services' && (
            <div className="dropdown-menu">
              <div className="column">
                <h2 style={{ position: 'relative', top: '50px' }}>SERVICES</h2>
              </div>
              <div className="column">
                <h4>General</h4>
                <p>Facility Registration</p><p>Transport Registration</p>
                <p>PAT Registration</p><p>Transcript Request</p>
                <p>Financial Assistance Scholarship</p><p>Achievements</p>
              </div>
              <div className="column">
                <h4>My Info</h4>
                <p>Profile</p><p>Credentials</p><p>Dayboarder Info</p>
                <p>Student Bank Info</p><p>My Scholarships</p>
              </div>
              <div className="column">
                <h4>Bonafide</h4>
                <p>Apply Bonafide</p>
                <h4>Library</h4>
                <p>Online Book Recommendation</p>
                <h4>Info Corner</h4>
                <p>Health Center Feedback</p><p>FAQ</p>
              </div>
            </div>
          )}
        </span>

        {/* ---- Marks & Attendance (hyperlink to MarksPage) ---- */}
        <span className="nav-item">
          <button
            onClick={() => { setActiveMenu(null); onNavigate('marks'); }}
            style={{ textDecoration: 'underline' }}
          >
            Marks &amp; Attendance
          </button>
        </span>
      </nav>

      <div className="user-profile">
        <div className="user-id">{student.rollNo}</div>
        <div className="avatar-circle">👤</div>
      </div>
    </header>
  );
}

export default Header;
