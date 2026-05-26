import { BrowserRouter, Routes, Route } from 'react-router-dom'
import GroupList from './pages/GroupList'
import GroupDetail from './pages/GroupDetail'
import Header from './components/Header'

export default function Router() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-green-50">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<GroupList />} />
            <Route path="/groups/:id" element={<GroupDetail />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
