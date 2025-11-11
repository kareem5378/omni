const Avatar = ({ image, width = "50px", height = "50px" }) => {
  return (
    <div
      style={{
        width: width,
        height: height,
        borderRadius: "50%",
        overflow: "hidden",
        border: "4px solid rgba(111, 189, 82, 1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      <img
        src={image}
        alt="User Avatar"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </div>
  );
};

export default Avatar;
