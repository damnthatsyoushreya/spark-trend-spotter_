import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SentimentCard from "@/components/SentimentCard";
import TrendChart from "@/components/TrendChart";
import { getMockHashtagData, HashtagAnalytics } from "@/lib/mockData";

const Compare = () => {
  const [hashtag1, setHashtag1] = useState("");
  const [hashtag2, setHashtag2] = useState("");
  const [analytics1, setAnalytics1] = useState<HashtagAnalytics | null>(null);
  const [analytics2, setAnalytics2] = useState<HashtagAnalytics | null>(null);

  const handleCompare = () => {
    if (hashtag1.trim() && hashtag2.trim()) {
      const tag1 = hashtag1.startsWith("#") ? hashtag1 : `#${hashtag1}`;
      const tag2 = hashtag2.startsWith("#") ? hashtag2 : `#${hashtag2}`;
      setAnalytics1(getMockHashtagData(tag1));
      setAnalytics2(getMockHashtagData(tag2));
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Compare</span> Hashtag Trends 📊
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            See how two hashtags stack up against each other
          </p>

          <div className="max-w-4xl mx-auto space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="text"
                  placeholder="First hashtag..."
                  value={hashtag1}
                  onChange={(e) => setHashtag1(e.target.value)}
                  className="pl-10 h-14 text-lg rounded-xl border-2"
                />
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Second hashtag..."
                  value={hashtag2}
                  onChange={(e) => setHashtag2(e.target.value)}
                  className="pl-10 h-14 text-lg rounded-xl border-2"
                />
              </div>
            </div>
            <Button
              onClick={handleCompare}
              className="h-14 px-12 text-lg rounded-xl gradient-primary hover:opacity-90 transition-opacity"
            >
              Compare Now
            </Button>
          </div>
        </motion.div>

        {analytics1 && analytics2 && (
          <div className="space-y-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-center gradient-text">
                  {analytics1.hashtag}
                </h2>
                <SentimentCard sentiment={analytics1.sentiment} delay={0.1} />
                <TrendChart data={analytics1.timeline} delay={0.2} />
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Trend Score</span>
                    <span className="text-3xl font-bold gradient-text">{analytics1.trendScore}</span>
                  </div>
                  <div className="mt-2 text-lg">{analytics1.momentum}</div>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-center gradient-text">
                  {analytics2.hashtag}
                </h2>
                <SentimentCard sentiment={analytics2.sentiment} delay={0.1} />
                <TrendChart data={analytics2.timeline} delay={0.2} />
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Trend Score</span>
                    <span className="text-3xl font-bold gradient-text">{analytics2.trendScore}</span>
                  </div>
                  <div className="mt-2 text-lg">{analytics2.momentum}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Compare;
