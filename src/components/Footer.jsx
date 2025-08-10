import { Link } from "react-router-dom"

function Footer () {
  return (
    <footer>
      <p>© 2023 Minha Aplicação. Todos os direitos reservados.</p>
      <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/quem-somos">Quem Somos</Link>
          <Link to="/contato">Contato</Link>
      </nav>
    </footer>
  )
}

export default Footer