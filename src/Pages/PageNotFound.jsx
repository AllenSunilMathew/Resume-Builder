import React from 'react'
import { Link } from "react-router-dom";
function PageNotFound() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>404</h1>
      <p style={{ opacity: 0.8, marginBottom: "1rem" }}>
        Oops—this page doesn’t exist.
      </p>
      <Link to="/" style={{

        padding: "0.6rem 1rem",
        borderRadius: "0.75rem",
        textDecoration: "none",
        border: "1px solid #ccc"
      }}>
        ⬅ Back to Home
      </Link>
    </div>
  )
}

export default PageNotFound
