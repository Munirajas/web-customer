import { type ToastOptions, toast } from 'react-toastify';

const defaults: ToastOptions = {
  position: 'top-right',
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

export const notify = {
  success(message: string, options?: ToastOptions) {
    toast.success(message, { ...defaults, ...options });
  },
  error(message: string, options?: ToastOptions) {
    toast.error(message, { ...defaults, ...options });
  },
  info(message: string, options?: ToastOptions) {
    toast.info(message, { ...defaults, ...options });
  },
};
