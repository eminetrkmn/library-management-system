import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const BorrowTracker = ({ currentUser }) => {
  const [records, setRecords] = useState([]);

  const fetchRecords = async () => {
    try {
      const res = await axios.get(`${API_URL}/borrow`);
      setRecords(res.data.filter(r => r.user.id === currentUser.id)); // Sadece mevcut kullanıcının kayıtları
    } catch (err) {
      console.error('Kayıtlar çekilirken hata oluştu', err);
    }
  };

  useEffect(() => {
    fetchRecords();
    
    // BookList'te ödünç alma olunca listeyi güncelle
    window.addEventListener('borrowUpdated', fetchRecords);
    return () => window.removeEventListener('borrowUpdated', fetchRecords);
  }, [currentUser]);

  const handleReturn = async (id) => {
    try {
      await axios.post(`${API_URL}/borrow/${id}/return`);
      alert('Kitap iade edildi!');
      fetchRecords();
    } catch (err) {
      alert('İade hatası');
    }
  };

  return (
    <div className="card">
      <h2>Kitap Takip Modülü</h2>
      <ul className="item-list">
        {records.map(record => (
          <li key={record.id} className="item">
            <div className="item-details">
              <h3>{record.book.title}</h3>
              <p>Alış Tarihi: {record.borrowDate}</p>
              <span className={`badge ${record.status === 'RETURNED' ? 'success' : 'warning'}`}>
                {record.status === 'RETURNED' ? 'İade Edildi' : 'Sizde'}
              </span>
            </div>
            {record.status === 'BORROWED' && (
              <button onClick={() => handleReturn(record.id)}>İade Et</button>
            )}
          </li>
        ))}
        {records.length === 0 && <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>Henüz kitap ödünç almadınız.</p>}
      </ul>
    </div>
  );
};

export default BorrowTracker;
