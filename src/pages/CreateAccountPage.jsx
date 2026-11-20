import LoginHero from "../components/Login-CreateAccount/LoginHero";
import Input from "../components/ui/inputs";
import Button from "../components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
/*import { users } from "../config";*/

function CreateAccountPage() {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");
  useEffect(() => {
    if (!error) return;

    const timer = setTimeout(() => {
      setError("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [error]);

  const handleCreateAccount = (e) => {
    e.preventDefault();

    if (
      !name ||
      !lastName ||
      !email ||
      !phoneNumber ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all credentials.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const newUser = {
      name: name,
      lastName: lastName,
      email: email,
      phoneNumber: phoneNumber,
      password: password,
    };
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));
    localStorage.setItem("token", email);
    localStorage.setItem("currentCart", JSON.stringify(newUser));

    setName("");
    setLastName("");
    setEmail("");
    setPhoneNumber("");
    setPassword("");
    setConfirmPassword("");

    console.log("Account created successfully!");
    navigate("/dashboard");
  };

  return (
    <div className="grid grid-cols-2 min-h-screen">
      <LoginHero />

      <div className="flex flex-col  justify-center min-h-screen font-serif  ">
        <div className="w-full max-w-md mx-auto  ">
          <div className="mb-4 text-lg text-center">
            <p className="font-bold">Create your account</p>
            <p className="text-gray-500">Join One and manage everything in one place.</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="mb-3 w-full max-w-sm">
              <Input
                label="First name"
                type="text"
                placeholder="First name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-3 w-full max-w-sm">
              <Input
                label="Last name"
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <div className="mb-3 w-full max-w-sm">
              <Input
                label="Email address"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-3 w-full max-w-sm">
              <Input
                label="Phone number"
                type="tel"
                placeholder="Enter phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>
            <div className="mb-3 w-full max-w-sm">
              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="mb-3 w-full max-w-sm">
              <Input
                label="Confirm password"
                type="password"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}
            <div className="w-full max-w-sm min-w-50">
              <Button
                text="Create account"
                onClick={handleCreateAccount}
                className="text-sm bg-white text-indigo-600 border border-indigo-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 cursor-pointer"
              />
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mt-3">
            <p className="text-gray-400">Already have an account?</p>
            <Link to="/" className="text-indigo-600 ">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateAccountPage;
