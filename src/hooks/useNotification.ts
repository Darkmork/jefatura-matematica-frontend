import { useSnackbar, VariantType } from 'notistack'

export const useNotification = () => {
    const { enqueueSnackbar } = useSnackbar()

    const showNotification = (message: string, variant: VariantType = 'default') => {
        enqueueSnackbar(message, {
            variant,
            autoHideDuration: 3000,
            anchorOrigin: {
                vertical: 'top',
                horizontal: 'right',
            },
        })
    }

    const showSuccess = (message: string) => {
        showNotification(message, 'success')
    }

    const showError = (message: string) => {
        showNotification(message, 'error')
    }

    const showWarning = (message: string) => {
        showNotification(message, 'warning')
    }

    const showInfo = (message: string) => {
        showNotification(message, 'info')
    }

    return {
        showNotification,
        showSuccess,
        showError,
        showWarning,
        showInfo,
    }
}
