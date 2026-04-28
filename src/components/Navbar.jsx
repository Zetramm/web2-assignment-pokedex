import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <h1>Pokédex</h1>

      <nav>
        <NavLink to="/pokedex">Pokédex</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;