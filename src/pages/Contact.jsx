
function Contact() {
  return (
    <main className="inner-page">
      <h1>Plan Your Trip</h1>
      <p>Tell us about your next travel adventure.</p>

      <form className="contact-form" onSubmit={(e) => {
        e.preventDefault();
        alert("Your travel inquiry has been submitted!");
        e.target.reset();
      }}>
        <label>Your Name</label>
        <input type="text" placeholder="Enter your name" required />

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Destination</label>
        <input type="text" placeholder="Where do you want to go?" required />

        <label>Travel Message</label>
        <textarea placeholder="Tell us about your travel plans" rows="4" required />

        <button type="submit" className="primary-button">
          Submit Inquiry
        </button>
      </form>
    </main>
  );
}

export default Contact;
