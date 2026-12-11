import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import AuthLayout from "../../components/AuthLayout";

import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);

    try {
      const user = await login({
        email: form.email.trim(),
        password: form.password,
      });

      toast.success(
        `Welcome back, ${user.fullName}!`
      );

      navigate(
        user.onboardingCompleted
          ? "/home"
          : "/onboarding",
        { replace: true }
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="auth-heading">
        <span className="small-tag">
          YOUR ADVENTURE CONTINUES
        </span>

        <h2>Welcome back</h2>

        <p>
          Ready to discover something wonderful?
        </p>
      </div>

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >
        <div className="form-group">
          <label htmlFor="email">
            Email address
          </label>

          <div className="input-wrapper">
            <Mail size={18} />

            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              maxLength={150}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="password">
            Password
          </label>

          <div className="input-wrapper">
            <Lock size={18} />

            <input
              id="password"
              type={
                showPassword ? "text" : "password"
              }
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              maxLength={72}
              required
            />

            <button
              type="button"
              className="icon-button"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="primary-button"
          disabled={loading}
        >
          {loading ? (
            <>
              <LoaderCircle
                size={20}
                className="spin"
              />
              Signing in...
            </>
          ) : (
            <>
              Enter WonderVerse
              <ArrowRight size={19} />
            </>
          )}
        </button>
      </form>

      <p className="auth-switch">
        New to WonderVerse?{" "}
        <Link to="/register">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}