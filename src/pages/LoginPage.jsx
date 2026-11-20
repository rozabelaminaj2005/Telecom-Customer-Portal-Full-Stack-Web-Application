import LoginHero from "../components/Login-CreateAccount/LoginHero";
import Input from "../components/ui/inputs";
import Button from "../components/ui/button";
import { useState } from "react";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { users } from "../config/index";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");
  useEffect(() => {
    if (!error) return;

    const timer = setTimeout(() => {
      setError("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [error]);

  const handleSignIn = (e) => {
    const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const allUsers = [...users, ...savedUsers];
    const user = allUsers.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );
    if (user) {
      setError("");
      localStorage.setItem("token", user.email);
      localStorage.setItem("currentCart", JSON.stringify(user));
      console.log("success!");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="grid grid-cols-2 min-h-screen">
      <LoginHero />

      <div className="flex flex-col  justify-center min-h-screen font-serif  ">
        <div className="w-full max-w-md mx-auto  ">
          <div className="mb-4 text-lg text-center">
            <p className="font-bold">Welcome back</p>
            <p className="text-gray-500">Sign in to manage your One account.</p>
          </div>

          <div className="flex flex-col items-center justify-center gap-3">
            <div className="mb-3 w-full max-w-sm">
              <div className="mt-3 text-base">
                <Input
                  label="Email address"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="mb-3 w-full max-w-sm">
              <div>
                <Input
                  label="Password "
                  type="password"
                  placeholder="Enter password "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="w-full max-w-sm min-w-50">
              <Button
                text="Sign In"
                onClick={handleSignIn}
                className="text-sm bg-white text-indigo-500 border border-indigo-500 hover:bg-indigo-50 hover:text-indigo-600  hover:border-indigo-200 cursor-pointer"
              />
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mt-3 ">
            <p className="text-gray-400">New to one?</p>
            <Link to="/create-account" className="text-indigo-500 ">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
