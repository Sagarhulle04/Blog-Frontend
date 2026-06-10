import React, { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import Navbars from "./Navbars";
import { toast } from "react-toastify";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../store/slice/user";

const AppLayout = ({ children }) => {
  const token = localStorage.getItem("blog");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function fetchUser() {
    if (!token) return;
    try {
      const res = await axios.get(
        "https://final-blog-uzg2.onrender.com/profile",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      dispatch(addUser({ existingUser: res.data.message }));
    } catch (error) {
      if (error.response?.status === 400 || error.response?.status === 401) {
        localStorage.removeItem("blog");
        navigate("/login");
      }
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div>
      <Navbars />

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
