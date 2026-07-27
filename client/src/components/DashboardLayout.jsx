import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = (path) => {
    const isActive = location.pathname === path;
    return `block px-4 py-2.5 rounded-lg text-sm font-medium transition ${
      isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700 hover:text-white'
    }`;
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col p-5">
        <h1 className="text-xl font-bold mb-1">College ERP</h1>
        <p className="text-xs text-slate-400 mb-6">
          {user?.name} <span className="uppercase text-blue-400">({user?.role})</span>
        </p>

        <nav className="flex flex-col gap-1 flex-1">
          {user?.role === 'admin' && (
            <>
              <Link to="/admin-dashboard" className={linkClass('/admin-dashboard')}>Dashboard</Link>
              <Link to="/admin-dashboard/students" className={linkClass('/admin-dashboard/students')}>Students</Link>
              <Link to="/admin-dashboard/faculty" className={linkClass('/admin-dashboard/faculty')}>Faculty</Link>
              <Link to="/admin-dashboard/timetable" className={linkClass('/admin-dashboard/timetable')}>Timetable</Link>
              <Link to="/admin-dashboard/notices" className={linkClass('/admin-dashboard/notices')}>Notices</Link>
            </>
          )}
          {user?.role === 'faculty' && (
            <>
              <Link to="/faculty-dashboard" className={linkClass('/faculty-dashboard')}>Dashboard</Link>
              <Link to="/faculty-dashboard/mark-attendance" className={linkClass('/faculty-dashboard/mark-attendance')}>Mark Attendance</Link>
              <Link to="/faculty-dashboard/enter-marks" className={linkClass('/faculty-dashboard/enter-marks')}>Enter Marks</Link>
              <Link to="/faculty-dashboard/timetable" className={linkClass('/faculty-dashboard/timetable')}>Timetable</Link>
              <Link to="/faculty-dashboard/notices" className={linkClass('/faculty-dashboard/notices')}>Notices</Link>
              <Link to="/faculty-dashboard/assignments" className={linkClass('/faculty-dashboard/assignments')}>Assignments</Link>
            </>
          )}
          {user?.role === 'student' && (
            <>
              <Link to="/student-dashboard" className={linkClass('/student-dashboard')}>Dashboard</Link>
              <Link to="/student-dashboard/attendance" className={linkClass('/student-dashboard/attendance')}>My Attendance</Link>
              <Link to="/student-dashboard/marks" className={linkClass('/student-dashboard/marks')}>My Marks</Link>
              <Link to="/student-dashboard/timetable" className={linkClass('/student-dashboard/timetable')}>Timetable</Link>
              <Link to="/student-dashboard/notices" className={linkClass('/student-dashboard/notices')}>Notices</Link>
              <Link to="/student-dashboard/assignments" className={linkClass('/student-dashboard/assignments')}>Assignments</Link>
            </>
          )}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm font-medium transition"
        >
          Logout
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 p-8 overflow-x-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;