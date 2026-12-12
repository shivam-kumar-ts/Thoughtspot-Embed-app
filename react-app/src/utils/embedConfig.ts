import { getEmbedEnv } from "./embedEnv";
import { HomePage, ListPage, Page, PrimaryNavbarVersion } from "@thoughtspot/visual-embed-sdk";
import {
    FULL_APP_PRE_RENDER_ID,
    FULL_APP_PRE_RENDER_CONTAINER_ID,
    LIVEBOARD_PRE_RENDER_ID,
    LIVEBOARD_PRE_RENDER_CONTAINER_ID,
    SPOTTER_PRE_RENDER_ID,
    SPOTTER_PRE_RENDER_CONTAINER_ID,
} from "./constants";

const customCSSVariables = {
    variables: {
    }
};

const embedConfig = {
    globalConfig: {
        frameParams: {
            height: "var(--ts-content-height)",
            width: "100vw",
        },
        customizations: {
            style: {
                customCSS: {
                    rules_UNSTABLE: {
                        ".embed-module__footerWrapper": {
                            display: "none !important",
                        },
                    },
                    ...customCSSVariables,
                },
            },
        },
        fullHeight: true,
        get overrideHistoryState() {
            return getEmbedEnv().overrideHistoryState;
        },
        enableLinkOverridesV2: true,
        onALL: (err: unknown) => {
            console.log(err);
        },
        additionalFlags:{
            excludeConfigFromURL: true,
        },
    },

    liveboardConfig: {
        preRenderConfig: {
            id: LIVEBOARD_PRE_RENDER_ID,
            containerSelector: `#${LIVEBOARD_PRE_RENDER_CONTAINER_ID}`,
        },
        get liveboardId() { return getEmbedEnv().liveboardId; },
        isLiveboardCompactHeaderEnabled: true,
        isLiveboardMasterpiecesEnabled: true,
        isCentralizedLiveboardFilterUXEnabled: true,
        isEnhancedFilterInteractivityEnabled: true,
        isThisPeriodInDateFiltersEnabled: true,
        updatedSpotterChatPrompt: true,
        hideIrrelevantChipsInLiveboardTabs: true,
        coverAndFilterOptionInPDF: true,
    },

    vizConfig: {
        get liveboardId() { return getEmbedEnv().liveboardId; },
        get vizId() { return getEmbedEnv().vizId; },
        isThisPeriodInDateFiltersEnabled: true,
    },

    spotterConfig: {
        preRenderConfig: {
            id: SPOTTER_PRE_RENDER_ID,
            containerSelector: `#${SPOTTER_PRE_RENDER_CONTAINER_ID}`,
        },
        get worksheetId() { return getEmbedEnv().worksheetId; },
        updatedSpotterChatPrompt: true,
        spotterSidebarConfig: {
            enablePastConversationsSidebar: true,
        },
    },

    fullAppConfig: {
        preRenderConfig: {
            id: FULL_APP_PRE_RENDER_ID,
            containerSelector: `#${FULL_APP_PRE_RENDER_CONTAINER_ID}`,
        },
        showPrimaryNavbar: true,
        modularHomeExperience: true,
        discoveryExperience: {
            primaryNavbarVersion: PrimaryNavbarVersion.Sliding,
            homePage: HomePage.Focused,
            listPageVersion: ListPage.ListWithUXChanges,
        },
        isUnifiedSearchExperienceEnabled: true,
        isLiveboardCompactHeaderEnabled: true,
        isLiveboardMasterpiecesEnabled: true,
        isCentralizedLiveboardFilterUXEnabled: true,
        isEnhancedFilterInteractivityEnabled: true,
        isThisPeriodInDateFiltersEnabled: true,
        updatedSpotterChatPrompt: true,
        spotterSidebarConfig: {
            enablePastConversationsSidebar: true,
        },
        hideIrrelevantChipsInLiveboardTabs: true,
        coverAndFilterOptionInPDF: true,
        pageId: Page.Home,
    },

    searchConfig: {
        focusSearchBarOnRender: true,
        isThisPeriodInDateFiltersEnabled: true,
    },

};

export default embedConfig;