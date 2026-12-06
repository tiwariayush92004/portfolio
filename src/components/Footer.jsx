import "../styles/footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {<p>© {year} Ayush Tiwari.</p> }
    </footer>
  );
}

export default Footer;