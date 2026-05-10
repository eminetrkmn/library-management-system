import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const BookList = ({ currentUser }) => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');

  const fetchBooks = async (query = '') => {
    try {
      const res = await axios.get(`${API_URL}/books${query ? `?search=${query}` : ''}`);
      setBooks(res.data);
    } catch (err) {
      console.error('Kitaplar çekilirken hata oluştu', err);
    }
  };

  useEffect(() => {
    // Gerçek zamanlı arama için debounce kullanılabilir, basitlik adına direkt tetikliyoruz
    const delay = setTimeout(() => fetchBooks(search), 300);
    return () => clearTimeout(delay);
  }, [search]);

  const handleBorrow = async (bookId) => {
    try {
      await axios.post(`${API_URL}/borrow`, { userId: currentUser.id, bookId });
      alert('Kitap başarıyla ödünç alındı!');
      fetchBooks(search); // Listeyi güncelle
      window.dispatchEvent(new Event('borrowUpdated')); // Diğer bileşeni tetikle
    } catch (err) {
      alert(err.response?.data || 'Ödünç alma hatası');
    }
  };

  return (
    <div className="card">
      <h2>Envanter & Arama</h2>
      <input 
        type="text" 
        placeholder="Kitap veya yazar ara..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul className="item-list">
        {books.map(book => (
          <li key={book.id} className="item">
            <div className="item-details">
              <h3>{book.title}</h3>
              <p>{book.author} | ISBN: {book.isbn}</p>
              <p>Stok: {book.availableCopies} / {book.totalCopies}</p>
            </div>
            <button 
              onClick={() => handleBorrow(book.id)}
              disabled={book.availableCopies === 0}
            >
              {book.availableCopies > 0 ? 'Ödünç Al' : 'Tükendi'}
            </button>
          </li>
        ))}
        {books.length === 0 && <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>Kitap bulunamadı.</p>}
      </ul>
    </div>
  );
};

export default BookList;
