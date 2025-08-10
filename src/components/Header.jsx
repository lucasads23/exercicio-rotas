import { Link } from "react-router-dom"

function Header() {
  return (
    <header>
      <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/quem-somos">Quem Somos</Link>
          <Link to="/contato">Contato</Link>
      </nav>
    </header>
  )
}

export default Header