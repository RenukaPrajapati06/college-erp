import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, Outlet } from 'react-router-dom';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{ width: '220px', background: '#1e293b', color: 'white', padding: '20px' }}>
        <h3 style={{ marginBottom: '30px' }}>College ERP</h3>
        <p style={{ fontSize: '14px', opacity: 0.7 }}>Logged in as: {user?.name} ({user?.role})</p>
        <nav style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
  {user?.role === 'admin' && (
    <>
      <Link to="/admin-dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
      <Link to="/admin-dashboard/students" style={{ color: 'white', textDecoration: 'none' }}>Students</Link>
      <Link to="/admin-dashboard/faculty" style={{ color: 'white', textDecoration: 'none' }}>Faculty</Link>
      <Link to="/admin-dashboard/timetable" style={{ color: 'white', textDecoration: 'none' }}>Timetable</Link>
      <Link to="/admin-dashboard/notices" style={{ color: 'white', textDecoration: 'none' }}>Notices</Link>
    </>
  )}
  {user?.role === 'faculty' && (
  <>
    <Link to="/faculty-dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
    <Link to="/faculty-dashboard/mark-attendance" style={{ color: 'white', textDecoration: 'none' }}>Mark Attendance</Link>
    <Link to="/faculty-dashboard/enter-marks" style={{ color: 'white', textDecoration: 'none' }}>Enter Marks</Link>
    <Link to="/faculty-dashboard/timetable" style={{ color: 'white', textDecoration: 'none' }}>Timetable</Link>
    <Link to="/faculty-dashboard/notices" style={{ color: 'white', textDecoration: 'none' }}>Notices</Link>
    <Link to="/faculty-dashboard/assignments" style={{ color: 'white', textDecoration: 'none' }}>Assignments</Link>
  </>
)}
{user?.role === 'student' && (
  <>
    <Link to="/student-dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
    <Link to="/student-dashboard/attendance" style={{ color: 'white', textDecoration: 'none' }}>My Attendance</Link>
    <Link to="/student-dashboard/marks" style={{ color: 'white', textDecoration: 'none' }}>My Marks</Link>
    <Link to="/student-dashboard/timetable" style={{ color: 'white', textDecoration: 'none' }}>Timetable</Link>
    <Link to="/student-dashboard/notices" style={{ color: 'white', textDecoration: 'none' }}>Notices</Link>
    <Link to="/student-dashboard/assignments" style={{ color: 'white', textDecoration: 'none' }}>Assignments</Link>
  </>
)}
</nav>
        <button onClick={handleLogout} style={{ marginTop: '40px', padding: '8px 16px' }}>
          Logout
        </button>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: '30px' }}>
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;