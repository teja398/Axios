import { useState } from "react";
import axios from "axios";

function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Sending...");
    try {
      const response = await axios.post("https://jsonplaceholder.typicode.com/posts", {
        title,
        body,
      });
      console.log(response.data);
      setMessage("✅ Post added successfully!");
      setTitle("");
      setBody("");
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to add post!");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", textAlign: "center" }}>
      <h2>Add New Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", margin: "10px 0", padding: "8px" }}
          required
        />
        <textarea
          placeholder="Enter body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{ width: "100%", margin: "10px 0", padding: "8px" }}
          required
        />
        <button type="submit" style={{ padding: "10px 20px" }}>
          Submit
        </button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default AddPost;
