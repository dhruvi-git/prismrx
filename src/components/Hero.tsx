import { Shield, Sparkles, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";

const Hero = () => {
    const stats = [
        { icon: Shield, value: "99.2%", label: "Accuracy", delay: 0 },
        { icon: TrendingUp, value: "15K+", label: "Drug Database", delay: 150 },
        { icon: Sparkles, value: "Real-time", label: "Analysis", delay: 300 },
    ];

    // Split heading into lines for staggered animation
    const headingLines = [
        "Advanced Polypharmacy",
        "Safety Analysis",
    ];

    return (
        <section className="relative overflow-hidden bg-gradient-hero py-16 px-4">
            {/* Background image */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `url(${heroImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-background" />

            <div className="container mx-auto relative z-10">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    {/* Highlight badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-200/10 border border-violet-100/20 mb-4 animate-fade-in-up">
                        <Sparkles className="w-4 h-4 text-sky-100" />
                        <span className="text-sm font-medium text-sky-100">
              AI-Powered Clinical Intelligence
            </span>
                    </div>

                    {/* Animated heading */}
                    <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground leading-tight">
                        {headingLines.map((line, index) => (
                            <div
                                key={index}
                                className="overflow-hidden"
                            >
                <span
                    className="block text-primary-foreground bg-gradient-primary bg-clip-text text-transparent animate-fade-in-up"
                    style={{ animationDelay: `${index * 200}ms`, animationFillMode: "forwards" }}
                >
                  {line}
                </span>
                            </div>
                        ))}
                    </h1>

                    {/* Description */}
                    <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: `${headingLines.length * 200}ms`, animationFillMode: "forwards" }}>
                        Leverage cutting-edge AI to predict drug interactions and side effects
                        with clinical precision. Protect patients with data-driven insights.
                    </p>

                    {/* Stats section */}
                    <div className="flex flex-wrap justify-center gap-8 pt-6">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 opacity-0 animate-fade-in-up"
                                    style={{ animationDelay: `${stat.delay + headingLines.length * 200}ms`, animationFillMode: "forwards" }}
                                >
                                    <div className="p-2 rounded-lg bg-primary-foreground/10">
                                        <Icon className="w-5 h-5 text-primary-foreground" />
                                    </div>
                                    <div className="text-left">
                                        <div className="text-2xl font-bold text-primary-foreground">{stat.value}</div>
                                        <div className="text-sm text-primary-foreground/70">{stat.label}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
