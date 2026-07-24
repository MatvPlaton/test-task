import { Navigate, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import WardrobeAddPage from './features/wardrobe/pages/WardrobeAddPage'
import WardrobeDetailPage from './features/wardrobe/pages/WardrobeDetailPage'
import WardrobeListPage from './features/wardrobe/pages/WardrobeListPage'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/wardrobe" replace />} />
        <Route path="/wardrobe" element={<WardrobeListPage />} />
        <Route path="/wardrobe/add" element={<WardrobeAddPage />} />
        <Route path="/wardrobe/:id" element={<WardrobeDetailPage />} />
        <Route path="*" element={<Navigate to="/wardrobe" replace />} />
      </Routes>
      <ToastContainer
        aria-label="Уведомления"
        position="top-right"
        autoClose={2800}
        theme="colored"
      />
    </>
  )
}

export default App
