import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import Button from "../components/ui/button/Button";
import { IoMdLogOut } from "react-icons/io";
import { LogOut } from "../api/services/Auth";


function AppHeader({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();

        if (!inputRef.current) return;

        const isFocused = document.activeElement === inputRef.current;

        if (isFocused) {
          inputRef.current.blur();
        } else {
          inputRef.current.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const logout = () => {
    console.log("Logout clicked");
    LogOut();
    navigate("/sign-in", { replace: true });
  };


  return (
    <header className="sticky top-0 z-50 flex w-full bg-white border-b border-gray-200 h-18">
      <div className="flex items-center justify-between w-full px-4 py-3">

        {/* Hamburger */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex items-center justify-center w-10 h-10 border border-gray-200 rounded-lg"
        >
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
            <path
              d="M1 1H19M1 7H19M1 13H19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        {/* Right side placeholder */}
        <div className="flex gap-5 items-center">


          <div>
            <Button
              type="button"
              className="w-full"
              size="sm"
              variant="logout"
              startIcon={<IoMdLogOut size={18} />}
              onClick={logout}>
              Logout
            </Button>
          </div>

          {/* Logo
          <Link to="/">
            <img src="../images/logo/dayhike-logo.png" alt="Logo" className="h-8" />
          </Link> */}
        </div>
      </div>
    </header>
  );
}

export default AppHeader;
