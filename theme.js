/**
 * 在首帧渲染前应用已保存的主题（默认深色），避免页面闪烁。
 */
(() => {
  let theme = null;
  try {
    theme = localStorage.getItem('foleystream-theme');
  } catch (error) {}
  if (theme !== 'light' && theme !== 'dark') theme = 'dark';
  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.add('js');
})();
