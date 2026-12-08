const Parser = require("rss-parser");

const parser = new Parser({
    timeout: 10000
});

async function fetchVideos() {
    const channelId = process.env.YOUTUBE_CHANNEL_ID;

    if (!channelId) {
        throw new Error("YouTube channel ID is missing.");
    }

    const feedUrl = 
        `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

    const feed = await parser.parseURL(feedUrl);

    return feed.items.map(video => ({
        id: video.id.replace("yt:video:", ""),
        title: video.title,
        link: video.link,
        author: video.author,
        publishedAt: video.pubDate
    }));
}

module.exports = { fetchVideos };