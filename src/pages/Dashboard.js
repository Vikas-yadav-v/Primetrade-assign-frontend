import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchMe } from "../store/authSlice";
import Navbar from "../components/Navbar";
import { ROUTES } from "../constants/routes";

export default function Dashboard() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state?.auth?.user);

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        {user && (
          <div className="mt-4 bg-white shadow p-4 rounded">
            <p><b>Name:</b> {user?.name}</p>
            <p><b>Email:</b> {user?.email}</p>
          </div>
        )}

        <Link
          to={ROUTES.clientURL.TASKS}
          className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Manage Tasks
        </Link>
      </div>
    </div>
  );
}
