import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { SnackbarProvider, useSnackbar } from 'notistack';

const Children = ({ children }) => {
  const notification = useSelector((store) => store.global.notification);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    if (notification.message) {
      enqueueSnackbar(notification.message, {
        variant: notification.variant
      });
    }
  }, [notification, enqueueSnackbar]);

  return children;
};

const NotificationProvider = ({ children }) => {
  return (
    <SnackbarProvider
      maxSnack={30}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      autoHideDuration={3000}
    >
      <Children>{children}</Children>
    </SnackbarProvider>
  );
};

export default NotificationProvider;
