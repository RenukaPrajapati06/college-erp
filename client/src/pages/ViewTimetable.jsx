import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const ViewTimetable = () => {
  const [entries, setEntries] = useState([]);
  const [department, setDepartment] = useState('Computer Science');
  const [semester, setSemester] = useState('4');
  const [section, setSection] = useState('A');

  const fetchTimetable = async () => {
    try {
      const res = await API.get('/timetable/view', { params: { department, semester, section } });
      setEntries(res.data);
    } catch (error) {
      toast.error('Failed to load timetable');
    }
  };

  useEffect(() => {
    fetchTimetable();
  }, []);

  return (
    <div>
      <h2>Timetable</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
        <input placeholder="Semester" value={semester} onChange={(e) => setSemester(e.target.value)} />
        <input placeholder="Section" value={section} onChange={(e) => setSection(e.target.value)} />
        <button onClick={fetchTimetable}>Load</button>
      </div>

      {entries.length === 0 && <p>No timetable found for this selection.</p>}

      {entries.map((entry) => (
        <div key={entry._id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
          <strong>{entry.day}</strong>
          <ul>
            {entry.periods.map((p, i) => (
              <li key={i}>{p.time} — {p.subject}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default ViewTimetable;