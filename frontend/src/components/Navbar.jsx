import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContent";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="p-4 bg-blue-700 text-white flex justify-between">
      <Link to="/">CryptoIntel</Link>
      <div>
        {user ? (
          <>
            <Link to="/dashboard" className="mr-4">
              Dashboard
            </Link>
            <button onClick={logout} className="bg-red-500 px-2 py-1 rounded">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="mr-4">
              Login
            </Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
