import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

interface RiskMeterProps {
    level: "low" | "medium" | "high";
}

const RiskMeter = ({ level }: RiskMeterProps) => {
    const configs = {
        low: {
            percentage: 30,
            color: "bg-success",
            icon: CheckCircle,
            label: "Low Risk",
            description: "Minimal interaction concerns",
        },
        medium: {
            percentage: 60,
            color: "bg-warning",
            icon: AlertTriangle,
            label: "Medium Risk",
            description: "Monitor for side effects",
        },
        high: {
            percentage: 90,
            color: "bg-destructive",
            icon: XCircle,
            label: "High Risk",
            description: "Clinical review recommended",
        },
    };

    const config = configs[level];
    const Icon = config.icon;
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timeout = setTimeout(() => setProgress(config.percentage), 100); // animate on mount
        return () => clearTimeout(timeout);
    }, [config.percentage]);

    return (
        <div className="bg-card rounded-lg shadow-card p-4 w-full animate-fade-in">
            {/* Header with Icon and Label */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-full ${config.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold text-foreground text-sm md:text-base">{config.label}</span>
                </div>
                <span className="text-xs md:text-sm text-muted-foreground">{progress}%</span>
            </div>

            {/* Progress Bar */}
            <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                <div
                    className={`absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out ${config.color}`}
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Description */}
            <p className="text-xs text-muted-foreground mt-2">{config.description}</p>
        </div>
    );
};

export default RiskMeter;
