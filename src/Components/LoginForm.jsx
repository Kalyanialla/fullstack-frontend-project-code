// import React, {use, useState} from 'react'
// import axios from 'axios'

// const LoginForm = ({onLogin}) => {
//     const [form, setForm] = useState({
//         username:'', password:''
//     })
//     const[ message, setMessage] = useState('')

//     const handleChange =(e)=>{
//         setForm({...form, [e.target.name]: e.target.value})
//     }

// const handleSubmit =async(e)=>{
//     e.preventDefault()
//     try {
//         const response = await axios.post('http://localhost:8000/api/login/', form)
//         setMessage('Login Success')

//         if(onLogin){
//             onLogin(response.data.token, response.data.user_id)
//         }

//     } catch (error) {
//             setMessage("login Failed")
//     }
// }


//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <div>
//                 <label>Username</label>
//                 <input type="text" name='username' value={form.username} onChange={handleChange}/><br/>
               
//                 <label>Password</label>
//                 <input type="password" name='password' value={form.password} onChange={handleChange}/><br/>
//                 <button type = 'submit'>Login</button>
//             {message && <p>{message}</p>}
//             </div>
//         </form>
      
//     </div>
//   )
// }

// export default LoginForm







// tostyly
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './LoginForm.css';

const LoginForm = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/login/', form);

      const { token, user_id } = response.data;

      // Call parent callback to save token/userId
      if (onLogin) onLogin(token, user_id);

      // Show success toast
      toast.success('Login Successful!', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Navigate to bus list after short delay
      setTimeout(() => navigate('/buslist'), 1000);

    } catch (error) {
      // Show error toast
      toast.error(
        error.response?.data?.message || 'Login Failed. Check your credentials.',
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <ToastContainer />
      <div className="login-card">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your BusBooker account</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className={`login-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? <div className="spinner"></div> : 'Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Don't have an account? <a href="/register">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
