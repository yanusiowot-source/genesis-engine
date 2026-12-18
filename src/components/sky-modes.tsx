import { CircleDot, Eclipse, Eye, Orbit, Spline } from "lucide-react";
import { Segmented } from "@/components/segmented";
import type { Copy } from "@/lib/universe/i18n";
import type { SkyMode } from "@/lib/universe/types";

type Props = {
  copy: Copy;
  mode: SkyMode;
  onChange: (mode: SkyMode) => void;
  onAsk?: (mode: SkyMode) => void;
  collapseLabel?: boolean;
  door?: string;
};

export function SkyModes({ copy, mode, onChange, onAsk, collapseLabel = false, door = "" }: Props) {
  return (
    <div className="sky-modes glass glass-clear pointer-events-auto w-full min-w-0 max-w-full rounded-[var(--radius-xl)]">
    <Segmented
      className="h-auto w-full min-w-0 max-w-full flex-wrap bg-transparent text-xs sm:text-sm"
      ariaLabel={copy.obs.modesLabel}
      value={mode}
      onChange={(id) => {
        if (id === mode) onAsk?.(id);
        else onChange(id);
      }}
      collapseLabel={collapseLabel}
      wrap
      items={[
        { id: "galaxy", label: copy.obs.modes.galaxy, title: copy.obs.modeHint.galaxy, icon: Orbit },
        {
          id: "planetarium",
          label: door || copy.obs.modes.planetarium,
          title: door ? copy.obs.solarLine : copy.obs.modeHint.planetarium,
          icon: Eye,
        },
        { id: "lensing", label: copy.obs.modes.lensing, title: copy.obs.modeHint.lensing, icon: CircleDot },
        {
          id: "collision",
          label: copy.obs.modes.collision,
          title: copy.obs.modeHint.collision,
          icon: Eclipse,
        },
        { id: "three", label: copy.obs.modes.three, title: copy.obs.modeHint.three, icon: Spline },
      ]}
    />
    </div>
  );
}
