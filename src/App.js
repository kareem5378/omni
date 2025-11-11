import AppRoutes from "./routes/index";
import GlobalStyles from "./assets/styles/global.styles";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";
import ToastNotification from "./components/common/toast";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Provider } from "react-redux";
import store from "./store";
import Loader from "./components/common/Loader";

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <Loader />
        <AppRoutes />
        <ToastNotification />
        <ToastContainer position="top-right" autoClose={5000} />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
