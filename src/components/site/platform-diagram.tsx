import { ArrowDown, Box, GitBranch, Network, ShipWheel } from "lucide-react";

/** A conceptual illustration of Ivan's current learning focus, not live system telemetry. */
export const PlatformDiagram = () => (
    <div
        className="platform-diagram"
        role="img"
        aria-label="AI infrastructure learning focus: AI applications connect through a gateway to Kubernetes inference workloads, supported by GitOps and observability."
    >
        <div className="diagram-caption">
            <span className="status-dot" /> CURRENT EXPLORATION <span>LAB NOTES</span>
        </div>
        <div className="diagram-app">
            <Box size={17} />
            <span>AI applications</span>
            <span className="diagram-code">API</span>
        </div>
        <div className="diagram-connector">
            <ArrowDown size={15} />
        </div>
        <div className="diagram-gateway">
            <Network size={16} />
            <span>Gateway & routing</span>
        </div>
        <div className="diagram-connector">
            <ArrowDown size={15} />
        </div>
        <div className="diagram-cluster">
            <div className="cluster-heading">
                <ShipWheel size={25} />
                <span>
                    Kubernetes<span>INFERENCE PLATFORM</span>
                </span>
                <span className="cluster-dot" />
            </div>
            <div className="diagram-pods">
                {["serve", "scale", "observe"].map((label) => (
                    <div key={label}>
                        <Box size={20} strokeWidth={1.3} />
                        <span>{label}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="diagram-base">
            <GitBranch size={14} />
            <span>GitOps</span>
            <span className="diagram-dash" />
            <span>Continuous learning</span>
        </div>
        <div className="diagram-note">
            <span>BUILD → DEPLOY → UNDERSTAND</span>
            <span>↗</span>
        </div>
    </div>
);
