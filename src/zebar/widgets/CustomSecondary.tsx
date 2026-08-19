import {
  SpApp,
  SpireContext,
  SpToolbar,
  useRandomSpireConfig,
  SpGlazeWmDirection,
  SpGlazeWmPause,
  SpGlazeWmBindingModes,
  SpGlazeWmWorkspaces,
  SpMenuBar,
  type SpGlazeWmBindingModeConfig,
  SpAudio,
  SpDateTime,
  SpWeather,
} from "@rice-the-spire";
import { createProviderGroup } from "zebar";

let providers: ReturnType<typeof createProviderGroup> | undefined;

const Widget = () => {
  providers ??= createProviderGroup({
    glazewm: { type: "glazewm" },
    weather: { type: "weather" },
    audio: { type: "audio" },
  });

  const randomConfig = useRandomSpireConfig();
  const bindingModes: Record<string, SpGlazeWmBindingModeConfig> = {
    edit: {
      path: "intents/summon",
    },
  };

  return (
    <SpApp zebarProviders={providers}>
      <SpireContext value={randomConfig}>
        <SpMenuBar>
          <div className="column">
            <SpGlazeWmWorkspaces />
            <SpToolbar
              className="wm-controls"
              aria-label="Window Manager controls"
              style={{ marginInline: "5rch" }}
            >
              <SpGlazeWmDirection />
              <SpGlazeWmPause showAlways />
              <SpGlazeWmBindingModes configMap={bindingModes} showAlways />
            </SpToolbar>
          </div>
          <div className="column"></div>
          <div className="column">
            <SpToolbar
              className="statuses anchor-tooltips-inline-end margin-block-start"
              aria-label="Statuses"
            >
              <SpDateTime />
              <SpAudio />
              <SpWeather />
            </SpToolbar>
          </div>
        </SpMenuBar>
      </SpireContext>
    </SpApp>
  );
};

export default Widget;
