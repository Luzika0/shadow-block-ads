
// YouTube Audio Only
// Keep separate audio formats; remove muxed and video-only formats.

(function () {
  const body = $response && $response.body;

  if (!body) {
    $done({});
    return;
  }

  try {
    const data = JSON.parse(body);
    const streaming = data && data.streamingData;

    if (!streaming || !Array.isArray(streaming.adaptiveFormats)) {
      $done({});
      return;
    }

    const audioFormats = streaming.adaptiveFormats.filter(function (format) {
      return typeof format.mimeType === "string" &&
        format.mimeType.startsWith("audio/");
    });

    // If YouTube did not provide separate audio formats,
    // leave the original response unchanged.
    if (audioFormats.length === 0) {
      $done({});
      return;
    }

    streaming.adaptiveFormats = audioFormats;
    streaming.formats = [];

    // Prevent fallback to a manifest containing video streams.
    delete streaming.dashManifestUrl;
    delete streaming.hlsManifestUrl;

    $done({
      body: JSON.stringify(data)
    });
  } catch (error) {
    $done({});
  }
})();
