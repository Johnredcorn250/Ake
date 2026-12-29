// ─────────────────────────────────────────────────────────────
//  THIS IS THE ONLY FILE YOU NEED TO EDIT.
//  Text goes between the quotes. Keep the commas.
// ─────────────────────────────────────────────────────────────

const WORDS = {
  // Shown first, while the bouquet is still closed
  opening: "Pour quand tu t'ennuies et je suis pas avec toi",
  button: "Ouvre",
  // Shown in the middle once the flowers open
  middle: "Where I'd rather be",
  // Shown when she taps a closed bud
  bud: "Pas encore éclos. À nous de le vivre."
};

// Closed buds at the top: memories you have not made yet
const BUDS = 3;

// One line = one flower.
//   flower : small square picture shown before the video starts
//   loop   : short silent video that plays inside the flower (optional)
//   full   : what opens when she taps it, a video (.mp4) or a picture (.jpg)
//   note   : a few words from you under it (optional)
const MEMORIES = [
  { flower: "media/15.jpg", full: "media/15-full.jpg", note: "" },
  { flower: "media/10.jpg", loop: "media/10-loop.mp4", full: "media/10.mp4", note: "" },
  { flower: "media/04.jpg", loop: "media/04-loop.mp4", full: "media/04.mp4", note: "" },
  { flower: "media/06.jpg", loop: "media/06-loop.mp4", full: "media/06.mp4", note: "" },
  { flower: "media/12.jpg", loop: "media/12-loop.mp4", full: "media/12.mp4", note: "" },
  { flower: "media/03.jpg", loop: "media/03-loop.mp4", full: "media/03.mp4", note: "" },
  { flower: "media/08.jpg", loop: "media/08-loop.mp4", full: "media/08.mp4", note: "" },
  { flower: "media/11.jpg", loop: "media/11-loop.mp4", full: "media/11.mp4", note: "" },
  { flower: "media/02.jpg", loop: "media/02-loop.mp4", full: "media/02.mp4", note: "" },
  { flower: "media/14.jpg", loop: "media/14-loop.mp4", full: "media/14.mp4", note: "" },
  { flower: "media/07.jpg", loop: "media/07-loop.mp4", full: "media/07.mp4", note: "" },
  { flower: "media/01.jpg", loop: "media/01-loop.mp4", full: "media/01.mp4", note: "" },
  { flower: "media/05.jpg", loop: "media/05-loop.mp4", full: "media/05.mp4", note: "" },
  { flower: "media/13.jpg", loop: "media/13-loop.mp4", full: "media/13.mp4", note: "" },
  { flower: "media/09.jpg", loop: "media/09-loop.mp4", full: "media/09.mp4", note: "" },
];
