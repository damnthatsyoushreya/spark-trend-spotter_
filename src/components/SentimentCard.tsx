import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { SentimentData } from "@/lib/mockData";
import { Smile, Meh, Frown } from "lucide-react";

interface SentimentCardProps {
  sentiment: SentimentData;
  delay?: number;
}

const SentimentCard = ({ sentiment, delay = 0 }: SentimentCardProps) => {
  const data = [
    { name: "Positive", value: sentiment.positive, color: "hsl(var(--success))" },
    { name: "Neutral", value: sentiment.neutral, color: "hsl(var(--warning))" },
    { name: "Negative", value: sentiment.negative, color: "hsl(var(--destructive))" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass-card rounded-2xl p-6 hover:shadow-2xl transition-shadow"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">💬</span>
        <h3 className="text-xl font-bold">Sentiment Analysis</h3>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3 mt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smile className="w-5 h-5 text-success" />
            <span className="font-medium">Positive</span>
          </div>
          <span className="font-bold text-success">{sentiment.positive}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Meh className="w-5 h-5 text-warning" />
            <span className="font-medium">Neutral</span>
          </div>
          <span className="font-bold text-warning">{sentiment.neutral}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Frown className="w-5 h-5 text-destructive" />
            <span className="font-medium">Negative</span>
          </div>
          <span className="font-bold text-destructive">{sentiment.negative}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SentimentCard;
