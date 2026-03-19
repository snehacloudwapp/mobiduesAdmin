import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Button from "../ui/button/Button";
import validation from "../../validations/SignInForm";
import { login, SetAuth } from "../../api/services/Auth";
import { useNavigate } from "react-router-dom";
export default function SignInForm() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    "email": "",
    "password": ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault()

    const result = validation(formData);

    if (!result.valid) {
      toast.error(result.message);
      return;
    }

    try {
      const res = await login(formData);
      console.log(res)

      SetAuth(res);
      toast.success("Login successful");
      setTimeout(() => {
        navigate("/");
      }, 800);

    } catch (error) {
      console.log(error);
      toast.error("Invalid email or password");
    }
  };


  let handleChange = (e, key) => {
    let data = { ...formData };
    data[key] = e.target.value;
    setFormData({ ...formData, ...data });
  }
  return (
    <div className="flex min-h-screen w-full items-center justify-center px-4 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-2 text-xl font-semibold text-gray-800">
            Sign In
          </h1>
          <p className="text-sm text-gray-500">
            Enter your email and password to continue
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <Label>
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="admin@gmail.com"
              autoComplete="email"

              value={formData.email}
              onChange={(e) => handleChange(e, "email")}
            />
          </div>

          {/* Password */}
          <div>
            <Label>
              Password <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="123456"
                autoComplete="current-password"
                value={formData.password}
                onChange={(e) => handleChange(e, "password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? (
                  <EyeIcon className="size-5" />
                ) : (
                  <EyeCloseIcon className="size-5" />
                )}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full" size="sm" variant="signIn">
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
}
