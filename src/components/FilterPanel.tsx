import { useState } from 'react'
import {
    Box,
    TextField,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Button,
    Paper,
    Grid,
    Chip,
} from '@mui/material'
import {
    FilterList as FilterIcon,
    Clear as ClearIcon,
} from '@mui/icons-material'

export interface FilterConfig {
    dateFrom?: string
    dateTo?: string
    teacher?: string
    course?: string
    type?: string
    status?: string
}

interface FilterPanelProps {
    filters: FilterConfig
    onFilterChange: (filters: FilterConfig) => void
    availableTypes?: Array<{ value: string; label: string }>
    availableStatuses?: Array<{ value: string; label: string }>
    showTeacher?: boolean
    showCourse?: boolean
    showType?: boolean
    showStatus?: boolean
    showDateRange?: boolean
}

export default function FilterPanel({
    filters,
    onFilterChange,
    availableTypes = [],
    availableStatuses = [],
    showTeacher = true,
    showCourse = true,
    showType = true,
    showStatus = true,
    showDateRange = true,
}: FilterPanelProps) {
    const [expanded, setExpanded] = useState(false)

    const handleClearFilters = () => {
        onFilterChange({
            dateFrom: '',
            dateTo: '',
            teacher: '',
            course: '',
            type: '',
            status: '',
        })
    }

    const hasActiveFilters = Object.values(filters).some((value) => value !== '' && value !== undefined)

    const activeFilterCount = Object.values(filters).filter((value) => value !== '' && value !== undefined).length

    return (
        <Paper
            elevation={0}
            sx={{
                p: 2,
                mb: 3,
                border: '1px solid rgba(74, 144, 226, 0.12)',
                borderRadius: 3,
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: expanded ? 2 : 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Button
                        startIcon={<FilterIcon />}
                        onClick={() => setExpanded(!expanded)}
                        variant={hasActiveFilters ? 'contained' : 'outlined'}
                        size="small"
                        sx={{
                            ...(hasActiveFilters && {
                                background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                            }),
                        }}
                    >
                        Filtros
                        {activeFilterCount > 0 && (
                            <Chip
                                label={activeFilterCount}
                                size="small"
                                sx={{
                                    ml: 1,
                                    height: 20,
                                    minWidth: 20,
                                    backgroundColor: hasActiveFilters ? 'rgba(255, 255, 255, 0.3)' : '#4A90E2',
                                    color: '#fff',
                                    fontWeight: 700,
                                    fontSize: '0.7rem',
                                }}
                            />
                        )}
                    </Button>
                </Box>
                {hasActiveFilters && (
                    <Button
                        startIcon={<ClearIcon />}
                        onClick={handleClearFilters}
                        size="small"
                        color="error"
                    >
                        Limpiar Filtros
                    </Button>
                )}
            </Box>

            {expanded && (
                <Grid container spacing={2} sx={{ mt: 1 }}>
                    {showDateRange && (
                        <>
                            <Grid item xs={12} sm={6} md={3}>
                                <TextField
                                    fullWidth
                                    type="date"
                                    label="Desde"
                                    value={filters.dateFrom || ''}
                                    onChange={(e) => onFilterChange({ ...filters, dateFrom: e.target.value })}
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                    size="small"
                                />
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <TextField
                                    fullWidth
                                    type="date"
                                    label="Hasta"
                                    value={filters.dateTo || ''}
                                    onChange={(e) => onFilterChange({ ...filters, dateTo: e.target.value })}
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                    size="small"
                                />
                            </Grid>
                        </>
                    )}

                    {showTeacher && (
                        <Grid item xs={12} sm={6} md={3}>
                            <TextField
                                fullWidth
                                label="Profesor"
                                value={filters.teacher || ''}
                                onChange={(e) => onFilterChange({ ...filters, teacher: e.target.value })}
                                size="small"
                            />
                        </Grid>
                    )}

                    {showCourse && (
                        <Grid item xs={12} sm={6} md={3}>
                            <TextField
                                fullWidth
                                label="Curso"
                                value={filters.course || ''}
                                onChange={(e) => onFilterChange({ ...filters, course: e.target.value })}
                                size="small"
                            />
                        </Grid>
                    )}

                    {showType && availableTypes.length > 0 && (
                        <Grid item xs={12} sm={6} md={3}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Tipo</InputLabel>
                                <Select
                                    value={filters.type || ''}
                                    label="Tipo"
                                    onChange={(e) => onFilterChange({ ...filters, type: e.target.value })}
                                >
                                    <MenuItem value="">Todos</MenuItem>
                                    {availableTypes.map((type) => (
                                        <MenuItem key={type.value} value={type.value}>
                                            {type.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                    )}

                    {showStatus && availableStatuses.length > 0 && (
                        <Grid item xs={12} sm={6} md={3}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Estado</InputLabel>
                                <Select
                                    value={filters.status || ''}
                                    label="Estado"
                                    onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
                                >
                                    <MenuItem value="">Todos</MenuItem>
                                    {availableStatuses.map((status) => (
                                        <MenuItem key={status.value} value={status.value}>
                                            {status.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                    )}
                </Grid>
            )}
        </Paper>
    )
}
