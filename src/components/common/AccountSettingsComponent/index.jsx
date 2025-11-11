import { Button, Grid } from "@mui/material";
import Avatar from "../Avatar";
import { useForm } from "react-hook-form";
import ControlledInput from "../ControlledInput";
import { Form } from "./style";

function AccountSettingsComponent() {
  const { control, handleSubmit } = useForm();

  const onSubmit = (dataToSend) => {
    console.log("Submitted: ", dataToSend);
  };

  return (
    <Grid container style={{ height: "25vh" }}>
      <Grid item xs={4}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "10px 0",
          }}
        >
          <Avatar
            showAvatar={true}
            image={"https://api.dicebear.com/9.x/avataaars/svg?seed=Christian"}
            width="40%"
            height="40%"
          />
        </div>
      </Grid>
      <Grid container xs={8} style={{ width: "100%" }}>
        <Form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: "100%" }}>
          <Grid
            container
            xs={12}
            style={{ width: "100%" }}
            rowGap={2}
            columnGap={10}
          >
            <Grid item xs={5.54} style={{ width: "100%" }}>
              <ControlledInput
                control={control}
                name="fullName"
                label="Full Name"
                type="textWithEdit"
                onEditClick={() => console.log("Edit clicked!")}
                disabled={true}
              />
            </Grid>
            <Grid item xs={5.54} style={{ width: "100%" }}>
              <ControlledInput
                control={control}
                name="dateOfBirth"
                label="Date of Birth"
                type="date"
                onEditClick={() => console.log("Edit clicked!")}
              />
            </Grid>
            <Grid item xs={5.54} style={{ width: "100%" }}>
              <ControlledInput
                control={control}
                name="email"
                label="Email"
                type="emailWithEdit"
                onEditClick={() => console.log("Edit clicked!")}
              />
            </Grid>
            <Grid item xs={5.54} style={{ width: "100%" }}>
              <div
                style={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  color: "#000",
                  fontFamily: "sans-serif",
                  marginBottom: "12px",
                }}
              >
                Password
              </div>
              <Button
                style={{
                  background:
                    "linear-gradient(90deg, #DF8E2B 0%, #FDAB68 100%)",
                  height: "3.6rem",
                }}
                fullWidth
              >
                Change Password
              </Button>
            </Grid>
          </Grid>
        </Form>
      </Grid>
    </Grid>
  );
}

export default AccountSettingsComponent;
