
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './component/Navigation.jsx'
import Users from './Pages/Users.jsx'
import UserProfile from './Pages/UserProfile.jsx'
import NotFound from './Pages/NotFound.jsx'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Contact from './Pages/Contact.jsx'

import './App.css'


function App() {


  return (
    <Router>
      <div>
      <Navigation/>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/users" element={<Users />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/users/:userId" element={<UserProfile />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
