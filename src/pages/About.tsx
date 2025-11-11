import { motion } from "framer-motion";
import { TrendingUp, BarChart3, Heart, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Real-Time Trends",
      description: "Track what's hot and what's not across social media platforms in real-time.",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Sentiment Analysis",
      description: "Understand how your audience feels about trending topics and hashtags.",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Audience Insights",
      description: "Get deep insights into what resonates with your target audience.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Quick Analytics",
      description: "Make data-driven decisions with instant analytics and visualizations.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">TrendSense</span> ✨
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            TrendSense is your ultimate companion for understanding social media trends and audience sentiment.
            Built for influencers, digital marketers, and content creators who want to stay ahead of the curve.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card rounded-2xl p-8 hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mb-4 text-white">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-lg">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="glass-card rounded-2xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-6">How It Works 🚀</h2>
          <div className="max-w-3xl mx-auto space-y-6 text-lg text-muted-foreground">
            <p>
              <strong className="text-foreground">1. Search:</strong> Enter any hashtag or keyword you want to track
            </p>
            <p>
              <strong className="text-foreground">2. Analyze:</strong> Get instant sentiment analysis, trend scores, and keyword insights
            </p>
            <p>
              <strong className="text-foreground">3. Compare:</strong> Stack two hashtags side-by-side to see which performs better
            </p>
            <p>
              <strong className="text-foreground">4. Decide:</strong> Make informed content decisions based on real data
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-block glass-card rounded-2xl px-8 py-6">
            <p className="text-xl">
              <span className="gradient-text font-bold">Ready to decode the trends?</span> 🎯
            </p>
            <p className="text-muted-foreground mt-2">Start tracking hashtags on the Dashboard!</p>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
