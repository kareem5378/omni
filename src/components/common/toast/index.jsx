import React from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { connect } from "react-redux";

const ToastNotification = ({
  open = false,
  message = "",
  type = "success",
}) => {
  const toastId = React.useRef(null);

  React.useEffect(() => {
    if (open && message) {
      if (toastId.current) {
        toast.dismiss(toastId.current);
      }
      toastId.current = toast(message, { type });
    }
  }, [open, message, type]);

  return <ToastContainer position="bottom-right" autoClose={3000} />;
};

const mapStateToProps = (state) => ({
  open: state.snackbar.open,
  message: state.snackbar.message,
  type: state.snackbar.type,
});

export default connect(mapStateToProps)(ToastNotification);
