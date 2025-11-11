import { useForm } from "react-hook-form";
import { connect, useDispatch } from "react-redux";
import ControlledInput from "../../../components/common/ControlledInput";
import LoginComponent from "../../../components/LoginComponent";
import BreakLine from "../../../components/common/BreakLine";
import Button from "../../../components/common/Button";
import { Form, StyledLink } from "./style";
import { useLocation, useNavigate } from "react-router-dom";
import * as loginActions from "../../../store/login/actions";
import { useEffect } from "react";
import { showToast } from "../../../store/snackbar/snackbarSlice";

const LoginPage = ({ login }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const isConfirmed = queryParams.get("confirmed") === "true";
  const { control, handleSubmit } = useForm();

  const onSubmit = (dataToSend) => {
    login(dataToSend, () => navigate("/dashboard"));
  };
  useEffect(() => {
    isConfirmed &&
      dispatch(
        showToast({
          message: "Account confirmation success.",
          type: "success",
        })
      );
  }, [isConfirmed, dispatch]);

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
        Login
      </div>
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
      <StyledLink to="/forgotPassword">Forgot Password?</StyledLink>

      <Button
        fullWidth
        gradient={{ start: "#41AC92", end: "#6FBD52" }}
        type="submit"
      >
        Login
      </Button>
      <BreakLine />
      <LoginComponent />
    </Form>
  );
};

const mapStateToProps = (state) => ({});

const mapDispatchToProps = (dispatch) => ({
  login: (data, callback) => dispatch(loginActions.login(data, callback)),
});

export default connect(mapStateToProps, mapDispatchToProps)(LoginPage);
