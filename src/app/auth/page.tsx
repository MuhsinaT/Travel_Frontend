"use client";

import { useState } from "react";
import "./auth.css";
import { registerUser, loginUser } from "../../api/authApi";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const router = useRouter();
  const handleOnchange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // console.log(formData);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const form = {
      email: formData.email,
      password: formData.password,
    };
  
    try {
      if (isLogin) {
        const res = await loginUser(form);
        console.log(res);
        if (res?.status === 200) {
          localStorage.setItem("token", res?.data?.token);
          localStorage.setItem("user", JSON.stringify(res?.data?.user));
          router.push("/home");
          window.dispatchEvent(new Event("authChanged"));
          Swal.fire({
            text: "Login SuccessFull",
            timer: 3000,
            position: "top-end",
            showConfirmButton: false,
            toast: true,
          });
        }
        else{
            Swal.fire({
          text: res?.data?.message || "Login failed",
          timer: 3000,
          position: "top-end",
          showConfirmButton: false,
          toast: true,
          icon: "error",
        });

        }
      } else {
        const res = await registerUser(formData);
        console.log(res);
        if (res?.status === 200) {
          Swal.fire({
            text: "Register SuccessFull",
            title: "login to continue",
            timer: 3000,
            position: "top-end",
            showConfirmButton: false,
            toast: true,
          });
        }
      }
    } catch (error: any) {
      Swal.fire({
        text: error.response?.data?.message || "Something went wrong",
        timer: 3000,
        position: "top-end",
        showConfirmButton: false,
        toast: true,
        icon: "error",
      });
    }
  };
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="logo">
          Trip<span>Spark</span>
        </h1>

        <h2 className="auth-title">{isLogin ? "Login" : "Register"}</h2>

        <form className="auth-form">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              onChange={handleOnchange}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            name="email"
            onChange={handleOnchange}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={handleOnchange}
          />

          <button type="button" className="submit-btn" onClick={handleSubmit}>
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="switch-text">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <span onClick={() => setIsLogin(false)}>Register</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)}>Login</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
