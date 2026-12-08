
# Release Bot

An automated notification system that monitors YouTube channels for new video releases and delivers rich notifications to Discord using RSS feeds and GitHub Actions.

## Features

- Automated YouTube release monitoring
- Rich Discord notifications with video thumbnails
- Persistent video history using JSON storage
- Duplicate notification prevention
- Discord rate-limit handling and automatic retries
- Scheduled execution using GitHub Actions
- Secure environment variable management
- No paid APIs or dedicated hosting required

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Application runtime |
| Axios | Discord webhook requests |
| RSS Parser | YouTube RSS feed processing |
| Dotenv | Environment variable management |
| JSON | Persistent video history |
| GitHub Actions | Cloud automation |

## System Architecture

```mermaid
flowchart TD
    A[GitHub Actions Scheduler] --> B[Release Bot]
    B --> C[Fetch YouTube RSS Feed]
    C --> D[Check Video History]
    D --> E{New Video?}
    E -->|Yes| F[Send Discord Notification]
    E -->|No| G[End Execution]
    F --> H[Update Video History]
    H --> I[Commit History to GitHub]
```

## Project Structure

```text
Release-Bot/
├── .github/
│   └── workflows/
│       └── release-bot.yml
├── data/
│   └── posted.json
├── src/
│   ├── index.js
│   ├── youtube.js
│   ├── notifier.js
│   └── storage.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ZafarKhatri/Release-Bot.git
cd Release-Bot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file using `.env.example` as a reference.

```env
DISCORD_WEBHOOK_URL=your_discord_webhook_url
YOUTUBE_CHANNEL_ID=your_youtube_channel_id
```

### 4. Run locally

```bash
node src/index.js
```

## GitHub Actions Deployment

Navigate to:

Settings > Secrets and variables > Actions

Create the following repository secrets:

- `DISCORD_WEBHOOK_URL`
- `YOUTUBE_CHANNEL_ID`

Enable the Release Bot workflow under the Actions tab.

The workflow is configured to check for new releases every five minutes. It also supports manual execution.

## How It Works

1. Fetch the latest videos from the configured YouTube channel.
2. Compare video IDs against the stored history.
3. Identify previously unseen releases.
4. Send rich notifications through a Discord webhook.
5. Save successfully processed video IDs.
6. Persist the updated history to the GitHub repository.

On the first execution with an empty history, existing videos are recorded without sending notifications.

## Error Handling

The application handles:

- Missing environment variables
- Network request failures
- Discord HTTP 429 rate limits
- Automatic retry delays
- Duplicate video IDs

## Current Limitations

- Supports one configured YouTube channel at a time.
- Scheduled execution may be delayed by GitHub Actions.
- Video availability depends on the YouTube RSS feed.
- Duplicate notifications are possible if delivery succeeds but history persistence fails.

## Future Improvements

- Multiple YouTube channel support
- GitHub release monitoring
- Additional notification platforms
- Automated unit and integration testing
- Dashboard for managing subscriptions

## Author

**Zafar Khatri**

[GitHub Profile](https://github.com/ZafarKhatri)

---

Built as an internship technical assignment for The Moon Devs.
