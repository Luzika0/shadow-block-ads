// Spotify request URL compatibility rewrite for Shadowrocket.
// This does not modify account entitlements or unlock paid features.
const url = $request.url;

if (url) {
  const rewritten = url
    .replace(/\.spotify\.com:443(?=\/|\?|$)/i, ".spotify.com")
    .replace(/([?&]platform=)iphone(?=(&|$)/i, "$1ipad");

  $done({ url: rewritten });
} else {
  $done({});
}
