import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import Googlelogo from '/assets/google.png';
import { postApiWithoutToken } from "../services/apiService";

const LoginPage = ({ login,setLoginprofile }: any) => {
  const [values, setValues] = useState({
    email: '',
    password: ''
  });

  const [errorMessage, setErrorMessage] = useState('');  
  const navigate = useNavigate();  

  const handleChange = (e: any) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    console.log("before being sent:", values);
    e.preventDefault();
    try {
      console.log("After request being sent:", values);
      const response: any = await postApiWithoutToken("/users/login", values);
      console.log("🚀 ~ handleSubmit ~ response:", response)
       
      if (response.code == 200) { 
        setErrorMessage('');
        setLoginprofile(true)
        localStorage.setItem("profile", JSON.stringify(response.data))
        window.location.reload();
        navigate("/");  
      } else {
        setErrorMessage(response.message || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.log("🚀 ~ handleSubmit ~ error:", error)
      setErrorMessage('An error occurred during login. Please try again.');
    }
    
    // setValues({ email: "", password: "" });
  };

  return (
    <div
      className="relative flex items-center justify-end h-screen bg-cover bg-center p-[100px]"
      style={{
        backgroundImage:
          "url('https://www.bentleymotors.com/content/dam/bm/websites/bmcom/bentleymotors-com/homepage/launch/Mulliner%20Article%20Teaser%204.jpg/_jcr_content/renditions/original.image_file.1024.439.file/Mulliner%20Article%20Teaser%204.jpg')",
      }}
    >
      <div className="absolute inset-0 text-white font-bold text-[100px] flex justify-start items-center ml-[100px]">
        Drive My <span className="text-red-500">Car</span>
      </div>

      <div className="relative bg-transparent p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-white flex justify-center">Login to Your Account</h2>

        {errorMessage && <p className="text-red-500 text-sm mb-4">{errorMessage}</p>} {/* Show error message */}

        <div className="mb-4">
          <label className="block text-white text-sm font-semibold mb-2" htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring focus:ring-blue-500"
            required
            value={values.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-white text-sm font-semibold mb-2" htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring focus:ring-blue-500"
            required
            value={values.password}
            onChange={handleChange}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit(e)}
          />
        </div>

        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mb-4" onClick={handleSubmit}>
          Login
        </button>

        <button className="w-full flex items-center justify-center bg-white text-black font-bold py-2 px-4 rounded" onClick={() => login()}>
          <img src={Googlelogo} className="h-8 w-8 mr-4" />
          Login with Google
        </button>

        <p className="mt-4 text-white text-sm text-center">
          Don't have an account? <NavLink to="/signup" className="text-blue-500 hover:underline">Sign up</NavLink>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
