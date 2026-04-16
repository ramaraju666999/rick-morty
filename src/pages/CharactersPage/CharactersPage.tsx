import React, { useState, useCallback, ChangeEvent } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Pagination,
  Alert,
  Skeleton,
  SelectChangeEvent,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

import Character from '../../components/Character/Character'
import useCharacters from '../../hooks/useCharacters';
import type { StatusFilter } from '../../types/character.types';
import { STATUS_OPTIONS } from '../../constants/api';
import { APP_SUBTITLE, APP_TITLE } from '../../constants/app';
import styles from './CharactersPage.module.css';

/**
 * CharactersPage
 *
 * Owns three pieces of UI state:
 *   - page        → current pagination page (reset to 1 on filter change)
 *   - nameQuery   → raw search string (debounced inside useCharacters)
 *   - status      → 'alive' | 'dead' | ''
 *
 * Rendering strategy:
 *   - Shows <Skeleton> placeholders while loading so the layout doesn't jump.
 *   - Shows an <Alert> on network errors.
 *   - Shows an empty-state message when the API returns 0 results (404).
 */
const CharactersPage: React.FC = () => {
  const [page, setPage] = useState<number>(1);
  const [nameQuery, setNameQuery] = useState<string>('');
  const [status, setStatus] = useState<StatusFilter>('');

  const { characters, totalPages, loading, error } = useCharacters({
    page,
    name: nameQuery,
    status,
  });
  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleNameChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setNameQuery(e.target.value);
    setPage(1);
  }, []);

  const handleStatusChange = useCallback((e: SelectChangeEvent<StatusFilter>) => {
    setStatus(e.target.value as StatusFilter);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // ── Render helpers ────────────────────────────────────────────────────────

  const renderSkeletons = () =>
    Array.from({ length: 20 }).map((_, i) => (
      <Grid item xs={12} sm={6} md={4} lg={3} key={`skeleton-${i}`}>
        <Skeleton variant="rectangular" height={320} className={styles.skeleton} />
      </Grid>
    ));

  // ── JSX ───────────────────────────────────────────────────────────────────

  return (
    <Container maxWidth="xl" className={styles.container}>
      {/* ── Header ── */}
      <Box className={styles.header}>
        <Typography variant="h3" className={styles.title} gutterBottom>
          {APP_TITLE}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {APP_SUBTITLE}
        </Typography>
      </Box>

      {/* ── Filters ── */}
      <Box className={styles.filters}>
        {/* Name search */}
        <TextField
          label="Search by name"
          variant="outlined"
          size="small"
          value={nameQuery}
          onChange={handleNameChange}
          className={styles.searchField}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        {/* Status filter */}
        <FormControl size="small" className={styles.statusControl}>
          <InputLabel id="status-label" shrink className={styles.statusLabel}>
            Status <FilterListIcon className={styles.statusLabelIcon} />
          </InputLabel>
          <Select<StatusFilter>
            labelId="status-label"
            value={status}
            label="Status"
            onChange={handleStatusChange}
            displayEmpty
            renderValue={(value) => {
              const option = STATUS_OPTIONS.find((opt) => opt.value === value);
              return option?.label || 'All';
            }}
          >
            {STATUS_OPTIONS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* ── Error state ── */}
      {error && (
        <Box className={styles.errorBox}>
          <Alert severity="error">{error}</Alert>
        </Box>
      )}

      {/* ── Empty state (no results, no error) ── */}
      {!loading && !error && characters?.length === 0 && (
        <Box className={styles.emptyState}>
          <Typography variant="h5" color="text.secondary">
            No characters found for these filters.
          </Typography>
        </Box>
      )}

      {/* ── Character grid ── */}
      <Grid container spacing={3}>
        {loading
          ? renderSkeletons()
          : characters?.map((character) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={character?.id}>
                <Character character={character} />
              </Grid>
            ))}
      </Grid>

      {/* ── Pagination ── */}
      {!loading && totalPages > 1 && (
        <Box className={styles.pagination}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Container>
  );
};

export default CharactersPage;
