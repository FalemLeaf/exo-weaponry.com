const scriptBase = document.currentScript.src;
const assets = (path) => new URL(path, scriptBase).href;
const themes = {
  dark: {
    colors: {

    },
    video: assets('../Assets/Vids/HomeBG.mkv')

  },
  light: {
    colors: {

    },
    video: assets('../Assets/Vids/HomeBG_Light.mkv')
  }
};

const root = document.documentElement;

function setVideo(name) {
  const v = document.getElementById('bgVideo');
  if (!v) return;
  const src = themes[name].video;
  if (v.getAttribute('src') === src) return;
  v.src = src;
  v.load();
  v.play().catch(() => {});  
}

function applyTheme(name) {
  for (const [prop, value] of Object.entries(themes[name].colors)) {
    root.style.setProperty(prop, value);
  }
  root.style.colorScheme = name;
  root.dataset.theme = name;
  try { localStorage.setItem('theme', name); } catch (e) {}
  setVideo(name);  
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
applyTheme(saved in themes ? saved : system);

document.addEventListener('DOMContentLoaded', () => {
  setVideo(root.dataset.theme); 
  const btn = document.getElementById('themeToggle');
  if (btn) btn.addEventListener('click', () =>
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
});