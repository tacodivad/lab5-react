// src/App.jsx
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import "./App.css"; // keep default styles OR link style.css if copied over

function App() {
  const name = "Divad"; 

  useEffect(() => {
    document.title = `Welcome ${name} to CodeCraft intranet`;
  }, [name]);

  return (
    <>
      <Header />

      <Section title="Highlights">
        <h3>Remember to live out our values</h3>
        <ol>
          <li>Relentless Learning and Growth</li>
          <li>Creative Problem Solving</li>
          <li>Curiosity-Driven Exploration</li>
        </ol>

        <h3>Upcoming Events</h3>
        <ul>
          <li><b>Feb 7:</b> Employee Hack-a-ston</li>
          <li><b>Mar 7:</b> Food Bank Volunteering</li>
          <li><b>Apr 4:</b> Company Retreat</li>
        </ul>
      </Section>

      <Section title="Latest Event">
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis animi
          laudantium eos atque sed debitis eum deleniti cumque saepe aut voluptatibus.
        </p>
        <img
          src="https://plus.unsplash.com/premium_photo-1709247069711-068d383b8497?q=80&w=2970"
          alt="Kickball outing"
          style={{ width: "35%" }}
        />
        <img
          src="https://plus.unsplash.com/premium_photo-1661429511577-b165fc04718f?q=80&w=2971"
          alt="Happy Hour"
          style={{ width: "35%" }}
        />
      </Section>

      <Footer />
    </>
  );
}

export default App;
