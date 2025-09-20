// import React from 'react'
// import RegisterForm from './Components/RegisterForm'
// import LoginForm from './Components/LoginForm'
// import { Route,Routes } from 'react-router-dom'
// import { useState } from 'react'
// import  Home  from './Home/Home'
// import BusList from './Components/BusList'
// import BusSeats from './Components/BusSeats'
// import UserBookings from './Components/UserBookings'
// import Wrapper from './Components/Wrapper'
// import Nav from './Nav/Nav'
// export const App = () => {
//    const [token, setToken] = useState(localStorage.getItem('token'))
//   const [userId, setUserId] = useState(localStorage.getItem('userId'));

//   const handleLogin = (token, userId)=>{
//     localStorage.setItem('token', token)
//     localStorage.setItem('userId', userId)
//     setToken(token)
//     setUserId(userId)
//   }
//   const handleLogout = ()=>{
//   localStorage.removeItem('token')
//   localStorage.removeItem('userId')
//   setToken(null)
//   setUserId(null)
//   setSelectedBusId(null)
// }
//   return (
//     <div>
//      <Nav></Nav>
//        <Wrapper token={token} handleLogout={handleLogout}>
    
//       <Routes>
//         <Route path='/' element={<Home></Home>}></Route>
//         <Route path='/register' element={<RegisterForm></RegisterForm>}></Route>
// <Route path='/login' element={<LoginForm onLogin={handleLogin}/>}/>
//  <Route path='/buslist' element={<BusList onSelectBus={(id)=>setSelectedBusId(id)} token={token}/>} />
//     <Route path='/bus/:busId' element={<BusSeats token={token}/>} />
//       <Route path='/my-bookings' element={<UserBookings token={token} userId={userId} />} />
//       </Routes>
//       </Wrapper>
    
//     </div>
//   )
// }



// code

import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import RegisterForm from './Components/RegisterForm';
import LoginForm from './Components/LoginForm';
import BusList from './Components/BusList';
import BusSeats from './Components/BusSeats';
import UserBookings from './Components/UserBookings';
import { Routes, Route } from 'react-router-dom';
import Wrapper from './Components/Wrapper';
import Home from './Home/Home';
import Nav from './Nav/Nav';
import { useNavigate } from 'react-router-dom';


export const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userId, setUserId] = useState(localStorage.getItem('userId'));
  const [selectedBusId, setSelectedBusId] = useState(null);

  const navigate_login=useNavigate()
  const handleLogin = (token, userId) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userId', userId);
    setToken(token);
    setUserId(userId);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    setToken(null);
    setUserId(null);
    setSelectedBusId(null);
    navigate_login('/login')
  };

  return (
  
      <div>
        {/* Add Navbar at the top level */}
        <Nav token={token} handleLogout={handleLogout} />
        
        {/* Add padding to content to account for fixed navbar */}
        <div style={{ paddingTop: '80px' }}>
          <Routes>
              
            
            <Route path='/' element={<Home />} />
            <Route path='/register' element={<RegisterForm />} />
            <Route path='/login' element={<LoginForm onLogin={handleLogin} />} />
            {/* <Route path='/buslist' element={
              <Wrapper token={token} handleLogout={handleLogout}>
                <BusList onSelectBus={(id) => setSelectedBusId(id)} token={token} />
              </Wrapper>
            } /> */}
            <Route path='/buslist' element={<BusList></BusList>}></Route>
            <Route path='/bus/:busId' element={
              <Wrapper token={token} handleLogout={handleLogout}>
                <BusSeats token={token} />
              </Wrapper>
            } />
            <Route path='/my-bookings' element={
              <Wrapper token={token} handleLogout={handleLogout}>
                <UserBookings token={token} userId={userId} />
              </Wrapper>
            } />
          
          </Routes>
        </div>
      </div>
    
  );
};
