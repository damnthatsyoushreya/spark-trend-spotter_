import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { keyword } = await req.json();
    const cleanKeyword = keyword.replace('#', '');
    
    console.log(`Fetching Reddit posts for: ${cleanKeyword}`);

    // Reddit's JSON API doesn't require authentication for public posts
    const response = await fetch(
      `https://www.reddit.com/search.json?q=${encodeURIComponent(cleanKeyword)}&sort=new&limit=10`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; TrendSense/1.0; +https://trendsense.app)'
        }
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Reddit API error:', response.status, errorText);
      
      // Return empty posts for rate limits and blocks (403, 429)
      if (response.status === 429 || response.status === 403) {
        console.warn(`Reddit API blocked or rate limited (${response.status})`);
        return new Response(
          JSON.stringify({ posts: [], rateLimited: true }),
          {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }
      
      throw new Error(`Reddit API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Transform Reddit data to our format
    const posts = data.data?.children?.map((child: any) => {
      const post = child.data;
      
      // Get the best image available
      let image = null;
      if (post.preview?.images?.[0]?.source?.url) {
        image = post.preview.images[0].source.url.replace(/&amp;/g, '&');
      } else if (post.thumbnail && post.thumbnail.startsWith('http')) {
        image = post.thumbnail;
      }

      return {
        id: post.id,
        platform: 'reddit',
        username: post.author,
        userImage: null,
        content: post.title,
        description: post.selftext?.substring(0, 200) || '',
        image,
        timestamp: new Date(post.created_utc * 1000).toISOString(),
        metrics: {
          upvotes: post.ups || 0,
          comments: post.num_comments || 0,
        },
        subreddit: post.subreddit_name_prefixed,
        url: `https://reddit.com${post.permalink}`
      };
    }).filter((post: any) => post.content) || [];

    console.log(`Found ${posts.length} Reddit posts`);

    return new Response(JSON.stringify({ posts }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching Reddit posts:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: errorMessage, posts: [], rateLimited: true }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
