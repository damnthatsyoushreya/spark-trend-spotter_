import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface TrendScoreCardProps {
  score: number;
  momentum: string;
  delay?: number;
}

const TrendScoreCard = ({ score, momentum, delay = 0 }: TrendScoreCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass-card rounded-2xl p-6 hover:shadow-2xl transition-shadow relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 gradient-primary opacity-10 rounded-full blur-3xl" />
      
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-bold">Trend Score</h3>
        </div>

        <div className="text-5xl font-bold gradient-text mb-4">{score}</div>

        <Progress value={score} className="h-3 mb-4" />

        <div className="flex items-center gap-2">
          <span className="text-2xl">{momentum.split(" ")[0]}</span>
          <span className="font-semibold text-lg">{momentum.split(" ").slice(1).join(" ")}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default TrendScoreCard;
