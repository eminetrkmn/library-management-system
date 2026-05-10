import React, { useState } from 'react'
import BookList from './components/BookList'
import BorrowTracker from './components/BorrowTracker'

function App() {
  const [currentUser] = useState({ id: 1, name: 'Test Kullanıcısı' }); // Mock login for demo

  return (
    <div className="app-container">
      <header>
        <h1>Kütüphane Yönetim Sistemi</h1>
        <p>Gerçek zamanlı arama, envanter yönetimi ve kitap takip modülü</p>
      </header>

      <main className="dashboard">
        <BookList currentUser={currentUser} />
        <BorrowTracker currentUser={currentUser} />
      </main>
    </div>
  )
}

export default App
