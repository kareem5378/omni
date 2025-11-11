function Divider({
  width = "",
  height = "",
  backgroundColor = "",
  margin = "",
}) {
  return (
    <hr
      style={{
        width: width || "100%",
        height: height || "1.5px",
        backgroundColor: backgroundColor || "red",
        margin: margin || "15px 0",
      }}
    />
  );
}

export default Divider;
