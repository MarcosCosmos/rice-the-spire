import {
  SpApp,
  SpBattery,
  SpDateTime,
  SpFullestDisk,
  SpireContext,
  SpMemory,
  SpNetwork,
  SpProcessor,
  SpWeather,
  SpToolbar,
  useRandomSpireConfig,
  SpMenuBar,
  SpSwayBindingModes,
  SpSwayWorkspaces,
  type SpSwayBindingModeConfig,
  type SpWorkspaceConfig,
} from "@rice-the-spire";
import { createProviderGroup } from "zebar";
console.log("zebar", createProviderGroup);
let providers: ReturnType<typeof createProviderGroup> | undefined;

const Widget = () => {
  providers ??= createProviderGroup({
    sway: { type: "sway" },
    cpu: { type: "cpu" },
    battery: { type: "battery" },
    memory: { type: "memory" },
    weather: { type: "weather" },
    disk: { type: "disk" },
    network: { type: "network" },
  });

  const randomConfig = useRandomSpireConfig();
  const bindingModes: Record<string, SpSwayBindingModeConfig> = {
    edit: {
      path: "intents/summon",
      showAlways: true,
    },
  };
  const workspaces: Record<string, SpWorkspaceConfig> = {
    "6": { displayName: "6|code", order: 6 },
    "7": { displayName: "7|web", order: 7 },
    "8": { order: 8 },
    "9": { displayName: "9|what", order: 9 },
    "0": { displayName: "0|cord", order: 10 },
  };
  // const trayPriorities = [
  //   "Zebar",
  //   "GlazeWM",
  //   "Safely Remove Hardware and Eject Media",
  //   "Bluetooth",
  //   "Discord",
  //   "Steam",
  // ];
  // const traySort = (a: SystrayIcon, b: SystrayIcon) => {
  //   const key = (icon: SystrayIcon) => {
  //     const hint = trayPriorities.findIndex((x) => icon.tooltip.startsWith(x));
  //     return hint === -1 ? trayPriorities.length : hint;
  //   };
  //   return key(a) - key(b);
  // };

  return (
    <SpApp zebarProviders={providers}>
      <SpireContext value={randomConfig}>
        <SpMenuBar>
          <div className="column">
            <SpSwayWorkspaces configMap={workspaces} showAlways />
            <SpToolbar
              className="wm-controls"
              aria-label="Window Manager controls"
              style={{ marginInline: "5rch" }}
            >
              <SpSwayBindingModes configMap={bindingModes} />
            </SpToolbar>
          </div>
          <div className="column"></div>
          <div className="column">
            <SpToolbar
              className="statuses anchor-tooltips-inline-end margin-block-start"
              aria-label="Statuses"
            >
              <SpDateTime />
              <SpWeather />
            </SpToolbar>
            <SpToolbar
              className="anchor-tooltips-inline-end margin-block-start"
              aria-label="Resources"
            >
              <SpBattery />
              <SpMemory />
              <SpFullestDisk />
              <SpProcessor />
              <SpNetwork />
            </SpToolbar>
          </div>
        </SpMenuBar>
      </SpireContext>
    </SpApp>
  );
};

export default Widget;
