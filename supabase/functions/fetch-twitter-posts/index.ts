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
    const { hashtag } = await req.json();
    const bearerToken = Deno.env.get('TWITTER_BEARER_TOKEN');

    if (!bearerToken) {
      throw new Error('Twitter bearer token not configured');
    }

    // Remove # if present and encode
    const cleanHashtag = hashtag.replace('#', '');
    const query = encodeURIComponent(`#${cleanHashtag}`);

    console.log(`Fetching tweets for: ${cleanHashtag}`);

    const response = await fetch(
      `https://api.twitter.com/2/tweets/search/recent?query=${query}&max_results=10&tweet.fields=created_at,public_metrics,author_id&expansions=author_id,attachments.media_keys&media.fields=url,preview_image_url&user.fields=username,profile_image_url`,
      {
        headers: {
          'Authorization': `Bearer ${bearerToken}`,
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Twitter API error:', response.status, errorText);
      
      // Return empty posts array for rate limit errors instead of throwing
      if (response.status === 429) {
        console.warn('Twitter rate limit exceeded');
        return new Response(
          JSON.stringify({ posts: [], rateLimited: true }),
          {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }
      
      throw new Error(`Twitter API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Transform the data to a simpler format
    const posts = data.data?.map((tweet: any) => {
      const author = data.includes?.users?.find((u: any) => u.id === tweet.author_id);
      const media = tweet.attachments?.media_keys?.map((key: string) => 
        data.includes?.media?.find((m: any) => m.media_key === key)
      ).filter(Boolean) || [];

      return {
        id: tweet.id,
        platform: 'twitter',
        username: author?.username || 'unknown',
        userImage: author?.profile_image_url || null,
        content: tweet.text,
        image: media[0]?.url || media[0]?.preview_image_url || null,
        timestamp: tweet.created_at,
        metrics: {
          likes: tweet.public_metrics?.like_count || 0,
          retweets: tweet.public_metrics?.retweet_count || 0,
          replies: tweet.public_metrics?.reply_count || 0,
        },
        url: `https://twitter.com/${author?.username}/status/${tweet.id}`
      };
    }) || [];

    console.log(`Found ${posts.length} tweets`);

    return new Response(JSON.stringify({ posts }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching Twitter posts:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: errorMessage, posts: [], rateLimited: true }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
