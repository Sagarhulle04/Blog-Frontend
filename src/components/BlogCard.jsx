import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";

function BlogCard({ blog, currentUser, onDelete }) {
  const [blogState, setBlogState] = useState(blog);
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);

  const token = localStorage.getItem("blog");

  // Since likes could be populated objects or strings, we normalize to check if current user liked it
  const isLiked = blogState.likes?.some((like) => {
    if (typeof like === "string") return like === currentUser?._id;
    return like?._id === currentUser?._id || like === currentUser?._id;
  });

  const handleLike = async () => {
    if (!currentUser) return toast.info("Please login to like");
    try {
      const res = await axios.put(
        `https://final-blog-uzg2.onrender.com/likeBlog/${blog._id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setBlogState(res.data.post);
    } catch (error) {
      toast.error("Failed to like post");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!currentUser) return toast.info("Please login to comment");
    if (!commentText.trim()) return;

    try {
      const res = await axios.put(
        `https://final-blog-uzg2.onrender.com/commentBlog/${blog._id}`,
        {
          comment: commentText,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      // Update local state to include new comment
      setBlogState({
        ...blogState,
        comments: [...blogState.comments, res.data.comment],
      });
      setCommentText("");
    } catch (error) {
      toast.error("Failed to post comment");
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Are you sure you want to delete this comment?"))
      return;
    try {
      await axios.delete(
        `https://final-blog-uzg2.onrender.com/deleteComment/${blog._id}/${commentId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setBlogState({
        ...blogState,
        comments: blogState.comments.filter((c) => c._id !== commentId),
      });
      toast.success("Comment deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete comment");
    }
  };

  const isAuthor = currentUser?._id === blogState.author?._id;

  return (
    <Card className="mb-4 shadow-sm custom-card">
      <Card.Header className="d-flex align-items-center bg-white border-0 pt-3">
        {blogState.author?.photoURL ? (
          <img
            src={blogState.author.photoURL}
            alt={blogState.author.name}
            className="rounded-circle me-2"
            style={{ width: "40px", height: "40px", objectFit: "cover" }}
          />
        ) : (
          <div
            className="rounded-circle bg-secondary me-2 d-flex align-items-center justify-content-center text-white"
            style={{ width: "40px", height: "40px" }}
          >
            {blogState.author?.name?.charAt(0) || "U"}
          </div>
        )}
        <div className="flex-grow-1">
          <h6 className="mb-0">{blogState.author?.name || "Unknown Author"}</h6>
        </div>
        {isAuthor && (
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => onDelete(blog._id)}
          >
            Delete
          </Button>
        )}
      </Card.Header>

      {blogState.postURL && (
        <Card.Img
          variant="top"
          src={blogState.postURL}
          alt={blogState.title}
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />
      )}

      <Card.Body>
        <Card.Title>{blogState.title}</Card.Title>
        <Card.Text style={{ whiteSpace: "pre-wrap" }}>
          {blogState.content}
        </Card.Text>

        <div className="d-flex align-items-center mb-3">
          <Button
            variant={isLiked ? "primary" : "outline-primary"}
            className="me-3 rounded-pill px-3"
            onClick={handleLike}
          >
            {isLiked ? "❤️ Liked" : "🤍 Like"}{" "}
            <span className="badge bg-light text-dark ms-1">
              {blogState.likes?.length || 0}
            </span>
          </Button>
          <Button
            variant="outline-secondary"
            className="rounded-pill px-3"
            onClick={() => setShowComments(!showComments)}
          >
            💬 Comments{" "}
            <span className="badge bg-light text-dark ms-1">
              {blogState.comments?.length || 0}
            </span>
          </Button>
        </div>

        {showComments && (
          <div className="mt-3 pt-3 border-top">
            <h6 className="mb-3">Comments</h6>
            <div
              className="mb-3"
              style={{ maxHeight: "200px", overflowY: "auto" }}
            >
              {blogState.comments?.length > 0 ? (
                blogState.comments.map((c, i) => (
                  <div
                    key={i}
                    className="d-flex mb-2 align-items-start bg-light p-2 rounded justify-content-between"
                  >
                    <div className="d-flex">
                      {c.user?.photoURL && (
                        <img
                          src={c.user.photoURL}
                          alt={c.user.name}
                          className="rounded-circle me-2 mt-1"
                          style={{
                            width: "30px",
                            height: "30px",
                            objectFit: "cover",
                          }}
                        />
                      )}
                      <div>
                        <strong
                          className="d-block"
                          style={{ fontSize: "0.9rem" }}
                        >
                          {c.user?.name || "User"}
                        </strong>
                        <span style={{ fontSize: "0.9rem" }}>{c.comment}</span>
                      </div>
                    </div>
                    {currentUser?._id === c.user?._id && (
                      <Button
                        variant="link"
                        className="text-danger p-0 ms-2 text-decoration-none"
                        onClick={() => handleDeleteComment(c._id)}
                        style={{ fontSize: "0.8rem" }}
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-muted small">
                  No comments yet. Be the first!
                </p>
              )}
            </div>

            {currentUser && (
              <Form onSubmit={handleComment} className="d-flex">
                <Form.Control
                  type="text"
                  placeholder="Write a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="me-2 rounded-pill"
                />
                <Button
                  type="submit"
                  variant="primary"
                  className="rounded-pill px-4"
                >
                  Post
                </Button>
              </Form>
            )}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default BlogCard;
