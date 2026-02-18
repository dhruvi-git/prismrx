import { AlertCircle, AlertTriangle, CheckCircle, Download, Info, XCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import RiskMeter from "./RiskMeter";
import InteractionTimeline from "./InteractionTimeline";
import KeyInsights from "./KeyInsights";

interface PredictionResultsProps {
    prediction: string;
    drugs: string[];
}

const PredictionResults = ({ prediction, drugs }: PredictionResultsProps) => {
    const handleExport = () => {
        const exportData = {
            drugs,
            prediction,
            timestamp: new Date().toISOString(),
            analysis: "DrugGuardian AI Analysis"
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `drug-analysis-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const getSeverityInfo = () => {
        const lowerPrediction = prediction.toLowerCase();
        if (lowerPrediction.includes("high risk") || lowerPrediction.includes("severe")) {
            return { level: "high", icon: XCircle, color: "text-destructive", bgColor: "bg-destructive/10", label: "High Risk" };
        } else if (lowerPrediction.includes("medium risk") || lowerPrediction.includes("moderate")) {
            return { level: "medium", icon: AlertTriangle, color: "text-warning", bgColor: "bg-warning/10", label: "Medium Risk" };
        } else if (lowerPrediction.includes("low risk") || lowerPrediction.includes("minimal")) {
            return { level: "low", icon: Info, color: "text-success", bgColor: "bg-success/10", label: "Low Risk" };
        }
        return { level: "unknown", icon: CheckCircle, color: "text-primary", bgColor: "bg-primary/10", label: "Analysis Complete" };
    };

    const severityInfo = getSeverityInfo();
    const SeverityIcon = severityInfo.icon;

    const timelineItems = drugs.map((drug, index) => ({
        drug,
        effect: `Analyzing ${drug} interactions...`,
        severity: severityInfo.level as "low" | "medium" | "high",
        time: `T+${index * 2}min`
    }));

    const cleanPrediction = prediction.replace(/^[#*]+\s*/gm, "").replace(/\n{2,}/g, "\n\n");

    // Function to highlight key words based on severity
    const highlightText = (text: string) => {
        const wordMap = [
            { words: ["high risk", "severe"], color: "text-destructive font-semibold" },
            { words: ["medium risk", "moderate"], color: "text-warning font-semibold" },
            { words: ["low risk", "minimal"], color: "text-success font-semibold" },
            { words: ["monitor"], color: "text-warning font-semibold" },
            { words: ["clinical review"], color: "text-destructive font-semibold" },
        ];

        let result: (string | JSX.Element)[] = [text];

        wordMap.forEach(({ words, color }) => {
            result = result.flatMap((segment) => {
                if (typeof segment !== "string") return [segment];
                const regex = new RegExp(`(${words.join("|")})`, "gi");
                const parts = segment.split(regex);
                return parts.map((part, idx) =>
                    words.some((w) => w.toLowerCase() === part.toLowerCase()) ? <span key={idx} className={color}>{part}</span> : part
                );
            });
        });

        return result;
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <Card className="shadow-medical">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div>
                            <CardTitle>Analysis Results</CardTitle>
                            <CardDescription>Interaction analysis for {drugs.length} drugs</CardDescription>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={handleExport} className="gap-2">
                                <Download className="w-4 h-4" />
                                Export
                            </Button>
                            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${severityInfo.bgColor}`}>
                                <SeverityIcon className={`w-4 h-4 ${severityInfo.color}`} />
                                <span className={`text-sm font-semibold ${severityInfo.color}`}>{severityInfo.label}</span>
                            </div>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* Drug List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pb-6">
                        {drugs.map((drug, index) => (
                            <div
                                key={drug}
                                className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-4 border border-primary/20 animate-scale-in"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                        <AlertTriangle className="w-5 h-5 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold text-foreground">{drug}</p>
                                        <p className="text-xs text-muted-foreground">Drug {index + 1}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Risk Meter */}
                    <RiskMeter level={severityInfo.level as "low" | "medium" | "high"} />

                    {/* Prediction Content */}
                    <div className="space-y-4">
                        {cleanPrediction.split('\n\n').map((section, index) => {
                            const trimmed = section.trim();
                            if (!trimmed) return null;

                            const isHeading = trimmed.includes(':') && trimmed.split(':')[0].length < 50;
                            const isBulletPoint = trimmed.startsWith('-') || trimmed.startsWith('•');

                            if (isHeading) {
                                const [heading, ...content] = trimmed.split(':');
                                return (
                                    <div
                                        key={index}
                                        className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-4 border-l-4 border-primary shadow-sm animate-fade-in"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <h3 className="font-bold text-lg text-primary mb-2 flex items-center gap-2">
                                            <AlertCircle className="w-5 h-5" />
                                            {heading.trim()}
                                        </h3>
                                        <p className="text-foreground leading-relaxed">{highlightText(content.join(':').trim())}</p>
                                    </div>
                                );
                            }

                            if (isBulletPoint) {
                                return (
                                    <div
                                        key={index}
                                        className="bg-card rounded-lg p-3 border border-border flex items-start gap-3 animate-fade-in"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                                        <p className="text-foreground leading-relaxed">{highlightText(trimmed.replace(/^[-•]\s*/, ''))}</p>
                                    </div>
                                );
                            }

                            return (
                                <div
                                    key={index}
                                    className="bg-muted/30 rounded-lg p-4 animate-fade-in"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <p className="text-foreground leading-relaxed">{highlightText(trimmed)}</p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Disclaimer */}
                    <div className="bg-accent/50 border border-accent-foreground/20 rounded-lg p-3 mt-4">
                        <p className="text-xs text-accent-foreground/80">
                            <strong>Important:</strong> This analysis is generated by AI and should be used as a supplementary
                            tool only. Always consult with a qualified healthcare professional before making any medical decisions.
                            The predictions are based on general pharmacological knowledge and may not account for individual
                            patient factors.
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Key Insights */}
            <KeyInsights severity={severityInfo.level} />

            {/* Interaction Timeline */}
            <InteractionTimeline items={timelineItems} />
        </div>
    );
};

export default PredictionResults;
