import { useContext } from "react";
import {
  PreRenderedAppEmbed,
  PreRenderedConversationEmbed,
  PreRenderedLiveboardEmbed,
} from "@thoughtspot/visual-embed-sdk/react";
import AppContext from "../../contexts/AppContext";
import embedConfig from "../../utils/embedConfig";

export default function PreRenderInit() {
  const { isInitialized } = useContext(AppContext);

  if (!isInitialized) return null;

  return (
    <>
      <PreRenderedAppEmbed
        {...embedConfig.globalConfig}
        {...embedConfig.fullAppConfig}
      />
      <PreRenderedLiveboardEmbed
        {...embedConfig.globalConfig}
        {...embedConfig.liveboardConfig}
      />
      <PreRenderedConversationEmbed
        {...embedConfig.globalConfig}
        {...embedConfig.spotterConfig}
      />
    </>
  );
}
