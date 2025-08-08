import './App.css'
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom'
import Login from './features/auth/Login'
import Register from './features/auth/Register'
import GroupList from './features/chat/GroupList'
import GroupDetail from './features/chat/GroupDetail'

function App() {


  return (
    <div className='bg-slate-50 flex gap-4'>
{/* 
      <Link to="/login">login</Link>
      <Link to="/register">register</Link>
      <Link to="/group">group</Link> */}
      
      {/* Sidebar */}
      <aside className='w-64 bg-white shadow-md p-4'>
          <nav className='flex flex-col gap-2'>
            <Link to="/login" className="hover:text-blue-600">Login</Link>
            <Link to="/register" className="hover:text-blue-600">Register</Link>
            <Link to="/group" className="hover:text-blue-600">Group</Link>
          </nav>
      </aside>

      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        {/* <Route path="/chat" element={<Chat token={token}/>} /> */}
        <Route path="/group" element={<GroupList/>} />
        <Route path="/group/:groupid" element={<GroupDetail/>} />

      </Routes>

    </div>


  )
}

export default App
