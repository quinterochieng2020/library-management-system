import { Link, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function Navbar() {
  const { count } = useReadingList();
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem("token"));

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav>
      <Link to="/">Library</Link>
      <Link to="/book-space">Book a space</Link>
      <Link to="/reading-list" aria-label={`Reading list, ${count} ${count === 1 ? "book" : "books"}`}>
        Reading list ({count})
      </Link>
      {loggedIn ? (
        <button onClick={logout}>Log out</button>
      ) : (
        <>
          <Link to="/login">Log in</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
