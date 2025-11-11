import { Card } from "@/components/ui/card";
import { ExternalLink, Youtube, Twitter } from "lucide-react";
import { motion } from "framer-motion";

interface PostCardProps {
  post: {
    id: string;
    platform: 'twitter' | 'youtube' | 'reddit';
    username: string;
    userImage?: string | null;
    content: string;
    description?: string;
    image?: string | null;
    timestamp: string;
    metrics?: {
      likes?: number;
      retweets?: number;
      replies?: number;
      upvotes?: number;
      comments?: number;
    };
    subreddit?: string;
    url: string;
  };
  delay?: number;
}

const PostCard = ({ post, delay = 0 }: PostCardProps) => {
  const platformConfig = {
    twitter: {
      icon: <Twitter className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      borderColor: 'border-blue-500/30',
      bgColor: 'bg-blue-500/10',
    },
    youtube: {
      icon: <Youtube className="w-6 h-6" />,
      color: 'from-red-500 to-red-600',
      borderColor: 'border-red-500/30',
      bgColor: 'bg-red-500/10',
    },
    reddit: {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
        </svg>
      ),
      color: 'from-orange-500 to-orange-600',
      borderColor: 'border-orange-500/30',
      bgColor: 'bg-orange-500/10',
    },
  };

  const config = platformConfig[post.platform];
  const displayName = post.platform === 'reddit' 
    ? `r/${post.subreddit?.replace('r/', '')}` 
    : `@${post.username}`;

  return (
    <motion.a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="block"
    >
      <Card className={`glass-card overflow-hidden border-2 ${config.borderColor} hover:shadow-xl transition-all duration-300 group`}>
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${config.color}`} />
        
        <div className="p-5">
          <div className="flex items-start gap-4">
            {/* Platform Icon */}
            <div className={`${config.bgColor} rounded-xl p-3 ${config.color.replace('from-', 'text-').replace(/to-.*/, '')} group-hover:scale-110 transition-transform duration-300`}>
              {config.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold text-sm truncate">{displayName}</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">
                  {new Date(post.timestamp).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
              
              <p className="text-sm text-foreground/90 line-clamp-2 mb-3 leading-relaxed">
                {post.content}
              </p>

              {/* View Link */}
              <div className="flex items-center gap-2 text-xs font-medium text-primary group-hover:gap-3 transition-all">
                <span>View on {post.platform.charAt(0).toUpperCase() + post.platform.slice(1)}</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        {/* Hover Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-r ${config.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
      </Card>
    </motion.a>
  );
};

export default PostCard;
