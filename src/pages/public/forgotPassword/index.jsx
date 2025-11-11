import React, { useState } from "react";
import { Form, StyledLink } from "../login/style";
import Box from "../../../components/common/Box";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import ControlledInput from "../../../components/common/ControlledInput";
import { useForm } from "react-hook-form";
import Button from "../../../components/common/Button";
import { useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { control, handleSubmit } = useForm();
  const [shouldShowNextStep, setShouldShowNextStep] = useState(false);
  const [shouldShowLastStep, setShouldShowLastStep] = useState(false);
  const [otp, setOtp] = useState(Array(6).fill(""));

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  const onSubmit = (data) => {
    if (true) {
      navigate("/dashboard");
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Box fd="column" jc="center" ai="flex-start">
        <Box
          as="h1"
          fs={theme.typography.fontSizes.XLarge}
          fw="700"
          color={theme.palette.primary.black}
          jc="flex-start"
        >
          Forgot Password?
        </Box>
        <StyledLink to={"/"}>
          <Box
            fs={theme.typography.fontSizes.large}
            color={theme.palette.primary.black}
            onClick={() => {
              setShouldShowNextStep(false);
            }}
          >
            <ArrowBackOutlinedIcon />
            Back to login
          </Box>
        </StyledLink>

        {shouldShowNextStep ? (
          <Box fd="column" ai="flex-start" mb="1rem">
            <Box>
              Please enter the verification code sent to your email address:
            </Box>
            <Box fw="600">loremipsum@example.com</Box>
            <Box fd="row" jc="space-between" ai="center" gap="0.5rem">
              {otp.map((value, index) => (
                <input
                  key={index}
                  id={`otp-input-${index}`}
                  type="text"
                  value={value}
                  maxLength="1"
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  style={{
                    width: "40px",
                    height: "40px",
                    textAlign: "center",
                    fontSize: "18px",
                    border: "none",
                    borderBottom: "2px solid black",
                    backgroundColor: "transparent",
                  }}
                />
              ))}
            </Box>
          </Box>
        ) : shouldShowLastStep ? (
          <>
            <ControlledInput
              control={control}
              name="new-password"
              label="New Password"
              type="password"
              placeholder="Enter your new password"
            />
            <ControlledInput
              control={control}
              name="confirm-password"
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
            />
          </>
        ) : (
          <ControlledInput
            control={control}
            name="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            rules={{ required: "Email is required" }}
          />
        )}

        <Button
          gradient={{ start: "#41AC92", end: "#6FBD52" }}
          p="0.313rem 1.5rem"
          onClick={() => {
            if (!shouldShowNextStep && !shouldShowLastStep) {
              setShouldShowNextStep(true);
            } else if (shouldShowLastStep) {
              setShouldShowLastStep(false);
            } else {
              setShouldShowLastStep(true);
              setShouldShowNextStep(false);
            }
          }}
          disabled={shouldShowNextStep && !isOtpComplete}
          style={{
            opacity: shouldShowNextStep && !isOtpComplete ? 0.5 : 1,
            pointerEvents:
              shouldShowNextStep && !isOtpComplete ? "none" : "auto",
          }}
        >
          {shouldShowLastStep ? "Confirm" : "Next"}
        </Button>
        {shouldShowNextStep && (
          <Button
            gradient={{ start: "#DF8E2B", end: "#FDAB68" }}
            p="0.313rem 1.5rem"
            onClick={() => {
              setShouldShowNextStep(false);
            }}
          >
            Change Email
          </Button>
        )}
      </Box>
    </Form>
  );
}

export default ForgotPassword;
