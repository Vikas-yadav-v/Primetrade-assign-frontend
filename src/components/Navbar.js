import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";
import { clearTasks } from "../store/task/taskSlice";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../constants/routes";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearTasks());
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center p-4 bg-gray-900 text-white">
      <Link to={ROUTES.clientURL.DASHBOARD} className="font-bold">
        Todo
      </Link>

      <div className="flex items-center gap-4">
        {user && <span className="text-sm">Hi, {user.name}</span>}
        <button
          onClick={handleLogout}
          className="bg-red-600 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
