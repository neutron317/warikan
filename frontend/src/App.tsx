import { BrowserRouter, Routes, Route } from 'react-router-dom'
import GroupList from './pages/GroupList'
import GroupDetail from './pages/GroupDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GroupList />} />
        <Route path="/groups/:id" element={<GroupDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
