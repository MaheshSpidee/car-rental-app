import { useState } from "react";

import { FormData } from "../models/signup.model";
import { FormErrors } from "../models/signup.model";
import { Navigate, NavLink, useNavigate } from "react-router-dom";
import { registerUser, postApiWithoutToken } from "../services/apiService";

const SignUpPage = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    middleName: "",
    lastName: "",
    userName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState("");
  const [formErrors, setFormErrors] = useState<FormErrors>({});

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const errors: any = {};
    if (!formData.firstName) errors.firstName = "First name is required";
    if (!formData.lastName) errors.lastName = "Last name is required";
    if (!formData.email) errors.email = "Email is required";
    if (!formData.phone) errors.phone = "Phone number is required";
    if (!formData.password) errors.password = "Password is required";
    if (formData.password !== formData.confirmPassword)
      errors.confirmPassword = "Passwords do not match";
    return errors;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);
    setFormErrors({});

    try {
      const response: any = await postApiWithoutToken("/users/register-renter", formData);
      if (response?.code == 200) {
        setSuccess(true);
        setFailure("");
        setFormData({
          firstName: "",
          middleName: "",
          lastName: "",
          userName: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
        });

        setTimeout(() => {
          navigate("/");
        }, 3000);
      } else {
        setSuccess(false);
        setFailure(response?.message);
      }
    } catch (err) {
      console.log("🚀 ~ handleSubmit ~ err:", err)
      setError("An error occurred while registering");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center bg-cover bg-center"
      style={{ backgroundImage: 'url("https://www.bentleymotors.com/content/dam/bm/websites/bmcom/bentleymotors-com/homepage/launch/Mulliner%20Article%20Teaser%204.jpg/_jcr_content/renditions/original.image_file.1024.439.file/Mulliner%20Article%20Teaser%204.jpg")' }}
    >
      {/* Left section with title */}
      <div className="w-1/2 flex justify-center items-center">
        <h1 className="text-white text-8xl font-bold">Drive My<span className="text-red-500">Car</span></h1>
      </div>

      {/* Right section with form */}
      <div className="w-1/2 flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-transparent shadow-md rounded px-8 pt-6 pb-8 mb-4 w-[550px]"
        >
          <h2 className="text-2xl font-bold mb-6 text-center text-white">Signup Form</h2>

          {success && (
            <p className="text-green-500 mb-4">Registration successful!</p>
          )}
          {failure && (
            <p className="text-red-500 mb-4">{failure}</p>
          )}
          {error && <p className="text-red-500 mb-4">{error}</p>}

          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="firstName"
              >
                First Name
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {formErrors.firstName && (
                <p className="text-red-500 text-xs italic">
                  {formErrors.firstName}
                </p>
              )}
            </div>

            <div className="w-full md:w-1/2 px-3">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="lastName"
              >
                Last Name
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {formErrors.lastName && (
                <p className="text-red-500 text-xs italic">
                  {formErrors.lastName}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full md:w-1/2 px-3">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="middleName"
              >
                Middle Name
              </label>
              <input
                id="middleName"
                name="middleName"
                type="text"
                value={formData.middleName}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
            </div>

            <div className="w-full md:w-1/2 px-3">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="userName"
              >
                Username
              </label>
              <input
                id="userName"
                name="userName"
                type="text"
                value={formData.userName}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full md:w-1/2 px-3">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="email"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {formErrors.email && (
                <p className="text-red-500 text-xs italic">
                  {formErrors.email}
                </p>
              )}
            </div>

            <div className="w-full md:w-1/2 px-3">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="phone"
              >
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="text"
                value={formData.phone}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {formErrors.phone && (
                <p className="text-red-500 text-xs italic">
                  {formErrors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full md:w-1/2 px-3">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="password"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {formErrors.password && (
                <p className="text-red-500 text-xs italic">
                  {formErrors.password}
                </p>
              )}
            </div>

            <div className="w-full md:w-1/2 px-3">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="confirmPassword"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {formErrors.confirmPassword && (
                <p className="text-red-500 text-xs italic">
                  {formErrors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="submit"
              disabled={loading}
            >
              {loading ? "Loading..." : "Sign Up"}
            </button>

            <NavLink
              to="/login"
              className="inline-block align-baseline font-bold text-sm text-white hover:text-blue-800"
            >
              Already have an account? Login
            </NavLink>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;
