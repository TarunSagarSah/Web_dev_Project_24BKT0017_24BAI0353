const SUBJECTS = ["Math", "Physics", "Chemistry", "English", "CS"];

function MarksPage({ student, onBack }) {
  const avg = (Object.values(student.marks).reduce((a, b) => a + b, 0) / SUBJECTS.length).toFixed(1);

  const getGrade = (m) => {
    if (m >= 90) return 'S';
    if (m >= 80) return 'A';
    if (m >= 70) return 'B';
    if (m >= 60) return 'C';
    if (m >= 50) return 'D';
    return 'F';
  };

  return (
    <div style={{ padding: '20px', marginTop: '90px', maxWidth: '600px', margin: '90px auto 0' }}>
      <h2 style={{ marginBottom: '6px' }}>Marks &amp; Attendance</h2>
      <p style={{ marginBottom: '18px', color: '#555' }}>{student.name} — {student.rollNo}</p>

      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%', marginBottom: '20px', fontSize: '0.9rem' }}>
        <thead>
          <tr style={{ background: '#243b55', color: 'white' }}>
            <th style={{ textAlign: 'left' }}>Subject</th>
            <th>Marks (out of 100)</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {SUBJECTS.map(sub => (
            <tr key={sub}>
              <td>{sub}</td>
              <td style={{ textAlign: 'center' }}>{student.marks[sub]}</td>
              <td style={{ textAlign: 'center' }}>{getGrade(student.marks[sub])}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr style={{ background: '#f0f0f0', fontWeight: 'bold' }}>
            <td>Average</td>
            <td style={{ textAlign: 'center' }}>{avg}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>

      <p>
        <strong>Attendance:</strong> {student.attendance}%
        {student.attendance < 75?
         <span style={{ color: 'red', marginLeft: '8px' }}>🥀Below 75% — Attendance shortage</span>
          : <span style={{ color: 'green', marginLeft: '8px' }}>✓ Sufficient</span>
        }
      </p>

      <button onClick={onBack} style={{ marginTop: '20px', padding: '8px 16px', cursor: 'pointer' }}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default MarksPage;
