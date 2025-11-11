import HeaderWithDetails from "../../../components/common/HeaderWithDetails";
import Box from "../../../components/common/Box";
import AccountSettingsComponent from "../../../components/common/AccountSettingsComponent";
import { Subscriptions } from "@mui/icons-material";

function AccountSettings() {
  return (
    <Box
      style={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <HeaderWithDetails title={"Account Settings"}>
        <AccountSettingsComponent />
      </HeaderWithDetails>
      <HeaderWithDetails title={"Subscription Settings"}>
        <Subscriptions />
      </HeaderWithDetails>
    </Box>
  );
}

export default AccountSettings;
