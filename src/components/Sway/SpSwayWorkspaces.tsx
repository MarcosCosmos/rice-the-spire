import type { SpWorkspaceConfig } from "../SpWorkspace";
import { SpWorkspaces } from "../SpWorkspaces/SpWorkspaces";
import useSwayWorkspaces from "./useSwayWorkspaces";
export interface SpSwayWorkspacesProps {
  className?: string;
  sourceSet?: "current" | "all";
  configMap?: Record<string, SpWorkspaceConfig>;
  /**
   * Roughly corresponds to GlazeWM's keep-alive but over all workspaces: will show on the bar even if glazewm doesn't report it.
   */
  showAlways?: boolean;
}
export const SpSwayWorkspaces = ({
  className,
  sourceSet,
  configMap,
  showAlways,
}: SpSwayWorkspacesProps) => {
  const workspaces = useSwayWorkspaces(sourceSet, configMap, showAlways);
  if (workspaces) {
    return <SpWorkspaces className={className} workspaces={workspaces} />;
  }
};
export default SpSwayWorkspaces;
