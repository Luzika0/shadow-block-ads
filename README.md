# Shadow Block Ads

Personal Shadowrocket modules for privacy-focused DNS filtering and selected app request/response modifications.

## YouTube Performance

The YouTube module sets an English caption-language preference and applies the response handler to selected YouTube API endpoints. Normal playback requests are left untouched.

### Install in Shadowrocket

1. Copy this module URL:

   `https://raw.githubusercontent.com/Luzika0/shadow-block-ads/main/Panha.sgmodule`

2. Open **Shadowrocket** on your iPhone.
3. Go to **Modules** and tap **+**.
4. Paste the URL and tap **Download** or **Add**.
5. Enable **Panha - YouTube**.
6. Restart YouTube and test playback.

If already installed, refresh/update the module to get the latest version.

### Enable HTTPS inspection (MITM)

The response script needs HTTPS inspection for `youtubei.googleapis.com`:

1. In Shadowrocket, open **Settings → Certificate** and generate/install its CA certificate (labels may vary by version).
2. Follow iOS prompts to install the certificate profile.
3. Open **iOS Settings → General → About → Certificate Trust Settings** and enable full trust for the Shadowrocket certificate.
4. In Shadowrocket, enable HTTPS decryption/MITM and ensure `youtubei.googleapis.com` is included.

Only enable HTTPS inspection for hosts you understand and trust. Without MITM, the YouTube response script may not run.

### Features

- Sets the script caption-language preference to English (`en`).
- Retains the optional UMP playback handler for testing background playback; this does not guarantee screen-off playback or unlock YouTube Premium.
- Applies the response handler to selected YouTube API endpoints.
- Removes selected headers from YouTube `log_event` requests.
- Includes optional `googlevideo.com/initplayback` UMP handling through the configured Maasea Worker when cached keys match. If keys are missing or mismatch, the script clears its cached key state and lets the original request continue.
- Does not remove video formats, force audio-only playback, unlock YouTube Premium, or bypass subscriptions.
- The script's `blockUpload` and `blockImmersive` arguments are enabled; Shorts blocking is disabled.

### Troubleshooting

- **YouTube does not load:** Temporarily disable the module and test again. If playback works, re-enable it and disable filtering rules one by one to find a conflict.
- **Scripts do not run:** Check that the module is enabled, script URLs are reachable, the Shadowrocket CA is trusted, and HTTPS decryption covers `youtubei.googleapis.com`.
- **Captions are not English:** `en` is a language preference, not a guarantee. Captions must be available for the video.
- **Playback is slow:** A module cannot increase ISP/VPN bandwidth or guarantee a faster CDN route. Compare playback with the module disabled.

## Spotify Privacy

The repository also includes a separate Spotify privacy module:

- [Spotify.Privacy.sgmodule](https://raw.githubusercontent.com/Luzika0/shadow-block-ads/main/Spotify.Privacy.sgmodule)

It filters selected third-party advertising and analytics domains. It does not unlock Premium features or guarantee blocking Spotify-served ads.

## Repository files

| File | Purpose |
| --- | --- |
| [Panha.sgmodule](https://github.com/Luzika0/shadow-block-ads/blob/main/Panha.sgmodule) | YouTube Performance module |
| [youtube.request.js](https://github.com/Luzika0/shadow-block-ads/blob/main/youtube.request.js) | YouTube request handler |
| [youtube.response.js](https://github.com/Luzika0/shadow-block-ads/blob/main/youtube.response.js) | YouTube response handler |
| [Spotify.Privacy.sgmodule](https://github.com/Luzika0/shadow-block-ads/blob/main/Spotify.Privacy.sgmodule) | Spotify privacy filtering |

## Notes

- Provided as-is. YouTube may change its API, and compatibility can vary by Shadowrocket/iOS version.
- The YouTube scripts are based on upstream project scripts. Copying them here does not mean every external dependency is self-hosted.
- Domain rules may affect other apps that contact the same third-party domains.
- Review scripts and rules before enabling them. Disable the module if it causes app or playback issues.
