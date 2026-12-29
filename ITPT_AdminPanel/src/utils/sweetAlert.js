import Swal from 'sweetalert2';

export const confirmAction = async ({
  title = 'Are you sure?',
  text = 'This action cannot be undone.',
  confirmText = 'Yes ',
  confirmColor = '#dc2626',
  icon = 'warning',
} = {}) => {
  const result = await Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonColor: confirmColor,
    cancelButtonColor: '#64748b',
    confirmButtonText: confirmText,
  });
  return result.isConfirmed;
};

export const confirmAsyncAction = async ({
  title = 'Are you sure?',
  text = 'This action cannot be undone.',
  confirmText = 'Yes',
  confirmColor = '#dc2626',
  icon = 'warning',
  onConfirm,
} = {}) => {
  const result = await Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonColor: confirmColor,
    cancelButtonColor: '#64748b',
    confirmButtonText: confirmText,
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    allowEscapeKey: () => !Swal.isLoading(),
    preConfirm: async () => {
      try {
        return await onConfirm?.();
      } catch (err) {
        Swal.showValidationMessage(
          err?.response?.data?.message || err?.message || 'Action failed. Please try again.'
        );
        return false;
      }
    },
  });
  return { confirmed: result.isConfirmed, data: result.value };
};

export const showSuccess = (title, text = '') =>
  Swal.fire({
    title,
    text,
    icon: 'success',
    confirmButtonColor: '#0f3d8c',
    timer: 1800,
    showConfirmButton: false,
  });

export const showError = (title, text = '') =>
  Swal.fire({
    title,
    text,
    icon: 'error',
    confirmButtonColor: '#dc2626',
  });

export const showInfo = (title, text = '') =>
  Swal.fire({
    title,
    text,
    icon: 'info',
    confirmButtonColor: '#0f3d8c',
  });
