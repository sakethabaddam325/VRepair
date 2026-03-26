import React, { useRef } from 'react';
import { formatDateTimeMask, isValidDate } from '../utils/dateUtils.js';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import { Stack, OutlinedInput, IconButton } from '@mui/material';

const DateTimeInput = ({
  id,
  name,
  value,
  onChange,
  onBlur,
  readOnly = false,
  disabled = false,
  maxLength = 19,
  className, // eslint-disable-line no-unused-vars
  sx,
  tabIndex,
  placeholder = 'MM/DD/YYYY HH:MM',
  showCalendarIcon = false,
  required = false,
}) => {
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const raw = e.target.value;
    const masked = formatDateTimeMask(raw);
    onChange(masked, e);
  };

  const handleBlur = (e) => {
    const val = e.target.value;
    if (val && !isValidDate(val)) {
      if (onBlur) onBlur(val, false, e);
    } else {
      if (onBlur) onBlur(val, true, e);
    }
  };

  return (
    <Stack component="span" direction="row" alignItems="center" sx={{ display: 'flex', width: '100%' }}>
      <OutlinedInput
        ref={inputRef}
        type="text"
        id={id}
        name={name}
        value={value || ''}
        onChange={handleChange}
        onBlur={handleBlur}
        readOnly={readOnly}
        disabled={disabled}
        maxLength={maxLength}
        tabIndex={tabIndex}
        placeholder={placeholder}
        size="small"
        sx={{ flex: 1, minWidth: 0, ...(sx || {}) }}
        autoComplete="off"
      />
      {showCalendarIcon && !readOnly && !disabled && (
        <IconButton
          size="small"
          sx={{ ml: 0.375 }}
          title="Open Calendar"
          tabIndex={-1}
          aria-label="Open calendar picker"
        >
          <CalendarMonthOutlinedIcon fontSize="inherit" />
        </IconButton>
      )}
    </Stack>
  );
};

export default DateTimeInput;
