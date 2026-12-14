// Cloudflare Worker: return a real 410 for legacy casino/betting spam.
// Route this Worker on performalytic.com/* with "run_worker_first" enabled,
// or on the specific paths listed below.
const GONE = new Set([
  "/discover-the-best-online-casinos-in-the-uk/",
  "/golden-genie-casino-a-closer-look-beyond-the-glitter/",
  "/gates-of-olympus-slot-review-quick-wins-and-mythic/",
  "/nightwin-review-uk-casino-bonuses-payments-mobile-support/",
  "/richard-casino-review-a-closer-look-beyond-the-hype/",
  "/royal-reels-australia-a-closer-look-at-the-online-casino-scene/",
  "/woospin-casino-a-closer-look-beyond-the-glitter/",
  "/exploring-the-landscape-of-online-betting-a-closer-look-at-betzino-uk/",
  "/slot-bunny-online-casino-review-quick-wins-instant/",
  "/unpacking-the-madness-a-closer-look-at-uk-madcasino-com/",
  "/exploring-the-rise-of-golden-crown-casino-a-comprehensive-review/",
  "/exploring-the-dynamic-world-of-online-casinos-a-closer-look-at-rollxo/",
  "/pirots-5-recension-ar-detta-elk-studios-basta-pirataventyr-hittills/",
  "/unlocking-the-potential-of-online-casinos-in-the-uk-a-strategic-guide-for-players/",
  "/exploring-the-intricacies-of-online-casino-platforms-a-closer-look/",
  "/tag/mostbet-online/"
]);

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    if (GONE.has(path)) {
      return new Response('Gone', {
        status: 410,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex' }
      });
    }
    return fetch(request);
  }
};
