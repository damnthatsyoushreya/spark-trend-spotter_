import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SentimentCard from "@/components/SentimentCard";
import TrendChart from "@/components/TrendChart";
import TrendScoreCard from "@/components/TrendScoreCard";
import KeywordCloud from "@/components/KeywordCloud";
import PostCard from "@/components/PostCard";
import { getMockHashtagData, HashtagAnalytics } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [analytics, setAnalytics] = useState<HashtagAnalytics | null>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchPosts = async (keyword: string) => {
    setLoadingPosts(true);
    try {
      const results = await Promise.allSettled([
        supabase.functions.invoke('fetch-twitter-posts', {
          body: { hashtag: keyword }
        }),
        supabase.functions.invoke('fetch-youtube-posts', {
          body: { keyword }
        }),
        supabase.functions.invoke('fetch-reddit-posts', {
          body: { keyword }
        })
      ]);

      const [tw, yt, rd] = results;
      const twitterResponse: any = tw.status === 'fulfilled' ? tw.value : { data: { posts: [] }, error: tw.reason };
      const youtubeResponse: any = yt.status === 'fulfilled' ? yt.value : { data: { posts: [] }, error: yt.reason };
      const redditResponse: any = rd.status === 'fulfilled' ? rd.value : { data: { posts: [] }, error: rd.reason };

      // Handle platform issues gracefully
      const warnings: string[] = [];
      if (twitterResponse.error || twitterResponse.data?.rateLimited) {
        warnings.push("Twitter");
      }
      if (youtubeResponse.error || youtubeResponse.data?.rateLimited) {
        warnings.push("YouTube");
      }
      if (redditResponse.error || redditResponse.data?.rateLimited) {
        warnings.push("Reddit");
      }
      
      if (warnings.length > 0) {
        toast.warning(`${warnings.join(" and ")} issues detected. Showing available results.`);
      }

      const allPosts = [
        ...(twitterResponse.data?.posts || []),
        ...(youtubeResponse.data?.posts || []),
        ...(redditResponse.data?.posts || [])
      ];

      // Sort by timestamp, most recent first
      allPosts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      
      setPosts(allPosts);
      
      if (allPosts.length === 0) {
        toast.info("No posts found for this keyword");
      } else {
        const twitterCount = twitterResponse.data?.posts?.length || 0;
        const youtubeCount = youtubeResponse.data?.posts?.length || 0;
        const redditCount = redditResponse.data?.posts?.length || 0;
        console.log(`Loaded ${twitterCount} Twitter, ${youtubeCount} YouTube, and ${redditCount} Reddit posts`);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast.error("Failed to fetch posts");
      setPosts([]);
    } finally {
      setLoadingPosts(false);
    }
  };

  const handleSearch = () => {
    if (searchTerm.trim()) {
      const hashtag = searchTerm.startsWith("#") ? searchTerm : `#${searchTerm}`;
      setAnalytics(getMockHashtagData(hashtag));
      fetchPosts(searchTerm.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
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
            Discover What's Trending <span className="gradient-text">Right Now</span> 🚀
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Track sentiment, trends, and engagement for any hashtag in real-time
          </p>

          <div className="max-w-2xl mx-auto flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Enter a hashtag (e.g., #AI, #FashionWeek)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10 h-14 text-lg rounded-xl border-2"
              />
            </div>
            <Button
              onClick={handleSearch}
              className="h-14 px-8 text-lg rounded-xl gradient-primary hover:opacity-90 transition-opacity"
            >
              Analyze
            </Button>
          </div>

          {!analytics && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-2 justify-center"
              >
                <span className="text-muted-foreground">Try:</span>
                {["#AI", "#FashionWeek", "#MachineLearning", "#Fitness"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchTerm(tag);
                      setAnalytics(getMockHashtagData(tag));
                    }}
                    className="px-4 py-1 rounded-full bg-muted hover:bg-muted/80 transition-colors font-medium"
                  >
                    {tag}
                  </button>
                ))}
              </motion.div>

              {user && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-12"
                >
                  <Card className="glass-card p-8 text-center">
                    <Sparkles className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-2xl font-bold mb-2">
                      Ready for <span className="gradient-text">Personal Insights</span>?
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Connect your social accounts to analyze your own content and see how your trends compare to the world
                    </p>
                    <Button
                      onClick={() => navigate("/my-dashboard")}
                      className="gradient-primary rounded-xl"
                    >
                      Go to My Analytics
                    </Button>
                  </Card>
                </motion.div>
              )}
            </>
          )}
        </motion.div>

        {analytics && (
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl font-bold">
                Analytics for <span className="gradient-text">{analytics.hashtag}</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SentimentCard sentiment={analytics.sentiment} delay={0.1} />
              <TrendScoreCard score={analytics.trendScore} momentum={analytics.momentum} delay={0.2} />
              <KeywordCloud keywords={analytics.topKeywords} delay={0.3} />
            </div>

            <div className="grid grid-cols-1 gap-6">
              <TrendChart data={analytics.timeline} delay={0.4} />
            </div>

            {/* Related Posts Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12"
            >
              <h3 className="text-2xl font-bold mb-6">
                Related Posts from <span className="gradient-text">Social Media</span>
              </h3>
              
              {loadingPosts ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <p className="mt-4 text-muted-foreground">Fetching posts...</p>
                </div>
              ) : posts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {posts.map((post, index) => (
                    <PostCard key={`${post.platform}-${post.id}`} post={post} delay={0.05 * index} />
                  ))}
                </div>
              ) : (
                <Card className="glass-card p-8 text-center">
                  <p className="text-muted-foreground">No posts found for this keyword</p>
                </Card>
              )}
            </motion.div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
