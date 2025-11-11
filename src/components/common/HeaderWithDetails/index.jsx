import Box from "../Box";
import Divider from "../Divider";

function HeaderWithDetails({ title = "", children = "" }) {
  return (
    <>
      <Box
        style={{
          display: "flex",
          justifyContent: "flex-start",
          fontFamily: "Reddit Sans",
          fontWeight: 600,
          fontSize: "28px",
          lineHeight: "20px",
          letterSpacing: "1%",
          fontVariantNumeric: "lining-nums proportional-nums",
          width: "100%",
        }}
      >
        {title}
      </Box>
      <Divider margin="5px 0px" />
      <Box style={{ width: "100%" }}>{children}</Box>
    </>
  );
}

export default HeaderWithDetails;
