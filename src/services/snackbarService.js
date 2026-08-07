export const showSnackbarService = snackbar => {
  return snackbar;
};

export const hideSnackbarService = () => {
  return {
    visible: false,
    message: '',
    type: 'success',
  };
};
