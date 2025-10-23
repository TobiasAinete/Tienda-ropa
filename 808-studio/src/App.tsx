import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/nav/Footer'
import Cart from '@/components/cart/Cart'
import Home from '@/pages/Home'
import Shop from '@/pages/Shop'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/collections" element={<Shop />} />
            <Route path="/about" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-4xl font-bold">About Page</h1></div>} />
            <Route path="/contact" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-4xl font-bold">Contact Page</h1></div>} />
          </Routes>
        </main>
        <Footer />
        <Cart />
      </div>
    </Router>
  )
}

export default App
