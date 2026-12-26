let timer = null;

/** 在提示条上显示一条消息，tone: info / success / warn */
export function showHint(element, message, tone = 'info') {
  if (!element) return;
  element.textContent = message;
  element.dataset.tone = tone;
  element.classList.add('is-visible');

  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    element.classList.remove('is-visible');
  }, 3600);
}
