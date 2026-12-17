/* 3L Kids — Boys Edition settings.
 * Everything that differs between editions lives here (and in assets/ and media-config.js).
 * The app code in app/ is shared and generated from ../core — do not edit it here. */
window.K3L_EDITION = {
  id: 'boys',
  version: '1.0.0',
  productName: '3L – 30-Day Kids Movement Challenge – Boys Edition',
  // Each edition saves its progress separately in the browser.
  storageKey: '3l-kids-boys-v1',
  // Avatars offered in this edition (keys from the shared avatar library, first = default).
  avatars: ['fox', 'lion', 'dino', 'robot', 'astronaut', 'tiger', 'panda', 'owl'],
  // Optional color overrides, e.g. { teal: '#08665D', sun: '#FFD34E' } (CSS variable names without "--").
  theme: {},
  media: {
    base: 'assets',                    // assets/images/… and assets/videos/…
    imageExtensions: ['webp', 'png'],  // tried in this order when no video is found
    pairs: true,                       // 2:1 images (step 1 | step 2) play as a two-step flipbook
    videos: false,                     // Boys Edition ships photos only. Set to true to look for MP4 files in assets/videos/
    autoDetect: true                   // false = only use the files listed in media-config.js
  },
  // Optional custom sounds, e.g. { success: 'assets/sounds/success.mp3' }. Built-in sounds are used otherwise.
  sounds: {}
};
