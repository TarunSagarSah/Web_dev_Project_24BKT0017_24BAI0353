import { useState } from 'react';

const SUBJECTS = ["Math", "Physics", "Chemistry", "English", "CS"];

function AdminEntry({ students, onSave, onBack }) {
  const [data, setData] = useState(students.map(s => ({ ...s, marks: { ...s.marks } })));

  const updateMark = (idx, subject, value) => {
    const updated = [...data];
    updated[idx] = { ...updated[idx], marks: { ...updated[idx].marks, [subject]: Number(value) } };
    setData(updated);
  };
  const updateAttendance = (idx, value) => {
    const updated = [...data];
    updated[idx] = { ...updated[idx], attendance: Number(value) };
    setData(updated);
  };
  return (
    <div style={{ padding: '20px', overflowX: 'auto' }}>
      <h2 style={{ marginBottom: '16px' }}>Admin — Enter Marks &amp; Attendance</h2>

      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', fontSize: '0.85rem', minWidth: '700px', width: '100%' }}>
        <thead>
          <tr style={{ background: '#243b55', color: 'white' }}>
            <th style={{ textAlign: 'left', minWidth: '80px' }}>Student</th>
            {SUBJECTS.map(s => <th key={s} style={{ minWidth: '70px' }}>{s}</th>)}
            <th style={{ minWidth: '90px' }}>Attendance %</th>
          </tr>
        </thead>
        <tbody>
          {data.map((student, idx) => (
            <tr key={idx} style={{ background: idx % 2 === 0 ? '#fafafa' : 'white' }}>
              <td><strong>{student.name}</strong></td>
              {SUBJECTS.map(sub => (
                <td key={sub}>
                  <input
                    type="number" min="0" max="100"
                    value={student.marks[sub]}
                    onChange={e => updateMark(idx, sub, e.target.value)}
                    style={{ width: '55px', padding: '3px', textAlign: 'center', border: '1px solid #ccc' }}
                  />
                </td>
              ))}
              <td>
                <input
                  type="number" min="0" max="100"
                  value={student.attendance}
                  onChange={e => updateAttendance(idx, e.target.value)}
                  style={{ width: '55px', padding: '3px', textAlign: 'center', border: '1px solid #ccc' }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
        <button
          onClick={() => onSave(data)}
          style={{ padding: '8px 20px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Save &amp; Return to Login
        </button>
        <button onClick={onBack} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AdminEntry;
