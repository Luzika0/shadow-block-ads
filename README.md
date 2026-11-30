# Shadow Block Ads

<p align="center">
  <img src="assets/shadow-block-ads.svg" alt="Shadow Block Ads icon" width="128">
</p>

<h1 align="center">Shadow Block Ads</h1>

<p align="center">
  Personal Shadowrocket modules for YouTube, YouTube Music, and Spotify.
</p>

<p align="center">
  <a href="https://github.com/Luzika0/shadow-block-ads">Repository</a>
  ·
  <a href="https://raw.githubusercontent.com/Luzika0/shadow-block-ads/main/Panha.sgmodule">Install module</a>
</p>

## Overview

This repository contains a combined Shadowrocket module and its supporting scripts. It provides selected YouTube/YouTube Music response modifications and Spotify ad-related request filtering and interface-response modifications.

> **Important:** These are experimental client-side modifications. They do not provide a Spotify or YouTube Premium subscription, and they cannot guarantee removal of every advertisement or access to subscription-only services. App and server updates may break compatibility.

## Install

1. Copy the module URL:
   `https://raw.githubusercontent.com/Luzika0/shadow-block-ads/main/Panha.sgmodule`
2. Open **Shadowrocket → Modules**.
3. Add the URL as a remote module, then enable it.
4. Review the module's arguments and keep only the features you want enabled.
5. Restart YouTube, YouTube Music, or Spotify and test the features.

## HTTPS inspection (MITM)

The module includes HTTPS request/response scripts. For those scripts to run:

1. Generate and install the Shadowrocket CA certificate.
2. On iOS, open **Settings → General → About → Certificate Trust Settings** and enable full trust for the Shadowrocket certificate.
3. Enable HTTPS decryption in Shadowrocket.
4. Confirm the module's MITM hostname list includes the hosts required by the enabled scripts.

Only decrypt traffic for services and domains you understand and trust. HTTPS inspection exposes traffic to the proxy on your device.

## YouTube and YouTube Music

The YouTube response script handles selected YouTube API responses, including ad-related content filtering, optional Shorts filtering, navigation-item filtering, and caption-language preferences. The request script contains request-side handlers for selected playback and logging endpoints.

### Module arguments

| Argument | Purpose |
| --- | --- |
| Caption translation language | Caption translation language preference; use `off` to disable |
| Block upload button | Hides the selected upload navigation item |
| Block immersive button | Hides the selected immersive/music navigation item |
| Block Shorts button | Enables selected Shorts filtering |
| Enable debug mode | Enables additional script logging where supported |

The caption option sets a preference; it cannot create captions that are not available for a video. Playback behavior depends on YouTube's current API and the configured request handlers. Background playback is not guaranteed.

## Spotify

The combined module includes Spotify rules and scripts for selected ad-related surfaces and response handling. The Spotify scripts are stored in the `Spotify/` directory:

- [spot-gabo.js](Spotify/spot-gabo.js)
- [spot-NoSearchAd.js](Spotify/spot-NoSearchAd.js)
- [spot-NoHomeAd.js](Spotify/spot-NoHomeAd.js)
- [spot-NoScrollAd.js](Spotify/spot-NoScrollAd.js)
- [spot-proto-eevee.js](Spotify/spot-proto-eevee.js)
- [spot-proto-ev3.js](Spotify/spot-proto-ev3.js)

The module also includes domain rules and URL rewrites for selected Spotify endpoints. Availability and behavior vary by Spotify app version, account, region, and server-side changes. Do not assume that a rule blocks all ads or unlocks Premium functionality.

## Repository structure

| Path | Description |
| --- | --- |
| [Panha.sgmodule](Panha.sgmodule) | Combined YouTube, YouTube Music, and Spotify Shadowrocket module |
| [youtube.response.js](youtube.response.js) | YouTube API response handler |
| [youtube.request.js](youtube.request.js) | YouTube request handler |
| [Spotify/](Spotify/) | Spotify supporting scripts |
| [assets/shadow-block-ads.svg](assets/shadow-block-ads.svg) | Repository icon |

## Troubleshooting

- **Scripts do not run:** Check that the module is enabled, the raw script URLs are reachable, and MITM is configured for the required hosts.
- **An app stops loading or playback fails:** Disable the relevant script rule first, then re-enable rules one at a time to identify the incompatible handler.
- **A feature has no effect:** App APIs change frequently. Check the script URL and module version, then test with the feature enabled individually.
- **Captions are not translated:** The video must have usable caption tracks, and the selected language must be supported by YouTube's caption system.

## Disclaimer

This project is provided as-is for personal experimentation. It is not affiliated with, endorsed by, or supported by YouTube, Google, Spotify, or Shadowrocket. Respect each service's terms and applicable laws. Disable the module if it causes app, playback, or connectivity problems.
