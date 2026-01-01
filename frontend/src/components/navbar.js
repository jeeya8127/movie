import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/feed">Feed</Link> | 
      <Link to="/recommend">Recommendations</Link>
    </nav>
  );
}

export default Navbar;
