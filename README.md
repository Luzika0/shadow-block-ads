# Shadow Block Ads

Personal Shadowrocket modules for privacy-focused DNS filtering and selected app request/response modifications.

## YouTube

The Panha module applies selected YouTube API response modifications, an English caption-language preference, and optional UMP playback-request handling.

### Install in Shadowrocket

1. Add this module URL:
   `https://raw.githubusercontent.com/Luzika0/shadow-block-ads/main/Panha.sgmodule`
2. Open **Shadowrocket → Modules**.
3. Add or refresh the module and enable **Panha - YouTube**.
4. Restart YouTube and test playback.

### HTTPS inspection (MITM)

The response and request scripts require HTTPS inspection for the listed YouTube hosts.

1. In Shadowrocket, generate and install its CA certificate.
2. In iOS **Settings → General → About → Certificate Trust Settings**, enable full trust for the Shadowrocket certificate.
3. Enable HTTPS decryption/MITM in Shadowrocket.
4. Confirm that `youtubei.googleapis.com` and `*.googlevideo.com` are included.

Only inspect traffic for hosts you understand and trust.

### Configuration

- Script arguments and comments are in English.
- Caption language preference is set to English (`en`).
- Upload and immersive-section buttons are filtered by the response script.
- Shorts filtering is disabled.
- The UMP `initplayback` handler is enabled. It relies on the request script's external Worker integration and does not guarantee screen-off playback.
- The `log_event` handler removes selected request headers.
- This module does not unlock YouTube Premium or guarantee access to subscription-only features.

### Troubleshooting

- **Playback fails:** Disable the `youtube.request.init` rule first and retest. If playback recovers, the UMP handler or its external Worker may be incompatible.
- **Scripts do not run:** Check the module is enabled, script URLs are reachable, the Shadowrocket CA is trusted, and MITM covers the required hosts.
- **Captions are not English:** The script sets a preference; the video must provide English captions.
- **Background playback stops:** This module cannot guarantee background playback. YouTube may enforce account-level Premium restrictions.

## Spotify Privacy

The repository also includes a separate Spotify privacy module:

- [Spotify.Privacy.sgmodule](https://raw.githubusercontent.com/Luzika0/shadow-block-ads/main/Spotify.Privacy.sgmodule)

It filters selected third-party advertising and analytics domains. It does not unlock Premium features or guarantee blocking Spotify-served ads.

## Repository files

| File | Purpose |
| --- | --- |
| [Panha.sgmodule](https://github.com/Luzika0/shadow-block-ads/blob/main/Panha.sgmodule) | YouTube and YouTube Music module |
| [youtube.request.js](https://github.com/Luzika0/shadow-block-ads/blob/main/youtube.request.js) | YouTube request handler |
| [youtube.response.js](https://github.com/Luzika0/shadow-block-ads/blob/main/youtube.response.js) | YouTube response handler |
| [Spotify.Privacy.sgmodule](https://github.com/Luzika0/shadow-block-ads/blob/main/Spotify.Privacy.sgmodule) | Spotify privacy filtering |

## Notes

- Provided as-is. YouTube may change its API; compatibility varies by Shadowrocket and iOS version.
- The YouTube scripts are based on upstream project scripts. External dependencies are not hosted by this repository.
- Disable the module if it causes playback or app issues.
