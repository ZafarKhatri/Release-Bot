require("dotenv").config();

const { fetchVideos } = require("./youtube");
const { sendNotification } = require("./notifier");

const {
    getPostedVideos,
    isVideoPosted,
    savePostedVideo
} = require("./storage");

async function main() {
    try {
        console.log("Checking YouTube for releases...");

        const videos = await fetchVideos();

        if (videos.length === 0) {
            console.log("No videos found.");
            return;
        }

        // Initialize storage without posting old videos
        if (getPostedVideos().length === 0) {
            for (const video of videos) {
                savePostedVideo(video.id);
            }

            console.log("Initial video history saved.");
            return;
        }

        const newVideos = videos.filter(
            video => !isVideoPosted(video.id)
        ).reverse();

        if (newVideos.length === 0) {
            console.log("No new releases found.");
            return;
        }

        for (const video of newVideos) {
            await sendNotification(video);
            savePostedVideo(video.id);
        }

        console.log(`${newVideos.length} new releases posted.`);

    } catch (error) {
        console.error("Error:", error.message);
        process.exitCode = 1;
    }
}

main();