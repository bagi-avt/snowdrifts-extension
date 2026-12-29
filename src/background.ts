const isOn = async () => (await chrome.storage.local.get<{ on: boolean }>({ on: true })).on;

async function paint() {
  const on = await isOn();
  const name = on ? 'on' : 'off';
  await chrome.action.setIcon({ path: { 16: `icons/${name}-16.png`, 32: `icons/${name}-32.png` } });
  await chrome.action.setTitle({ title: on ? 'Snow is on. Click to turn it off' : 'Snow is off. Click to turn it on' });
}

async function injectOpenTabs() {
  const tabs = await chrome.tabs.query({ url: '*://*/*' });
  await Promise.allSettled(
    tabs.map((tab) => chrome.scripting.executeScript({ target: { tabId: tab.id! }, files: ['content.js'] })),
  );
}

chrome.action.onClicked.addListener(async () => chrome.storage.local.set({ on: !(await isOn()) }));
chrome.storage.onChanged.addListener(paint);
chrome.runtime.onStartup.addListener(paint);
chrome.runtime.onInstalled.addListener(() => Promise.all([paint(), injectOpenTabs()]));
