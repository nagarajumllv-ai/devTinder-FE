import { Route, Routes } from 'react-router'
import './App.css'
import Body from './Pages/Body'
import Login from './Pages/Login'
import Feed from './Pages/Feed'
import ProtectedRoute from './components/ProtectedRoute'
import Connections from './Pages/Connections'
import Requests from './Pages/Requests'
import Signup from './Pages/Signup'
import axios from "axios";


axios.defaults.withCredentials = true;


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Body />}>

          <Route element={<ProtectedRoute />}>
            <Route path='/' Component={Feed} />
          </Route>

          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<Signup />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<div>profile page</div>} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/connections" element={<Connections />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/requests" element={<Requests />} />
          </Route>

        </Route>
      </Routes>
    </>
  )
}

export default App
