import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import './App.css';
import laceImg from './bgs.png';

const laceStyle = {
 position: 'fixed',
  left: 0,
  width: '100%',
  height: '70px',           // เพิ่มจาก 80px
  backgroundImage: `url(${laceImg})`,
  backgroundRepeat: 'repeat-x',
  backgroundSize: 'auto 500px',  // ให้ตรงกับ height
  backgroundPosition: 'center',
  pointerEvents: 'none',
  zIndex: 999,
  mixBlendMode: 'multiply',
};

function App() {
  const [text, setText] = useState('');
  const [myPosts, setMyPosts] = useState([]);
  const [userId, setUserId] = useState('');

  useEffect(() => {
    let id = localStorage.getItem('guest_id');
    if (!id) {
      id = 'usr_' + Math.random().toString(36).substring(7);
      localStorage.setItem('guest_id', id);
    }
    setUserId(id);
    fetchData(id);
  }, []);

  const fetchData = async (id) => {
    const { data } = await supabase
      .from('comments')
      .select('*')
      .eq('sender_id', id)
      .order('created_at', { ascending: false });
    setMyPosts(data || []);
  };

  const handleSend = async () => {
    if (!text.trim()) return;
    const { error } = await supabase
      .from('comments')
      .insert([{ content: text, sender_id: userId }]);
    if (!error) {
      setText('');
      fetchData(userId);
    }
  };

  return (
    <div>
      {/* ขอบบน — กลับหัว */}
      <div style={{ ...laceStyle, top: 0, transform: 'scaleY(-1)' }} />

      <div className="container">
        <div className="card">
          <h1 className="title">Write your idea down for me </h1>
          <p className="id-badge">ID: {userId}</p>
          
          <div className="input-group">
            <textarea 
              value={text} 
              onChange={(e) => setText(e.target.value)}
              placeholder="Share your ideas with me !!"
            />
            <button onClick={handleSend}>Cast your wish to your angel</button>
          </div>

          <div className="list">
            <h3>ദ്ദി◝ ⩊ ◜.ᐟ</h3>
            {myPosts.length === 0 
              ? <p className="empty-msg">No records found.</p> 
              : myPosts.map(item => (
                  <div key={item.id} className="item">{item.content}</div>
                ))
            }
          </div>
        </div>
      </div>

      {/* ขอบล่าง */}
      <div style={{ ...laceStyle, bottom: 0 }} />
    </div>
  );
}

export default App;