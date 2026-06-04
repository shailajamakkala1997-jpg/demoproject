//to call the all the axios methods in one place we create this file and export all the methods from here and import this file in the components where we want to use the axios methods

import axios from 'axios';
const baseURL = import.meta.env.VITE_BASE_URL;


 export const saveContactForm = async(formData) => {
    //doughtfull code write in the try catch block
    try{
        await axios.post('${baseURL}/save/contact', formData);
        alert('Form submitted successfully!');
    }
    catch(error){
        console.error('Error submitting form:', error);
        alert('Failed to submit form. Please try again later.');
    }   
    }
    // export {saveContactForm};