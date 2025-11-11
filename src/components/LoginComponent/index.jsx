import AppleLogin from "react-apple-login";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { Link } from "react-router-dom";
import AppleLogo from "../../assets/images/appleLogo.svg";

const LoginComponent = () => {
  const clientId =
    "272168500211-11rabt9cts6vncthi6h8j1fmmqbg2el8.apps.googleusercontent.com";

  const handleAppleLogin = (response) => {
    console.log("Apple login response", response);
    // Handle the response from Apple login (e.g., send token to server)
  };

  const handleGoogleLogin = (response) => {
    console.log("Google login response", response);
    // Handle the response from Google login (e.g., send token to server)
  };

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <Link
          to="/Signup"
          style={{
            textDecoration: "none",
            background: "#1D1D1D",
            color: "#FFFFFF",
            fontSize: "16px",
            fontWeight: "600",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "100px",
            padding: "15px",
          }}
        >
          Create Account
        </Link>
        <AppleLogin
          clientId="your-apple-client-id" // Replace with your Apple Client ID
          redirectURI="your-redirect-uri" // Replace with your Redirect URI
          onSuccess={handleAppleLogin}
          onError={(error) => console.error("Apple login error", error)}
          render={(renderProps) => (
            <button
              onClick={renderProps.onClick}
              className="btn-apple-login"
              style={{
                textDecoration: "none",
                background: "#F9F9F9",
                color: "#1D1D1D",
                fontSize: "16px",
                fontWeight: "600",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "100px",
                padding: "15px",
                border: "1px solid #1D1D1D",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  display: "flex ",
                  justifyContent: "center !important",
                  alignItems: "center !important",
                  gap: "5px",
                }}
              >
                <img
                  src={AppleLogo}
                  alt="AppleLogo"
                  style={{ width: "15px", height: "15px" }}
                />
                <div>Sign in using Apple</div>
              </div>
            </button>
          )}
        />
        <GoogleLogin
          onSuccess={handleGoogleLogin}
          onError={(error) => console.error("Google login error", error)}
        />
      </div>
    </GoogleOAuthProvider>
  );
};

export default LoginComponent;
