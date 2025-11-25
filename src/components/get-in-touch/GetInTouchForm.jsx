import React, { useState } from 'react'

const GetInTouchForm = () => {
    
 const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
    // Optionally clear the form
    // setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className='get-in-touch-form max-w-[850px] mx-auto'>
        <form onSubmit={handleSubmit}>
            <div className='form-field-container flex flex-wrap gap-6'>
                <div className='w-[calc(50%-12px)]'>
                    <input onChange={handleChange} value={formData.name} type="text" name="name" id="name" placeholder='name' 
                    className='w-full h-10 border-b border-white/50 capitalize focus:outline-0'/>
                </div>
                <div className='w-[calc(50%-12px)]'>
                    <input onChange={handleChange} value={formData.email} type="email" name="email" id="email" placeholder='email'
                    className='w-full h-10 border-b border-white/50 capitalize focus:outline-0' />
                </div>
                <div className='w-full'>
                    <input onChange={handleChange} value={formData.subject} type="text" name="subject" id="subject" placeholder='subject'
                    className='w-full h-10 border-b border-white/50 capitalize focus:outline-0'/>
                </div>
                <div className='w-full'>
                <textarea onChange={handleChange} value={formData.message} name="message" id="" cols="30" placeholder='message' 
                className='w-full h-[200px] border-b border-white/50 capitalize focus:outline-0'>
                </textarea> 
                </div>
                <div className='w-full text-center'>
                    <button type="submit" className='text-base capitalize inline-block border border-white px-12 py-2 rounded-4xl transition-all transition-duration-300 ease-linear hover:bg-theme'>send mail</button>
                </div>
            </div>
        </form>
    </div>
  )
}

export default GetInTouchForm