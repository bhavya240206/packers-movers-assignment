function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Form Submitted Successfully!");
  };

  return (
    <section className="contact" id="contact">

      <h2>Contact Us</h2>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          placeholder="Enter Your Name"
          required
        />

        <input
          type="tel"
          placeholder="Enter Phone Number"
          required
        />

        <select required>

          <option value="">
            Select Service
          </option>

          <option>
            House Shifting
          </option>

          <option>
            Office Relocation
          </option>

          <option>
            Vehicle Transport
          </option>

        </select>

        <button type="submit">
          Submit
        </button>

      </form>
    </section>
  );
}

export default Contact;