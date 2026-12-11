import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  User,
  AtSign,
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

export default function Register() {
  const navigate = useNavigate();

  const { register } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!/^[a-zA-Z0-9_]{3,30}$/.test(form.username)) {
      newErrors.username =
        "Use 3–30 letters, numbers or underscores";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (
      form.password.length < 8 ||
      new TextEncoder().encode(form.password).length > 72
    ) {
      newErrors.password =
        "Use at least 8 characters and at most 72 bytes";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const user = await register({
        fullName: form.fullName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Welcome to WonderVerse!");

      navigate(
        user.onboardingCompleted
          ? "/home"
          : "/onboarding",
        { replace: true }
      );
    } catch (error) {
      const response = error.response?.data;

      if (response?.errors) {
        setErrors(response.errors);
      }

      toast.error(
        response?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "fullName",
      label: "Full name",
      placeholder: "Enter your full name",
      icon: User,
      type: "text",
      autoComplete: "name",
      maxLength: 100,
    },
    {
      name: "username",
      label: "Username",
      placeholder: "Choose your explorer name",
      icon: AtSign,
      type: "text",
      autoComplete: "username",
      maxLength: 30,
    },
    {
      name: "email",
      label: "Email address",
      placeholder: "you@example.com",
      icon: Mail,
      type: "email",
      autoComplete: "email",
      maxLength: 150,
    },
    {
      name: "password",
      label: "Password",
      placeholder: "Create a strong password",
      icon: Lock,
      type: showPassword ? "text" : "password",
      autoComplete: "new-password",
      maxLength: 72,
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      placeholder: "Confirm your password",
      icon: Lock,
      type: showPassword ? "text" : "password",
      autoComplete: "new-password",
      maxLength: 72,
    },
  ];

  return (
    <AuthLayout>
      <div className="auth-heading">
        <span className="small-tag">
          BEGIN YOUR JOURNEY
        </span>

        <h2>Create your account</h2>

        <p>
          Your next great experience starts here.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="auth-form"
        noValidate
      >
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <div
              className="form-group"
              key={field.name}
            >
              <label htmlFor={field.name}>
                {field.label}
              </label>

              <div className="input-wrapper">
                <Icon size={18} />

                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleChange}
                  autoComplete={field.autoComplete}
                  maxLength={field.maxLength}
                  aria-invalid={Boolean(
                    errors[field.name]
                  )}
                  required
                />

                {field.name === "password" && (
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={
                      showPassword
                        ? "Hide passwords"
                        : "Show passwords"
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
                )}
              </div>

              {errors[field.name] && (
                <span className="field-error">
                  {errors[field.name]}
                </span>
              )}
            </div>
          );
        })}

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
              Creating your account...
            </>
          ) : (
            <>
              Begin your journey
              <ArrowRight size={19} />
            </>
          )}
        </button>
      </form>

      <p className="auth-switch">
        Already a member?{" "}
        <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}