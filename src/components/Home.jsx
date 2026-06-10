import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { addBlogs } from "../store/slice/blog";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import BlogCard from "./BlogCard";

const Home = () => {
  const token = localStorage.getItem("blog");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const blog = useSelector((store) => store.blog);
  const user = useSelector((store) => store.user?.existingUser);

  async function fetchBlog() {
    try {
      const res = await axios.get(
        "https://final-blog-uzg2.onrender.com/allBlogs",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      console.log(res.data);
      dispatch(addBlogs(res.data.blog));
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
      navigate("/login");
    }
  }

  useEffect(() => {
    fetchBlog();
  }, []);

  const handleDelete = async (blogId) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      await axios.delete(
        `https://final-blog-uzg2.onrender.com27.0.0.1:3000/deleteBlog/${blogId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      toast.success("Blog deleted successfully");
      fetchBlog(); // Refetch blogs to update UI
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete blog");
    }
  };

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          {blog && blog.length > 0 ? (
            blog.map((b) => (
              <BlogCard
                key={b._id}
                blog={b}
                currentUser={user}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="text-center mt-5 text-muted">
              <h4>No blogs available.</h4>
              <p>Be the first to share your thoughts!</p>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};
export default Home;
