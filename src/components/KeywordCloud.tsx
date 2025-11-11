import { motion } from "framer-motion";

interface KeywordCloudProps {
  keywords: string[];
  delay?: number;
}

const KeywordCloud = ({ keywords, delay = 0 }: KeywordCloudProps) => {
  const sizes = ["text-lg", "text-xl", "text-2xl", "text-3xl", "text-base"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass-card rounded-2xl p-6 hover:shadow-2xl transition-shadow"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🌈</span>
        <h3 className="text-xl font-bold">Top Keywords</h3>
      </div>

      <div className="flex flex-wrap gap-3 items-center justify-center min-h-[200px]">
        {keywords.map((keyword, index) => (
          <motion.span
            key={keyword}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + index * 0.1, duration: 0.3 }}
            className={`${sizes[index % sizes.length]} font-semibold px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 hover:from-primary/30 hover:to-accent/30 cursor-pointer transition-all hover:scale-110`}
          >
            {keyword}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default KeywordCloud;
