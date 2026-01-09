import React from "react"
import { FormControl, InputLabel, Select, MenuItem, Box, TextField, Stack } from "@mui/material"
import type { SelectChangeEvent } from "@mui/material"
import type { StatusFilter } from "../hooks/useEnrollments"

interface EnrollmentFiltersProps {
  statusFilter: StatusFilter
  onStatusFilterChange: (filter: StatusFilter) => void
  searchQuery: string
  onSearchQueryChange: (query: string) => void
}

export const EnrollmentFilters: React.FC<EnrollmentFiltersProps> = ({
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchQueryChange,
}) => {
  const handleStatusChange = (event: SelectChangeEvent<StatusFilter>) => {
    onStatusFilterChange(event.target.value as StatusFilter)
  }

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchQueryChange(event.target.value)
  }

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <TextField
        size="small"
        placeholder="Buscar por nombre o email"
        value={searchQuery}
        onChange={handleSearchChange}
        sx={{ minWidth: 220 }}
      />
      <Box sx={{ minWidth: 150 }}>
        <FormControl fullWidth size="small">
          <InputLabel id="status-filter-label">Estado</InputLabel>
          <Select<StatusFilter>
            labelId="status-filter-label"
            id="status-filter"
            value={statusFilter}
            label="Estado"
            onChange={handleStatusChange}
          >
            <MenuItem value="all">Todos</MenuItem>
            <MenuItem value="pending">Pendiente</MenuItem>
            <MenuItem value="confirmed">Confirmado</MenuItem>
            <MenuItem value="cancelled">Cancelado</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Stack>
  )
}
