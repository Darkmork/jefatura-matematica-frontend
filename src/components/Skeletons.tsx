import { Skeleton, Box, Paper, Grid } from '@mui/material'

export function TableSkeleton({ rows = 5, columns = 5 }) {
    return (
        <Paper sx={{ p: 2, borderRadius: 3 }}>
            {/* Header */}
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                {Array.from({ length: columns }).map((_, i) => (
                    <Skeleton key={i} variant="text" width="20%" height={40} />
                ))}
            </Box>

            {/* Rows */}
            {Array.from({ length: rows }).map((_, rowIndex) => (
                <Box key={rowIndex} sx={{ display: 'flex', gap: 2, mb: 1 }}>
                    {Array.from({ length: columns }).map((_, colIndex) => (
                        <Skeleton key={colIndex} variant="text" width="20%" height={30} />
                    ))}
                </Box>
            ))}
        </Paper>
    )
}

export function CardSkeleton({ count = 3 }) {
    return (
        <Grid container spacing={2}>
            {Array.from({ length: count }).map((_, index) => (
                <Grid item xs={12} md={4} key={index}>
                    <Paper sx={{ p: 3, borderRadius: 3 }}>
                        <Skeleton variant="text" width="60%" height={30} sx={{ mb: 2 }} />
                        <Skeleton variant="rectangular" width="100%" height={100} sx={{ mb: 2, borderRadius: 2 }} />
                        <Skeleton variant="text" width="40%" height={20} />
                    </Paper>
                </Grid>
            ))}
        </Grid>
    )
}

export function StatsSkeleton() {
    return (
        <Grid container spacing={2}>
            {Array.from({ length: 4 }).map((_, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                    <Paper
                        sx={{
                            p: 2.5,
                            borderRadius: 3,
                            background: 'linear-gradient(135deg, rgba(74, 144, 226, 0.1) 0%, rgba(74, 144, 226, 0.05) 100%)',
                        }}
                    >
                        <Skeleton variant="text" width="40%" height={40} sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="60%" height={20} />
                    </Paper>
                </Grid>
            ))}
        </Grid>
    )
}

export function FormSkeleton() {
    return (
        <Box sx={{ p: 3 }}>
            <Skeleton variant="text" width="30%" height={40} sx={{ mb: 3 }} />
            <Grid container spacing={2}>
                {Array.from({ length: 4 }).map((_, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                        <Skeleton variant="rectangular" width="100%" height={56} sx={{ borderRadius: 1 }} />
                    </Grid>
                ))}
            </Grid>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
                <Skeleton variant="rectangular" width={100} height={36} sx={{ borderRadius: 1 }} />
                <Skeleton variant="rectangular" width={100} height={36} sx={{ borderRadius: 1 }} />
            </Box>
        </Box>
    )
}
