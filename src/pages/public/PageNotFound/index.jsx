import PageNotFoundBackground from "../../../assets/images/PageNotFoundBackground.png";
import { Link } from "react-router-dom";

function PageNotFound({ isLoggedIn }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center",
        color: "#000",
      }}
    >
      <img
        src={PageNotFoundBackground}
        alt="404 Page Not Found"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "10%",
          borderRadius: "10px",
        }}
      >
        <h1 style={{ fontSize: "8rem", fontWeight: "bold", margin: "0" }}>
          404
        </h1>
        <p style={{ fontSize: "3rem", marginBottom: "20px" }}>Page not found</p>
        <Link
          to={isLoggedIn ? "/dashboard" : "/"}
          style={{
            padding: "16px 36px",
            fontSize: "1rem",
            background:
              "linear-gradient(90deg, rgba(65, 172, 146, 1) 0%, rgba(111, 189, 82, 1) 100%)",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          Back to {isLoggedIn ? "Dashboard" : "Login"}
        </Link>
      </div>
    </div>
  );
}

export default PageNotFound;
