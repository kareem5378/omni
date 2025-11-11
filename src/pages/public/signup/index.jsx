import { useForm } from "react-hook-form";
import ControlledInput from "../../../components/common/ControlledInput";
import Button from "../../../components/common/Button";
import { Form, StyledLink } from "./style";
import { useNavigate } from "react-router-dom";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import { Box, useTheme } from "@mui/material";
import { register } from "../../../store/registration/actions";
import { useAppDispatch } from "../../../store";

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const { control, handleSubmit, watch } = useForm();

  const onSubmit = (dataToSend) => {
    dispatch(register(dataToSend, () => navigate("/")));
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <div
        style={{
          fontWeight: "700",
          fontSize: "30px",
          color: "#1D1D1D",
          paddingBottom: "20px",
        }}
      >
        Create new account
      </div>
      <StyledLink to={"/"}>
        <Box
          fs={theme.typography.fontSizes.large}
          color={theme.palette.primary.black}
          style={{
            display: "flex",
            gap: "5px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ArrowBackOutlinedIcon />
          Back to login
        </Box>
      </StyledLink>
      <ControlledInput
        control={control}
        name="name"
        label="Name"
        type="text"
        placeholder="Enter your name"
        rules={{ required: "Name is required" }}
      />
      <ControlledInput
        control={control}
        name="email"
        label="Email"
        type="email"
        placeholder="Enter your email"
        rules={{ required: "Email is required" }}
      />
      <ControlledInput
        control={control}
        name="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        rules={{ required: "Password is required" }}
      />
      <div style={{ display: "flex", gap: "10px" }}>
        <ControlledInput
          control={control}
          name="user_type"
          label="Type"
          type="select"
          options={[
            { label: "Individual", value: "individual" },
            { label: "Company", value: "company" },
          ]}
          rules={{ required: "Type is required" }}
        />
        {watch("user_type")?.toLowerCase() === "company" && (
          <ControlledInput
            control={control}
            name="company_name"
            label="Company Name"
            type="text"
            placeholder="Enter your company name"
            rules={{ required: "Company name is required" }}
          />
        )}
      </div>
      <ControlledInput
        control={control}
        name="phone_number"
        label="Phone Number"
        type="phone"
        placeholder="Enter your phone number"
        rules={{ required: "Phone number is required" }}
      />
      <Button
        fullWidth
        gradient={{ start: "#41AC92", end: "#6FBD52" }}
        type="submit"
      >
        Sign-up
      </Button>
    </Form>
  );
};

export default Signup;
