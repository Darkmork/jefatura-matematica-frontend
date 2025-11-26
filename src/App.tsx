import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { CircularProgress, Box } from '@mui/material'
import { useAuthStore } from './store/authStore'

// Pages cargadas directamente (críticas para el inicio)
import Home from './pages/Home'
import Login from './pages/Login'
import Layout from './components/Layout'

// Pages con lazy loading
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Activities = lazy(() => import('./pages/Activities'))
const Tasks = lazy(() => import('./pages/Tasks'))
const Observations = lazy(() => import('./pages/Observations'))
const Assessments = lazy(() => import('./pages/Assessments'))
const Paes = lazy(() => import('./pages/Paes'))
const Replacements = lazy(() => import('./pages/Replacements'))
const Calendar = lazy(() => import('./pages/Calendar'))
const Meetings = lazy(() => import('./pages/Meetings'))
const Reports = lazy(() => import('./pages/Reports'))

// Loading component
const PageLoader = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '60vh',
    }}
  >
    <CircularProgress size={60} />
  </Box>
)

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuthStore()
  return token ? <>{children}</> : <Navigate to="/login" />
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="activities" element={<Activities />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="observations" element={<Observations />} />
            <Route path="assessments" element={<Assessments />} />
            <Route path="paes" element={<Paes />} />
            <Route path="replacements" element={<Replacements />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="meetings" element={<Meetings />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
