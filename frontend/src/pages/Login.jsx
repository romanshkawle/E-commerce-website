import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [isLogin, setIsLogin] = useState(true); // Check karne ke liye ki form Login ka hai ya Signup ka
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate(); // Page change karne ke liye

  const handleSubmit = async (e) => {
    e.preventDefault(); // Page ko reload hone se rokne ke liye
    
    try {
      if (isLogin) {
        // --- LOGIN API CALL ---
        const response = await axios.post('http://localhost:5000/api/login', { email, password });
        alert(response.data.message);
        localStorage.setItem('token', response.data.token); // Token save karein
        navigate('/'); // Login successful hone par Home page par bhej dein
      } else {
        // --- SIGNUP API CALL ---
        const response = await axios.post('http://localhost:5000/api/signup', { name, email, password });
        alert(response.data.message);
        setIsLogin(true); // Signup hone ke baad login form dikhayein
      }
    } catch (error) {
      // Agar backend se koi error aaye (jaise galat password)
      alert(error.response?.data?.message || "Kuch gadbad ho gayi!");
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>{isLogin ? 'Login Karein' : 'Naya Account Banayein'}</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
        
        {/* Agar Signup kar rahe hain, tabhi Naam ka option dikhayein */}
        {!isLogin && (
          <input 
            type="text" 
            placeholder="Aapka Naam" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            style={{ padding: '10px', width: '250px' }}
          />
        )}
        
        <input 
          type="email" 
          placeholder="Email Address" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: '10px', width: '250px' }}
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ padding: '10px', width: '250px' }}
        />
        
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#f0c14b', border: '1px solid #a88734' }}>
          {isLogin ? 'Login' : 'Signup'}
        </button>

      </form>

      <p style={{ marginTop: '20px', cursor: 'pointer', color: 'blue', textDecoration: 'underline' }} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Naya account nahi hai? Yahan banayein." : "Pehle se account hai? Yahan login karein."}
      </p>
    </div>
  );
}

export default Login;