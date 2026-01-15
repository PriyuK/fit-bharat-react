import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Workouts from './pages/Workouts';
import DietPlans from './pages/DietPlans';
import About from './pages/About';
import WorkoutDetails from './pages/WorkoutDetails';
import DietDetails from './pages/DietDetails';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageWorkouts from './pages/admin/ManageWorkouts';
import ManageDietPlans from './pages/admin/ManageDietPlans';
import AdminSettings from './pages/admin/AdminSettings';
import ManageTasks from './pages/admin/ManageTasks';
import ManageHealthParameters from './pages/admin/ManageHealthParameters';
import ManageRoutineCheckups from './pages/admin/ManageRoutineCheckups';
import ManageHealthTips from './pages/admin/ManageHealthTips';
import Login from './pages/Login';
import Signup from './pages/Signup';
import TaskList from './pages/modules/TaskList';
import HealthParameters from './pages/modules/HealthParameters';
import RoutineCheckups from './pages/modules/RoutineCheckups';
import HealthTips from './pages/modules/HealthTips';
import AboutApp from './pages/modules/AboutApp';
import AboutDrLalit from './pages/modules/AboutDrLalit';
import ManageAboutApp from './pages/admin/ManageAboutApp';
import ManageAboutDoctor from './pages/admin/ManageAboutDoctor';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css'

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <div className="app-container">
            <Routes>
              {/* Admin Routes - Secured */}
              <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute requiredRole="admin"><ManageUsers /></ProtectedRoute>} />
              <Route path="/admin/workouts" element={<ProtectedRoute requiredRole="admin"><ManageWorkouts /></ProtectedRoute>} />
              <Route path="/admin/diet" element={<ProtectedRoute requiredRole="admin"><ManageDietPlans /></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute requiredRole="admin"><AdminSettings /></ProtectedRoute>} />
              <Route path="/admin/tasks" element={<ProtectedRoute requiredRole="admin"><ManageTasks /></ProtectedRoute>} />
              <Route path="/admin/health-parameters" element={<ProtectedRoute requiredRole="admin"><ManageHealthParameters /></ProtectedRoute>} />
              <Route path="/admin/checkups" element={<ProtectedRoute requiredRole="admin"><ManageRoutineCheckups /></ProtectedRoute>} />
              <Route path="/admin/tips" element={<ProtectedRoute requiredRole="admin"><ManageHealthTips /></ProtectedRoute>} />
              <Route path="/admin/about-app" element={<ProtectedRoute requiredRole="admin"><ManageAboutApp /></ProtectedRoute>} />
              <Route path="/admin/about-doctor" element={<ProtectedRoute requiredRole="admin"><ManageAboutDoctor /></ProtectedRoute>} />
              <Route path="/" element={<><Navigation /><Home /></>} />
              <Route path="/workouts" element={<><Navigation /><Workouts /></>} />
              <Route path="/workouts/:id" element={<><Navigation /><WorkoutDetails /></>} />
              <Route path="/diet" element={<><Navigation /><DietPlans /></>} />
              <Route path="/diet/:id" element={<><Navigation /><DietDetails /></>} />
              <Route path="/dashboard" element={
                <><Navigation /><ProtectedRoute requiredRole="user"><Dashboard /></ProtectedRoute></>
              } />
              <Route path="/login" element={<><Navigation /><Login /></>} />
              <Route path="/about" element={<><Navigation /><About /></>} />

              {/* New Modules Routes */}
              <Route path="/tasks" element={<><Navigation /><ProtectedRoute requiredRole="user"><TaskList /></ProtectedRoute></>} />
              <Route path="/health-stats" element={<><Navigation /><ProtectedRoute requiredRole="user"><HealthParameters /></ProtectedRoute></>} />
              <Route path="/checkups" element={<><Navigation /><ProtectedRoute requiredRole="user"><RoutineCheckups /></ProtectedRoute></>} />
              <Route path="/tips" element={<><Navigation /><HealthTips /></>} />
              <Route path="/about-app" element={<><Navigation /><AboutApp /></>} />
              <Route path="/about-dr-lalit" element={<><Navigation /><AboutDrLalit /></>} />
            </Routes>
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  )
}
export default App
