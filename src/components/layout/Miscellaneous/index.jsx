import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
// MUI icons
import NotificationsIcon from "@mui/icons-material/Notifications";
import CampaignIcon from "@mui/icons-material/Campaign";
import SettingsIcon from "@mui/icons-material/Settings";
import CustomPopover from "../../common/Popover";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import LogoutIcon from "@mui/icons-material/Logout";
import { userLogout } from "../../../store/login/actions";
import { useAppDispatch } from "../../../store/index";

function Miscellaneous() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(userLogout(() => navigate("/")));
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: { xs: "8px", sm: "12px", md: "16px" },
        alignItems: "center",
      }}
    >
      {/* Icons */}
      <CampaignIcon sx={{ fontSize: { xs: 30 }, cursor: "pointer" }} />
      <NotificationsIcon sx={{ fontSize: { xs: 30 }, cursor: "pointer" }} />
      <SettingsIcon
        sx={{ fontSize: { xs: 30 }, cursor: "pointer" }}
        onClick={() => navigate("/accountSettings")}
      />
      {/* Avatar Popup */}
      <CustomPopover
        showAvatar={true}
        avatarImage={
          "https://api.dicebear.com/9.x/avataaars/svg?seed=Christian"
        }
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          <Box
            sx={{
              color: "rgba(29, 29, 29, 1)",
              fontWeight: 600,
              fontSize: "16px",
            }}
          >
            Welcome,{" "}
            <span
              style={{
                fontWeight: 600,
                fontSize: "16px",
                background:
                  "linear-gradient(90deg, rgba(65, 172, 146, 1) 0%, rgba(111, 189, 82, 1) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {"Kareem Shaweesh"}
            </span>
          </Box>
          <Box
            sx={{
              color: "rgba(29, 29, 29, 1)",
              fontWeight: 400,
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              cursor: "pointer",
            }}
            onClick={() => navigate("/plansAndPricing")}
          >
            <CreditCardIcon sx={{ fontSize: 16 }} />
            Plans and Pricing
          </Box>
          <Box
            sx={{
              color: "rgba(205, 66, 69, 1)",
              fontWeight: 400,
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              cursor: "pointer",
            }}
            onClick={handleLogout}
          >
            <LogoutIcon sx={{ fontSize: 16 }} />
            Logout
          </Box>
        </Box>
      </CustomPopover>
    </Box>
  );
}

export default Miscellaneous;
