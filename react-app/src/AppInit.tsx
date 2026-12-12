import { useContext, useEffect } from "react";
import App from "./App";
import Footer from "./components/footer/index";
import Header from "./components/header/index";
import NotificationStack from "./components/notification/index";
import PreRenderInit from "./components/preRenderInit/index";
import NotificationContext from "./contexts/NotificationContext";
import AppContext from "./contexts/AppContext";
import { authenticate } from "./utils/auth";
import { NOTIFICATION_TYPE } from "./types/index";
import {
  NOTIFICATION_MESSAGES,
  FULL_APP_PRE_RENDER_CONTAINER_ID,
  LIVEBOARD_PRE_RENDER_CONTAINER_ID,
  SPOTTER_PRE_RENDER_CONTAINER_ID,
} from "./utils/constants";

export default function AppInit() {
  const { notify } = useContext(NotificationContext);
  const { setIsInitialized } = useContext(AppContext);

  useEffect(() => {
    authenticate((err) => {
      notify(
        NOTIFICATION_TYPE.ERROR,
        NOTIFICATION_MESSAGES.auth.failed,
        err.message || NOTIFICATION_MESSAGES.auth.message,
      );
    })
      .then(() => setIsInitialized(true))
      .catch(() => setIsInitialized(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <NotificationStack />
      <Header />
      <div id={FULL_APP_PRE_RENDER_CONTAINER_ID} />
      <div id={LIVEBOARD_PRE_RENDER_CONTAINER_ID} />
      <div id={SPOTTER_PRE_RENDER_CONTAINER_ID} />
      <PreRenderInit />
      <App />
      <Footer />
    </>
  );
}
