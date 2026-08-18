import { useContext } from "react";
import { ZebarContext } from "../../contexts";
import SpPower from "../SpPower";
import SpTooltip from "../SpTooltip";
import { SpButton } from "../SpButton/SpButton";
import { defaultIconPath } from "../GlazeWm";

export interface SpSwayBindingModeConfig {
  displayName?: string;
  path?: string;
  showAlways?: boolean;
}
export interface SpSwayBindingModeProps extends SpSwayBindingModeConfig {
  name: string;
  path?: string;
  showAlways?: boolean;
}
export const SpSwayBindingMode = ({
  name,
  path,
  showAlways,
}: SpSwayBindingModeProps) => {
  const zebar = useContext(ZebarContext);
  const isActive = zebar?.sway?.activeBindingMode === name || false;
  console.log("SpSwayBindingMode", { name, isActive, showAlways });

  if (isActive || showAlways) {
    const resolvedPath = path ?? defaultIconPath;
    const onClick = () => {
      void zebar?.glazewm?.runCommand(
        isActive ? `mode "default"` : `mode "${name}"`,
      );
    };
    const label = `${name} mode`;
    return (
      <SpTooltip
        anchor={(id) => (
          <SpButton
            className={`sp-glazewm-binding-mode sp-glazewm-binding-mode--${isActive ? "active" : "inactive"}`}
            toggle
            aria-label={label}
            aria-pressed={isActive}
            aria-describedby={id}
            onClick={onClick}
          >
            <SpPower path={resolvedPath} aria-hidden="true">
              {name}
            </SpPower>
          </SpButton>
        )}
        desc={
          <>
            <strong>{name}</strong> mode{" "}
            {isActive ? (
              <>
                is <em>on</em> (click to disable)
              </>
            ) : (
              <>is off (click to enable)</>
            )}
          </>
        }
      />
    );
  }
};
