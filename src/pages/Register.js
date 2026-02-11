import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { fetchMe, registerUser } from "../store/authSlice";

import { ROUTES } from "../constants/routes";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6)
});

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const res = await dispatch(registerUser(data));
    if (res.meta.requestStatus === "fulfilled") {
      await dispatch(fetchMe());
      navigate(ROUTES.clientURL.DASHBOARD);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 shadow rounded w-96"
      >
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        {error && <p className="text-red-600 mb-2">{error}</p>}

        <input
          {...register("name")}
          placeholder="Name"
          className="border p-2 w-full mb-2"
        />
        <p className="text-red-500 text-sm">{errors.name?.message}</p>

        <input
          {...register("email")}
          placeholder="Email"
          className="border p-2 w-full mb-2"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>

        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-2"
        />
        <p className="text-red-500 text-sm">{errors.password?.message}</p>

        <button
          disabled={loading}
          className="bg-green-600 text-white w-full p-2 rounded mt-2"
        >
          {loading ? "Creating..." : "Register"}
        </button>

        <p className="text-sm mt-3">
          Already have an account?{" "}
          <Link className="text-blue-600" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
