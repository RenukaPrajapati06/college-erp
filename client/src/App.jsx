import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import ManageStudents from './pages/ManageStudents';
import ManageFaculty from './pages/ManageFaculty';
import FacultyDashboard from './pages/FacultyDashboard';
import MarkAttendance from './pages/MarkAttendance';
import StudentDashboard from './pages/StudentDashboard';
import MyAttendance from './pages/MyAttendance';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';
import EnterMarks from './pages/EnterMarks';
import MyMarks from './pages/MyMarks';
import ManageTimetable from './pages/ManageTimetable';
import ViewTimetable from './pages/ViewTimetable';
import Notices from './pages/Notices';
import ManageAssignments from './pages/ManageAssignments';
import MyAssignments from './pages/MyAssignments';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<Login />} />

          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRole="admin">
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="students" element={<ManageStudents />} />
            <Route path="faculty" element={<ManageFaculty />} />
            <Route path="timetable" element={<ManageTimetable />} />
            <Route path="notices" element={<Notices />} />
          </Route>

          <Route
            path="/faculty-dashboard"
            element={
              <ProtectedRoute allowedRole="faculty">
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<FacultyDashboard />} />
            <Route path="mark-attendance" element={<MarkAttendance />} />
            <Route path="enter-marks" element={<EnterMarks />} />
            <Route path="timetable" element={<ViewTimetable />} />
            <Route path="notices" element={<Notices />} />
            <Route path="assignments" element={<ManageAssignments />} />
          </Route>

          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute allowedRole="student">
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<StudentDashboard />} />
            <Route path="attendance" element={<MyAttendance />} />
            <Route path="marks" element={<MyMarks />} />
            <Route path="timetable" element={<ViewTimetable />} />
            <Route path="notices" element={<Notices />} />
            <Route path="assignments" element={<MyAssignments />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;