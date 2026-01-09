import React from "react"
import { FormControl, InputLabel, Select, MenuItem, Box } from "@mui/material"
import type { SelectChangeEvent } from "@mui/material"
import type { EnrollmentStatus } from "../types/enrollment"

type StatusFilter = EnrollmentStatus | 'all'

interface EnrollmentFiltersProps {
  currentFilter: StatusFilter
  onFilterChange: (filter: StatusFilter) => void
}

export const EnrollmentFilters: React.FC<EnrollmentFiltersProps> = ({
  currentFilter,
  onFilterChange,
}) => {
  const handleChange = (event: SelectChangeEvent<StatusFilter>) => {
    onFilterChange(event.target.value as StatusFilter)
  }

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="status-filter-label">Filter by Status</InputLabel>
        <Select<StatusFilter>
          labelId="status-filter-label"
          id="status-filter"
          value={currentFilter}
          label="Filter by Status"
          onChange={handleChange}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="confirmed">Confirmed</MenuItem>
          <MenuItem value="cancelled">Cancelled</MenuItem>
        </Select>
      </FormControl>
    </Box>
  )
}
