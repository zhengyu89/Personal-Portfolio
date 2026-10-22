import { RetroGrid } from "@/components/magicui/retro-grid";

export const RetroBackdrop = () => (
    <div aria-hidden="true" className="retro-backdrop pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-0 h-2/3 mask-t-from-20%">
            <RetroGrid angle={65} cellSize={65} opacity={0.18} lightLineColor="rgb(118 185 0)" darkLineColor="rgb(118 185 0)" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-primary to-transparent" />
    </div>
);
