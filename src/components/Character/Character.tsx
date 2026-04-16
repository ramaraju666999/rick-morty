import React, { memo } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Box,
  Tooltip,
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';

import type { CharacterProps } from './Character.types';
import { STATUS_COLOR_MAP } from '../../constants/app';
import styles from './Character.module.css';

/**
 * Character — presentational card component.
 *
 * Wrapped in React.memo so the list only re-renders cards
 * whose underlying data actually changed (page navigation, etc.).
 *
 * Optional chaining is used throughout to guard against any
 * missing fields the API might return for edge-case characters.
 */
const Character: React.FC<CharacterProps> = memo(({ character }) => {
  const statusColor = STATUS_COLOR_MAP?.[character?.status] ?? 'default';

  return (
    <Card className={styles.card} elevation={2}>
      <CardMedia
        component="img"
        image={character?.image}
        alt={character?.name ?? 'Character image'}
        className={styles.media}
        loading="lazy"
      />

      <CardContent className={styles.content}>
        {/* Name */}
        <Tooltip title={character?.name ?? ''} placement="top" arrow>
          <Typography variant="h6" className={styles.name} noWrap>
            {character?.name ?? '—'}
          </Typography>
        </Tooltip>

        {/* Status chip */}
        <Box>
          <Chip
            label={character?.status ?? 'unknown'}
            color={statusColor}
            size="small"
            className={styles.chip}
          />
        </Box>

        {/* Species */}
        <Box className={styles.infoRow}>
          <CategoryOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {character?.species ?? '—'}
          </Typography>
        </Box>

        {/* Last known location */}
        <Box className={styles.infoRow}>
          <LocationOnOutlinedIcon fontSize="small" color="action" />
          <Tooltip title={character?.location?.name ?? ''} placement="bottom" arrow>
            <Typography variant="body2" color="text.secondary" noWrap>
              {character?.location?.name ?? '—'}
            </Typography>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
});

Character.displayName = 'Character';

export default Character;
