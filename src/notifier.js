const axios = require("axios");

const sleep = (ms) => new Promise(
    resolve => setTimeout(resolve, ms)
);

async function sendNotification(video) {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
        throw new Error("Discord webhook URL is missing.");
    }

    const payload = {
        username: "Release Bot",
        content: "🎬 New YouTube release!",
        allowed_mentions: {
            parse: []
        },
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
    };

    const maxAttempts = 5;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            await axios.post(webhookUrl, payload, {
                timeout: 10000
            });

            console.log(`Notification sent: ${video.title}`);

            await sleep(2000);

            return;

        } catch (error) {
            if (
                error.response?.status === 429 &&
                attempt < maxAttempts
            ) {
                const retryAfter = Number(
                    error.response.data?.retry_after ?? 5
                );

                const waitTime = Math.max(
                    retryAfter * 1000, 2000
                );

                console.log(
                    `Rate limited. Retrying in ${waitTime / 1000}s...`
                );

                await sleep(waitTime + 500);

            } else {
                throw error;
            }
        }
    }
}

module.exports = { sendNotification };