const fs = require("fs");
const path = require("path");

const filePath = path.join(
    __dirname, "../data/posted.json"
);

function getPostedVideos() {
    if (!fs.existsSync(filePath)) {
        return [];
    }

    const data = fs.readFileSync(filePath, "utf8");

    return JSON.parse(data);
}

function isVideoPosted(videoId) {
    const postedVideos = getPostedVideos();

    return postedVideos.includes(videoId);
}

function savePostedVideo(videoId) {
    const postedVideos = getPostedVideos();

    if (!postedVideos.includes(videoId)) {
        postedVideos.push(videoId);

        fs.writeFileSync(
            filePath,
            JSON.stringify(postedVideos, null, 2)
        );
    }
}

module.exports = {
    getPostedVideos,
    isVideoPosted,
    savePostedVideo
};