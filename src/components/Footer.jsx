// src/components/Footer.jsx
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <p>&copy; {year} CodeCraft Labs. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
