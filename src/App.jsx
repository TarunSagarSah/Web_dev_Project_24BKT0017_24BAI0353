import { useState } from 'react';
import Header from './Header.jsx';
import Dashboard from './Dashboard.jsx';
import Login from './Login.jsx';
import AdminEntry from './AdminEntry.jsx';
import MarksPage from './MarksPage.jsx';

const initialStudents = [
  { name: "Tarun",  rollNo: "24BKT0001", marks: { Math: 85, Physics: 78, Chemistry: 90, English: 88, CS: 95 }, attendance: 88 },
  { name: "Ratul",  rollNo: "24BAI0353", marks: { Math: 72, Physics: 80, Chemistry: 65, English: 77, CS: 88 }, attendance: 76 },
  { name: "Sneha",  rollNo: "24BKT0003", marks: { Math: 91, Physics: 85, Chemistry: 88, English: 92, CS: 97 }, attendance: 94 },
  { name: "Arjun",  rollNo: "24BKT0004", marks: { Math: 60, Physics: 55, Chemistry: 70, English: 65, CS: 75 }, attendance: 65 },
  { name: "Priya",  rollNo: "24BKT0005", marks: { Math: 78, Physics: 82, Chemistry: 79, English: 84, CS: 90 }, attendance: 82 },
];

function App() {
  const [page, setPage] = useState('login');        
  const [loggedIn, setLoggedIn] = useState(null);
  const [students, setStudents] = useState(initialStudents);

  const handleLogin = (student) => {
    const latest = students.find(s => s.name === student.name) || student;
    setLoggedIn(latest);
    setPage('dashboard');
  };

  const handleSaveAdmin = (updatedStudents) => {
    setStudents(updatedStudents);
    if (loggedIn) {
      const refreshed = updatedStudents.find(s => s.name === loggedIn.name);
      if (refreshed) setLoggedIn(refreshed);
    }
    setPage('login');
  };

  if (page === 'login')
    return <Login students={students} onLogin={handleLogin} onAdmin={() => setPage('admin')} />;

  if (page === 'admin')
    return <AdminEntry students={students} onSave={handleSaveAdmin} onBack={() => setPage('login')} />;

  if (page === 'marks')
    return (
      <>
        <Header student={loggedIn} onNavigate={setPage} />
        <MarksPage student={loggedIn} onBack={() => setPage('dashboard')} />
      </>
    );

  return (
    <>
      <Header student={loggedIn} onNavigate={setPage} />
      <Dashboard student={loggedIn} />
    </>
  );
}

export default App;
