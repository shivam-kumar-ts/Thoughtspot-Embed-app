import { useContext } from "react";
import {
  PreRenderedAppEmbed,
  PreRenderedConversationEmbed,
  PreRenderedLiveboardEmbed,
} from "@thoughtspot/visual-embed-sdk/react";
import AppContext from "../../contexts/AppContext";
import embedConfig from "../../utils/embedConfig";
import {
  FULL_APP_PRE_RENDER_ID,
  LIVEBOARD_PRE_RENDER_ID,
  SPOTTER_PRE_RENDER_ID,
  FULL_APP_PRE_RENDER_CONTAINER_ID,
  LIVEBOARD_PRE_RENDER_CONTAINER_ID,
  SPOTTER_PRE_RENDER_CONTAINER_ID,
} from "../../utils/constants";

export default function PreRenderInit() {
  const { isInitialized } = useContext(AppContext);

  if (!isInitialized) return null;

  return (
    <>
      <PreRenderedAppEmbed
        preRenderId={FULL_APP_PRE_RENDER_ID}
        preRenderContainer={`#${FULL_APP_PRE_RENDER_CONTAINER_ID}`}
        {...embedConfig.globalConfig}
        {...embedConfig.fullAppConfig}
      />
      <PreRenderedLiveboardEmbed
        preRenderId={LIVEBOARD_PRE_RENDER_ID}
        preRenderContainer={`#${LIVEBOARD_PRE_RENDER_CONTAINER_ID}`}
        {...embedConfig.globalConfig}
        {...embedConfig.liveboardConfig}
      />
      <PreRenderedConversationEmbed
        preRenderId={SPOTTER_PRE_RENDER_ID}
        preRenderContainer={`#${SPOTTER_PRE_RENDER_CONTAINER_ID}`}
        {...embedConfig.globalConfig}
        {...embedConfig.spotterConfig}
      />
    </>
  );
}
