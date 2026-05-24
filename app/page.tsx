import Navbar from '@/components/navbar';
import Container from '@/components/container';
import Interest from '@/components/interest';
import Hobies from '@/components/hobies';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="wrapper">
      <Navbar />

      {/* Hero Header Section */}
      <section className="heroSection">
        <div className="heroContent">
          <span className="badge">AI &amp; Machine Learning</span>
          <h1>Hi, I'm Kripa Mirchandani.</h1>
          <h2>Building intelligent systems & scalable architectures.</h2>
          <p>
            I am a Computer Science engineering student specializing in Artificial Intelligence and Machine Learning.
            I focus on optimizing core algorithms, engineering clean backend systems, and exploring high-reliability technical frameworks.
          </p>
          <a href="#contact" className="ctaButton">Let’s connect</a>
        </div>
      </section>
          
        
      

      {/* Reusable Container Sections */}
      <Container id="about" title="Core Interests">
        <Interest />
      </Container>

      <Container id="hobbies" title="Personal Pursuits">
        <Hobies />
      </Container>

      {/* Contact Form Section */}
      <Container id="contact" title="Get In Touch">
        <div className="contactWrapper">
          <p className="contactSubtitle">
            Interested in collaborating, technical research, or discussing open engineering opportunities? Drop me a message.
          </p>
          <form className="form">
            <div className="formGroup">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" required />
            </div>
            <div className="formGroup">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" required />
            </div>
            <div className="formGroup">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={5} required></textarea>
            </div>
            <button type="submit" className="submitBtn">Send Message</button>
          </form>
        </div>
      </Container>

      <Footer />
    </div>
  );
}