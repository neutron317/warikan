import { BrowserRouter, Routes, Route } from 'react-router-dom'
import GroupList from './pages/GroupList'
import GroupDetail from './pages/GroupDetail'

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GroupList />} />
        <Route path="/groups/:id" element={<GroupDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
