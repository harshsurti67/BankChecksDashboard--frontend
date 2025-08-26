// // 
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Auth = ({ type, setToken }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     user_email: "",
//     password: "",
//   });

//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       if (type === "register") {
//         // Signup API
//         await axios.post("http://127.0.0.1:8000/api/signup/", {
//           name: formData.name,
//           user_email: formData.user_email,
//           password: formData.password,
//         });
//         alert("Signup successful! Please log in.");
//         navigate("/login");

//       } else {
//         // Login API
//         const res = await axios.post("http://127.0.0.1:8000/api/login/", {
//           user_email: formData.user_email,
//           password: formData.password,
//         });

//         if (res.data.message === "Login successful") {
//           localStorage.setItem("user_email", formData.user_email);
//           setToken("dummy-token"); // or real token if you later add JWT
//           navigate("/dashboard");
//         } else {
//           setError("Invalid credentials");
//         }
//       }
//     } catch (err) {
//       console.error("Auth error:", err);
//       setError("Something went wrong. Try again.");
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
//       <h2 className="text-2xl font-bold text-center mb-6">
//         {type === "register" ? "Register" : "Login"}
//       </h2>

//       {error && (
//         <p className="text-red-500 text-center mb-4">{error}</p>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {type === "register" && (
//           <input
//             type="text"
//             name="name"
//             placeholder="Name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//             className="w-full p-2 border rounded"
//           />
//         )}

//         <input
//           type="email"
//           name="user_email"
//           placeholder="Email"
//           value={formData.user_email}
//           onChange={handleChange}
//           required
//           className="w-full p-2 border rounded"
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//           className="w-full p-2 border rounded"
//         />

//         <button
//           type="submit"
//           className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
//         >
//           {type === "register" ? "Register" : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Auth;
