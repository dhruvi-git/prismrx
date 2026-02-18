import { useState, useEffect } from "react";
import { AlertCircle } from "lucide-react";
import Hero from "@/components/Hero";
import DrugSelector from "@/components/DrugSelector";
import PredictionResults from "@/components/PredictionResults";
import SearchHistory from "@/components/SearchHistory";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
    const [selectedDrugs, setSelectedDrugs] = useState<string[]>([]);
    const [prediction, setPrediction] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [searchHistory, setSearchHistory] = useState<Array<{ drugs: string[]; timestamp: string; id: string }>>([]);
    const { toast } = useToast();

    useEffect(() => {
        const saved = localStorage.getItem('drugSearchHistory');
        if (saved) setSearchHistory(JSON.parse(saved));
    }, []);

    const saveToHistory = (drugs: string[]) => {
        const newEntry = { drugs, timestamp: new Date().toISOString(), id: Date.now().toString() };
        const updated = [newEntry, ...searchHistory].slice(0, 10);
        setSearchHistory(updated);
        localStorage.setItem('drugSearchHistory', JSON.stringify(updated));
    };

    const handleAnalyze = async () => {
        if (selectedDrugs.length < 2) {
            toast({
                title: "Insufficient drugs",
                description: "Select at least 2 drugs for interaction analysis.",
                variant: "destructive",
            });
            return;
        }

        setIsLoading(true);
        setPrediction(null);

        try {
            const { data, error } = await supabase.functions.invoke('predict-side-effects', {
                body: { drugs: selectedDrugs }
            });

            if (error) throw error;
            if (data?.error) throw new Error(data.error);

            setPrediction(data.prediction);
            saveToHistory(selectedDrugs);

            toast({
                title: "Analysis complete",
                description: "Side effect prediction generated successfully.",
            });
        } catch (error) {
            console.error('Prediction error:', error);
            toast({
                title: "Analysis failed",
                description: error instanceof Error ? error.message : "Unable to generate prediction.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setSelectedDrugs([]);
        setPrediction(null);
    };

    const handleHistorySelect = (drugs: string[]) => {
        setSelectedDrugs(drugs);
        setPrediction(null);
        toast({
            title: "History loaded",
            description: `Selected ${drugs.length} drugs from history`,
        });
    };

    const handleClearHistory = () => {
        setSearchHistory([]);
        localStorage.removeItem('drugSearchHistory');
        toast({
            title: "History cleared",
            description: "Search history has been removed",
        });
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border bg-card shadow-card sticky top-0 z-50 backdrop-blur-sm bg-card/80">
                <div className="container mx-auto px-4 py-6 flex items-center justify-between">
                    <img src="/src/assets/icons/logo.png" alt="Logo" className="w-15 h-16 object-contain" />
                    <div className="ml-6 text-right">
                        <h1 className="text-3xl md:text-4xl lg:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            PrismRX
                        </h1>
                        <div className="h-1 w-14 bg-primary rounded-full mt-3 ml-auto transition-all duration-500 hover:w-20"></div>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <Hero />

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 space-y-8">
                {/* Info Banner */}
                <div className="bg-accent border border-accent-foreground/20 rounded-lg p-4 flex items-start gap-3 animate-fade-in">
                    <AlertCircle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
                    <div>
                        <h3 className="font-semibold text-accent-foreground">Clinical Decision Support Tool</h3>
                        <p className="text-sm text-accent-foreground/80 mt-1">
                            Uses AI to analyze drug combinations and predict side effects. Consult healthcare professionals for final decisions.
                        </p>
                    </div>
                </div>

                {/* Search History */}
                <div className="animate-fade-in">
                    <SearchHistory
                        history={searchHistory}
                        onSelect={handleHistorySelect}
                        onClear={handleClearHistory}
                    />
                </div>

                {/* Drug Selection */}
                <div className="animate-fade-in">
                    <DrugSelector
                        selectedDrugs={selectedDrugs}
                        onDrugsChange={setSelectedDrugs}
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 justify-center animate-fade-in">
                    <Button
                        onClick={handleAnalyze}
                        disabled={isLoading || selectedDrugs.length < 2}
                        size="lg"
                        className="bg-gradient-primary hover:opacity-90 shadow-medical"
                    >
                        {isLoading ? "Analyzing..." : "Analyze Interactions"}
                    </Button>
                    {(selectedDrugs.length > 0 || prediction) && (
                        <Button
                            onClick={handleReset}
                            variant="outline"
                            size="lg"
                            disabled={isLoading}
                        >
                            Reset
                        </Button>
                    )}
                </div>

                {/* Prediction Results */}
                {prediction && (
                    <div className="animate-fade-in">
                        <PredictionResults
                            prediction={prediction}
                            drugs={selectedDrugs}
                        />
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="border-t border-border mt-16 py-6">
                <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                    <p>© 2025 DrugGuardian. For educational and research purposes only.</p>
                    <p className="mt-1">Project by Harsh Bavaskar and Dhruvi Jain</p>
                </div>
            </footer>
        </div>
    );
};

export default Index;
