import './contactForm.css'
const ContactForm = () => {
  return (
    <div className='container'>
      <h2>Contact Us</h2>
      <form className="contact-form">
        <label>Name:</label>
        <input className='text-input' type="text" name="name" placeholder="Your Name" required />
         <label>Phone:</label>
        <input className='text-input' type="phone" name="phone" placeholder="Your Phone No." required />
       
        <label>Email:</label>
        <input className='text-input' type="email" name="email" placeholder="Your Email" required />
        <label>Message:</label>
        <textarea cols={6} rows={8} className='text-input' name="message" placeholder="Your Message" value={"Hello, Business Team. I am interested in this property and require more details or a viewing schedule. Property Code: [7293]"} required></textarea>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ContactForm;
