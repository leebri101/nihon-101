import { NavLink, Route, Routes } from 'react-router-dom'
import Explore from './pages/Explore'
import Lists from './pages/Lists'
import Assistant from './pages/Assistant'
import Trip from './pages/Trip'

const tabs = [['/', 'Explore'], ['/lists', 'My lists'], ['/assistant', 'Assistant'], ['/trip', 'Trip']]

export default function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<Explore />} />
          <Route path="/lists" element={<Lists />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/trip" element={<Trip />} />
        </Routes>
      </main>
      <nav>{tabs.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}</nav>
    </>
  )
}
