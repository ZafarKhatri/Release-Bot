
# Release Bot

An automated notification system that monitors YouTube for new video releases and delivers rich notifications to Discord using RSS feeds and GitHub Actions.

![Node.js](https://img.shields.io/badge/Node.js-22-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Discord](https://img.shields.io/badge/Discord-Webhook-5865F2?style=flat-square&logo=discord&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![Release Bot](https://github.com/ZafarKhatri/Release-Bot/actions/workflows/release-bot.yml/badge.svg)

## Overview

Release Bot simplifies the process of tracking new YouTube releases by automatically monitoring RSS feeds and delivering notifications to a configured Discord channel.

The system uses GitHub Actions for cloud-based execution, eliminating the need for a continuously running local machine or dedicated server. It maintains persistent video history to prevent duplicate notifications and implements automatic retries to handle Discord API rate limits.

## Features

- Automated YouTube release monitoring
- Rich Discord notifications with video thumbnails
- Direct links to newly released videos
- Persistent video history using JSON storage
- Duplicate notification prevention
- Discord API rate-limit handling
- Automatic retry mechanism
- Scheduled and manual workflow execution
- Secure credential management
- No paid APIs or dedicated hosting required

## Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Core application logic |
| Node.js | Application runtime |
| Axios | HTTP requests and Discord webhook integration |
| RSS Parser | YouTube RSS feed processing |
| Dotenv | Environment variable management |
| JSON | Persistent video history storage |
| GitHub Actions | Cloud-based automation |
| Discord Webhooks | Notification delivery |

## System Architecture

```mermaid
flowchart TD
    A["GitHub Actions"] --> B["Initialize Release Bot"]
    B --> C["Fetch YouTube RSS Feed"]
    C --> D["Load Stored Video History"]
    D --> E{"History Empty?"}
    E -->|Yes| F["Initialize Video History"]
    E -->|No| G{"New Videos Found?"}
    G -->|No| H["End Execution"]
    G -->|Yes| I["Send Discord Notification"]
    I --> J{"Request Result"}
    J -->|Rate Limited| K{"Retries Remaining?"}
    K -->|Yes| L["Wait Before Retrying"]
    L --> I
    K -->|No| P["Report Failure"]
    J -->|Other Error| P
    J -->|Success| M["Save Video ID"]
    M --> N{"More New Videos?"}
    N -->|Yes| I
    N -->|No| O["Persist History to GitHub"]
    F --> O
    P --> O
    O --> H
```

## Project Structure

```text
Release-Bot/
│
├── .github/
│   └── workflows/
│       └── release-bot.yml
│
├── data/
│   └── posted.json
│
├── src/
│   ├── index.js
│   ├── youtube.js
│   ├── notifier.js
│   └── storage.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Module Description

| File | Responsibility |
|---|---|
| `src/index.js` | Controls the application execution flow |
| `src/youtube.js` | Fetches and processes YouTube RSS feeds |
| `src/notifier.js` | Sends Discord notifications and handles rate limits |
| `src/storage.js` | Manages persistent video history |
| `data/posted.json` | Stores previously processed video IDs |
| `release-bot.yml` | Configures automated GitHub Actions execution |
| `.env.example` | Provides an environment configuration template |

## Getting Started

### Prerequisites

- Node.js 22 or a compatible version
- npm
- Git
- A Discord server with webhook permissions
- A valid YouTube channel ID

### 1. Clone the Repository

```bash
git clone https://github.com/ZafarKhatri/Release-Bot.git
cd Release-Bot
```

### 2. Install Dependencies

```bash
npm ci
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory using `.env.example` as a reference.

```env
DISCORD_WEBHOOK_URL=your_discord_webhook_url
YOUTUBE_CHANNEL_ID=your_youtube_channel_id
```

| Variable | Description |
|---|---|
| `DISCORD_WEBHOOK_URL` | Webhook URL of the destination Discord channel |
| `YOUTUBE_CHANNEL_ID` | Unique ID of the YouTube channel to monitor |

Never commit your `.env` file or expose your Discord webhook URL publicly.

### 4. Create a Discord Webhook

1. Open your Discord server.
2. Navigate to Server Settings.
3. Select Integrations.
4. Open Webhooks.
5. Create a new webhook.
6. Select the destination channel.
7. Copy the webhook URL.
8. Add it to your environment configuration.

### 5. Initialize Video History

For a fresh deployment, initialize `data/posted.json` with an empty JSON array:

```json
[]
```

The first execution records existing videos without sending notifications.

Do not reset this file during normal operation, as it contains the history used for duplicate prevention.

### 6. Run the Application

```bash
node src/index.js
```

Example output:

```text
Checking YouTube for releases...
No new releases found.
```

When a new video is detected:

```text
Checking YouTube for releases...
Notification sent: Example Video Title
1 new releases posted.
```

## GitHub Actions Deployment

Release Bot can run automatically using GitHub Actions without requiring a continuously running local machine.

### Configure Repository Secrets

Navigate to:

**Repository Settings > Secrets and variables > Actions**

Create the following repository secrets:

- `DISCORD_WEBHOOK_URL`
- `YOUTUBE_CHANNEL_ID`

### Automated Execution

The workflow is configured with the following cron expression:

```yaml
on:
  schedule:
    - cron: '*/5 * * * *'
  workflow_dispatch:
```

The application is configured to check for new releases every five minutes.

Actual execution times may vary depending on GitHub Actions scheduling and runner availability.

### Manual Execution

The workflow can also be triggered manually:

1. Open the GitHub repository.
2. Navigate to the Actions tab.
3. Select Release Bot.
4. Click Run workflow.
5. Select the main branch and confirm.

Alternatively, use GitHub CLI:

```bash
gh workflow run release-bot.yml --ref main
```

### Monitor Workflow Execution

```bash
gh run list --limit 5
```

To view execution logs:

```bash
gh run view --log
```

## Notification Format

Each Discord notification includes:

- YouTube video title
- Channel or author name
- Direct video URL
- Video thumbnail
- Platform information
- Release status
- Publication timestamp

Notifications are delivered using Discord rich embeds for improved readability.

## Duplicate Prevention

Release Bot maintains a persistent record of processed video IDs in `data/posted.json`.

Before sending a notification, the application checks whether the video ID already exists in the stored history.

After successful notification delivery, the video ID is added to the history.

During cloud execution, GitHub Actions commits updated history back to the repository when changes are detected, allowing subsequent executions to retain previously processed video IDs.

## Rate-Limit Handling

Discord applies rate limits to webhook requests.

Release Bot handles HTTP 429 responses by:

1. Reading the retry delay returned by Discord.
2. Waiting for the required duration.
3. Retrying the notification request.
4. Limiting delivery attempts to five.
5. Maintaining a two-second delay between successful notifications.

This mechanism reduces the likelihood of failed notification delivery during periods with multiple new releases.

## Error Handling

The application includes handling for:

- Missing environment variables
- RSS feed retrieval failures
- Network request failures
- HTTP request timeouts
- Discord API rate limits
- Unsuccessful notification delivery
- Previously processed video IDs

Errors are logged to the console for debugging and workflow monitoring.

## Security

- Sensitive credentials are stored in environment variables.
- GitHub Actions uses encrypted repository secrets.
- Local environment files are excluded through `.gitignore`.
- Discord mentions are disabled in notification payloads.
- No YouTube API key is required.

## Testing Status

| Test | Status |
|---|---|
| Local application execution | Passed |
| YouTube RSS feed retrieval | Passed |
| Discord webhook delivery | Passed |
| Rich embed notifications | Passed |
| Persistent video history | Passed |
| Duplicate notification prevention | Passed |
| Manual GitHub Actions execution | Passed |
| Automatic scheduled execution | Pending verification |
| Automatic rate-limit recovery | Pending verification |

## Current Limitations

- Supports one configured YouTube channel at a time.
- GitHub Actions scheduled executions may experience delays.
- Video detection depends on YouTube RSS feed availability.
- Duplicate notifications may occur if delivery succeeds but history persistence fails.
- Videos that disappear from the RSS feed between checks may not be detected.

## Future Enhancements

- Multiple YouTube channel monitoring
- GitHub release notifications
- Support for additional notification platforms
- Database-based persistent storage
- Configurable notification templates
- Automated unit and integration testing
- Web-based subscription management dashboard

## Author

**Zafar Khatri**

[![GitHub](https://img.shields.io/badge/GitHub-ZafarKhatri-181717?style=flat-square&logo=github)](https://github.com/ZafarKhatri)

---

If you find this project useful, consider giving the repository a star.
