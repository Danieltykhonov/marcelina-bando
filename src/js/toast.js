import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const base = {
  position: 'topRight',
  timeout: 4500,
  transitionIn: 'fadeInLeft',
  transitionOut: 'fadeOutRight',
  progressBar: true,
  close: true,
  class: 'mb-toast',
  titleSize: '15',
  messageSize: '14',
  maxWidth: 380,
};

export const toast = {
  success: (title, message) => iziToast.show({ ...base, title, message, class: 'mb-toast mb-toast--success' }),
  error: (title, message) => iziToast.show({ ...base, title, message, class: 'mb-toast mb-toast--error' }),
  info: (title, message) => iziToast.show({ ...base, title, message, class: 'mb-toast mb-toast--info' }),
};
