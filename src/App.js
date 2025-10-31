import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  timeout: 2000,
  headers: { 'X-Custom-Header': 'foobar' }
});


function App() {
  const [contactData , setContactData] = useState({
    name:null,
    email:null,
    message:null,
  })
  const onChange = (e)=>{
      setContactData({ ...contactData ,[e.target.name]: e.target.value})
  }
 
  const handleSubmit = (e) =>{
    e.preventDefault()
    console.log( "test_data " ,contactData)
    const response = axiosInstance.post('/testuser/form', contactData)
  .then(function (response) {
    console.log(response);
  })
  .catch(function (error) {
    console.log(error);
  });

    
  }
  return (
    <div className="App">
   <form onSubmit={handleSubmit} style={{marginTop:"120px"}}>
   

  
    <label>Name</label>
    <input name="name" onChange={onChange}/>
     <label>Email</label>
    <input name="email"  onChange={onChange}/>
     <label>Message</label>
    <textarea name="message" onChange={onChange}  />
    <button type="submit">Submit</button>
  
   </form>
    </div>
  );
}

export default App;
