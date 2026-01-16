import React, { useState } from 'react'
import './Navbar.css'


const Navbar = () => {
//const [action ,setAction] = useState("Login");
//   return (
//      <div className= 'container'>
//       <div className='header'>
//         <div className='text'>{action}</div>
//         <div classname ="underline"></div>
//       </div>
//       <div className='inputs'>
//       {action==="Login"?<div></div>:<div className='input'>
//           <input type ="text" placeholder ="name" />
//           </div>

       
//           <div classname ="inputs">
//             <input type ="email"  placeholder='email id' />
//             </div> 
//             <div className=' inputs'>

//               <input type ="password" placeholder='password' />
//             </div>
//       </div>
//         <div className="forgot-password">Lost Password? <span>Click here</span></div>
      
//       <div classname ="submit-container">
//         <div classname ={action==="Login"?"submit gray":"submit"}onClick={()=>{setAction("sign up")}}>Sign up</div>
//         <div classname ={action==="sign up"?"submit gray":"submit"}onClick={()=>{setAction("Login")}}>Login</div>

//       </div>
//      </div>

  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // Add authentication logic here
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="login-btn">Sign In</button>
        </form>
        <p className="signup-text">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>

);
};
    export default Navbar



















































     
     
     






