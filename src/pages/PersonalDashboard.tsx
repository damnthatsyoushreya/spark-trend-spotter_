import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Link, Plus, TrendingUp, Twitter, Instagram, Youtube } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

interface SocialAccount {
  id: string;
  platform: string;
  platform_username: string;
  is_active: boolean;
  connected_at: string;
}

const PersonalDashboard = () => {
  const { user } = useAuth();
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchSocialAccounts();
    }
  }, [user]);

  const fetchSocialAccounts = async () => {
    try {
      const { data, error } = await supabase
        .from("social_accounts")
        .select("*")
        .eq("user_id", user?.id)
        .eq("is_active", true);

      if (error) throw error;
      setSocialAccounts(data || []);
    } catch (error) {
      console.error("Error fetching social accounts:", error);
      toast.error("Failed to load social accounts");
    } finally {
      setLoading(false);
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "twitter":
        return <Twitter className="w-5 h-5" />;
      case "instagram":
        return <Instagram className="w-5 h-5" />;
      case "youtube":
        return <Youtube className="w-5 h-5" />;
      default:
        return <Link className="w-5 h-5" />;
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
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Your Personal <span className="gradient-text">Analytics Hub</span> 📊
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Track your content performance and audience insights
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-card p-6">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-bold">0</h3>
              </div>
              <p className="text-muted-foreground">Posts Analyzed</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-card p-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">💬</span>
                <h3 className="text-2xl font-bold">0</h3>
              </div>
              <p className="text-muted-foreground">Avg Sentiment Score</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="glass-card p-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">🔥</span>
                <h3 className="text-2xl font-bold">0</h3>
              </div>
              <p className="text-muted-foreground">Trending Hashtags</p>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Connected Accounts</h2>
              <p className="text-muted-foreground">
                Link your social media accounts to analyze your content
              </p>
            </div>
            <Button className="gradient-primary rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Add Account
            </Button>
          </div>

          {loading ? (
            <p className="text-center text-muted-foreground py-8">Loading accounts...</p>
          ) : socialAccounts.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-6xl mb-4 block">🔗</span>
              <p className="text-xl text-muted-foreground mb-6">
                No accounts connected yet
              </p>
              <p className="text-sm text-muted-foreground">
                Connect your social media accounts to start analyzing your content
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {socialAccounts.map((account) => (
                <Card key={account.id} className="p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3">
                    {getPlatformIcon(account.platform)}
                    <div className="flex-1">
                      <p className="font-medium capitalize">{account.platform}</p>
                      <p className="text-sm text-muted-foreground">
                        @{account.platform_username}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default PersonalDashboard;
