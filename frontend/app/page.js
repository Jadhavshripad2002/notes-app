"use client";

import axios from "axios";
import { useState } from "react";

export default function Home() {

  const [isLogin, setIsLogin] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState("");
  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // REGISTER
  const registerUser = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      alert(res.data.message);

      setIsLogin(true);

    } catch (error) {

      console.log(error);

      alert(error.response.data.message);
    }
  };

  // LOGIN
  const loginUser = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      const userToken = res.data.token;

      setToken(userToken);

      alert("Login Success");

      getNotes(userToken);

    } catch (error) {

      console.log(error);

      alert(error.response.data.message);
    }
  };

  // GET NOTES
  const getNotes = async (userToken) => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/notes",
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      setNotes(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  // ADD NOTE
  const addNote = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/notes",
        {
          title,
          content,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Note Added");

      setTitle("");
      setContent("");

      getNotes(token);

    } catch (error) {

      console.log(error);
    }
  };

  // LOGOUT
  const logoutUser = () => {

    setToken("");

    setNotes([]);
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f4f4",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >

      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#333",
          }}
        >
          Notes App
        </h1>

        {!token ? (

          <div>

            {!isLogin && (

              <div>

                <input
                  type="text"
                  placeholder="Enter Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={inputStyle}
                />

              </div>
            )}

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />

            {!isLogin ? (

              <button
                onClick={registerUser}
                style={buttonStyle}
              >
                Register
              </button>

            ) : (

              <button
                onClick={loginUser}
                style={buttonStyle}
              >
                Login
              </button>
            )}

            <button
              onClick={() => setIsLogin(!isLogin)}
              style={{
                ...buttonStyle,
                backgroundColor: "#555",
                marginTop: "10px",
              }}
            >
              {isLogin
                ? "Go To Register"
                : "Go To Login"}
            </button>

          </div>

        ) : (

          <div>

            <input
              type="text"
              placeholder="Enter Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={inputStyle}
            />

            <textarea
              placeholder="Enter Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{
                ...inputStyle,
                height: "100px",
              }}
            />

            <button
              onClick={addNote}
              style={buttonStyle}
            >
              Add Note
            </button>

            <button
              onClick={logoutUser}
              style={{
                ...buttonStyle,
                backgroundColor: "red",
                marginTop: "10px",
              }}
            >
              Logout
            </button>

            <hr style={{ margin: "20px 0" }} />

            <h2>My Notes</h2>

            {notes.map((note) => (

              <div
                key={note._id}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "15px",
                  marginBottom: "15px",
                  backgroundColor: "#fafafa",
                }}
              >

                <h3
                  style={{
                    marginBottom: "10px",
                    color: "#222",
                  }}
                >
                  {note.title}
                </h3>

                <p
                  style={{
                    color: "#555",
                  }}
                >
                  {note.content}
                </p>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#0070f3",
  color: "white",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
};