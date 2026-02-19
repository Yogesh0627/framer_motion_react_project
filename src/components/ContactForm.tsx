import React, { useState } from 'react'
import { toast } from 'sonner'

const ContactForm = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    })

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault()

        const {name, email, message} = formData
        if(!name || !email || !message){
            toast.error("Please fill in all the details");
            return
        }

        const response = await new Promise((resolve, reject)=>{
            setTimeout(()=>{
                resolve("API  Call Successfull")
            },1000)
        })

        if(response){
            toast.success("Form Submitted Successfully")
        }else{
            toast.error("Something went wrong")
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
        setFormData({...formData, [e.target.name]: e.target.value})
    }
  return (
    <form action="" method="post" onSubmit={handleSubmit} className='flex flex-col py-10 gap-5 max-w-lg mx-auto'>
        <div className='flex flex-col gap-2'>
            <label htmlFor="name" className='text-sm font-medium tracking-tight text-neutral-600'>Full name</label>
              <input id='name' type="text" name='name' placeholder='Yogesh Chauhan' className='px-2 py-1 rounded-md text-sm focus:ring-black focus:ring-2  focus:outline-none' style={{ boxShadow: "var(--shadow1)" }} onChange={handleChange} />
        </div>
        <div className='flex flex-col gap-2'>
            <label htmlFor="email" className='text-sm font-medium tracking-tight text-neutral-600'>Email</label>
              <input id='email' type="text" name='email' placeholder='yogesh@gmail.com' className='px-2 py-1 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black' style={{ boxShadow: "var(--shadow1)" }} onChange={handleChange} />
        </div>
        <div className='flex flex-col gap-2'>
            <label htmlFor="message" className='text-sm font-medium tracking-tight text-neutral-600'>Message</label>
              <textarea id='message' name='message' placeholder='Write a message ...' rows={5} className='resize-none px-2 py-1 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black' style={{ boxShadow: "var(--shadow1)" }} onChange={handleChange} />
        </div>

        <button type='submit' className='rounded-md bg-text-primary px-4 py-2 text-white'>Send message</button>
    </form>
  )
}

export default ContactForm