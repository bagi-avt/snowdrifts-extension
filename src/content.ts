import { createSnow, type Snow } from 'snowdrifts';

const REPLACED = 'snowdrifts-extension:replaced';
let snow: Snow | undefined;
let replaced = false;

function apply(on: boolean) {
  if (!on || replaced) snow?.stop();
  else if (snow) snow.start();
  else if (document.body) snow = createSnow();
}

document.dispatchEvent(new Event(REPLACED));
document.addEventListener(REPLACED, () => {
  replaced = true;
  apply(false);
}, { once: true });

chrome.storage.local.get<{ on: boolean }>({ on: true }).then(({ on }) => apply(on));
chrome.storage.onChanged.addListener(({ on }) => on && apply(on.newValue as boolean));
