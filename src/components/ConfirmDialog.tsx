import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
} from '@mui/material'
import { Warning as WarningIcon } from '@mui/icons-material'

interface ConfirmDialogProps {
    open: boolean
    title: string
    message: string
    onConfirm: () => void
    onCancel: () => void
    confirmText?: string
    cancelText?: string
    confirmColor?: 'primary' | 'error' | 'warning'
}

export default function ConfirmDialog({
    open,
    title,
    message,
    onConfirm,
    onCancel,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    confirmColor = 'error',
}: ConfirmDialogProps) {
    return (
        <Dialog
            open={open}
            onClose={onCancel}
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    minWidth: 400,
                },
            }}
        >
            <DialogTitle
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    pb: 2,
                }}
            >
                <WarningIcon
                    sx={{
                        fontSize: 32,
                        color: confirmColor === 'error' ? '#E74C3C' : '#F7B731',
                    }}
                />
                {title}
            </DialogTitle>
            <DialogContent>
                <DialogContentText sx={{ color: '#7F8C8D' }}>
                    {message}
                </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
                <Button
                    onClick={onCancel}
                    variant="outlined"
                    sx={{
                        borderWidth: 2,
                        '&:hover': {
                            borderWidth: 2,
                        },
                    }}
                >
                    {cancelText}
                </Button>
                <Button
                    onClick={onConfirm}
                    variant="contained"
                    color={confirmColor}
                    autoFocus
                    sx={{
                        background:
                            confirmColor === 'error'
                                ? 'linear-gradient(135deg, #E74C3C 0%, #EC7063 100%)'
                                : 'linear-gradient(135deg, #F7B731 0%, #F9CA5B 100%)',
                        '&:hover': {
                            background:
                                confirmColor === 'error'
                                    ? 'linear-gradient(135deg, #EC7063 0%, #E74C3C 100%)'
                                    : 'linear-gradient(135deg, #F9CA5B 0%, #F7B731 100%)',
                        },
                    }}
                >
                    {confirmText}
                </Button>
            </DialogActions>
        </Dialog>
    )
}
