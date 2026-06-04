import React, { useState } from 'react'
import { saveContactForm } from '../axios';

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

const handlechange=(e) =>{
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
}

//when i click submit button i want to send form data to backend and save it in database
//you call the fetch method here only 
const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await saveContactForm(formData);

        console.log(response);
            alert("Message sent successfully!");

            setFormData({
                name: "",
                email: "",
                message: ""
            });
        }
     catch (error) {
        console.error(error);
        alert("Failed to send message");
    }
}; 

  return (
    <form onsubmit={handleSubmit}>
      <label>Name</label>
      <input type="text" name="name" onChange={handlechange}  value={formData.name}/><br/><br/>
      <label>Email</label>
      <input type="email" name="email" onChange={handlechange} value={formData.email} /> <br/><br/>    
      <label>Message</label>
      <textarea cols="30" rows="5" name="message" onChange={handlechange} value={formData.message}></textarea><br/><br/> 
      <button type="submit">Submit</button>
    </form>
  )
}

export default Contact