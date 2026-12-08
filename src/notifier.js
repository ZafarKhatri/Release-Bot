const axios = require("axios");

async function sendNotification(video) {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
        throw new Error("Discord webhook URL is missing.");
    }

    await axios.post(webhookUrl, {
        username: "Release Bot",
        content: "🎬 New YouTube release!",
        embeds: [
            {
                title: video.title,
                url: video.link,
                color: 16711680,

                author: {
                    name: video.author || "YouTube"
                },

                description: "A new video has been released. Watch it now!",

                image: {
                    url: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
                },

                fields: [
                    {
                        name: "Platform",
                        value: "YouTube",
                        inline: true
                    },
                    {
                        name: "Status",
                        value: "Released",
                        inline: true
                    }
                ],

                timestamp: new Date(video.publishedAt).toISOString(),

                footer: {
                    text: "Release Bot | Automated Notifications"
                }
            }
        ]
    }, {
        timeout: 10000
    });

    console.log(`Notification sent: ${video.title}`);
}

module.exports = { sendNotification };