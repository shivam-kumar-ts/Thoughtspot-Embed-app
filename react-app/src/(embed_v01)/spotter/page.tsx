import styles from "./page.module.css";
import embedConfig from "../../utils/embedConfig";
import { SpotterEmbed } from "@thoughtspot/visual-embed-sdk/react";
import {
  SPOTTER_PRE_RENDER_ID,
  SPOTTER_PRE_RENDER_CONTAINER_ID,
} from "../../utils/constants";

export default function Spotter() {
  return (
    <div className={styles.container}>
      <SpotterEmbed
        preRenderId={SPOTTER_PRE_RENDER_ID}
        preRenderContainer={`#${SPOTTER_PRE_RENDER_CONTAINER_ID}`}
        {...embedConfig.globalConfig}
        {...embedConfig.spotterConfig}
      />
    </div>
  );
}
