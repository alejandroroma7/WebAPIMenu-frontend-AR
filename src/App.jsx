import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import MenuList from './pages/MenuList'
import MenuCreate from './pages/MenuCreate'
import MenuEdit from './pages/MenuEdit'
import PrivateRoute from './auth/PrivateRoute'
import { useContext } from 'react'
import { AuthContext } from './auth/AuthContext';

export default function App() {
  const { token, logout } = useContext(AuthContext)

  return (
    <BrowserRouter>
      <div className="container">
        <nav style={{ marginBottom: 12 }}>
          <Link to="/">Login</Link>
          <Link to="/menu">Go to the Menus</Link>
          {token && <button onClick={logout} className='closeButton'>Close session</button>}
        </nav>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/menu" element={<PrivateRoute><MenuList /></PrivateRoute>} />
          <Route path="/menu/create" element={<PrivateRoute><MenuCreate /></PrivateRoute>} />
          <Route path="/menu/edit/:id" element={<PrivateRoute><MenuEdit /></PrivateRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
