
function Header() {
  return (
    <header style={{ 
      backgroundColor: "#222", 
      // top: 0,
      // position: "sticky",
      color: "white", 
      padding: "15px", 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center" 
    }}>
      <h2>Tech IT Institude</h2>
      <nav>
        <a href="#" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Home</a>
        <a href="#" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>About</a>
        <a href="#" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Contact</a>
      </nav>
    </header>
  )
}

export default Header
