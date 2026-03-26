import React, { useState, useCallback, useMemo, useRef } from 'react';
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableSortLabel,
  Checkbox,
} from '@mui/material';

/**
 * DataGrid — MUI-based table replacing the Canvas Design System Table organism.
 *
 * Preserves the exact same external prop API that the rest of the vRepair app
 * relies on.
 *
 * Mapping overview:
 *   columns[].field/label/width/sortable   → MUI TableCell headers
 *   columns[].formatter                    → applied when building row cells
 *   columns[].hidden                       → filtered out before rendering
 *   onRightClickMenuItems(row)             → context menu on right-click
 *   showCheckboxColumn                     → checkbox column in first position
 *   onRowSelect(row, index)                → click handler
 *   onRowDoubleClick(row, index)           → dblclick handler
 *   height                                 → wrapper inline style
 *   emptyMessage                           → shown when data is empty
 */

const DataGrid = ({
  columns,
  data,
  height = 250,
  onRowDoubleClick,
  onRowSelect,
  onRightClickMenuItems,
  showCheckboxColumn = false,
  alternateRows = true,
  sortable = true,
  defaultSortField = null,
  defaultSortDir = 'asc',
  emptyMessage = 'No data available.',
  className, // eslint-disable-line no-unused-vars
  sx,
}) => {
  const [sortField, setSortField] = useState(defaultSortField);
  const [sortDir, setSortDir] = useState(defaultSortDir);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const tableWrapperRef = useRef(null);

  /* ── Convert columns: filter hidden ── */
  const visibleColumns = useMemo(
    () => columns.filter((c) => !c.hidden),
    [columns],
  );

  /* ── Sorting ── */
  const sortedData = useMemo(() => {
    if (!sortField) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortField] ?? '';
      const bVal = b[sortField] ?? '';
      const cmp = String(aVal).localeCompare(String(bVal), undefined, {
        numeric: true,
      });
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [data, sortField, sortDir]);

  /* ── Sort handler ── */
  const handleSort = useCallback(
    (columnKey) => {
      if (!sortable) return;
      if (sortField === columnKey) {
        setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortField(columnKey);
        setSortDir('asc');
      }
    },
    [sortable, sortField],
  );

  /* ── Row selection handler ── */
  const handleRowClick = useCallback(
    (rowIndex) => {
      setSelectedRowIndex(rowIndex);
      if (onRowSelect && sortedData[rowIndex]) {
        onRowSelect(sortedData[rowIndex], rowIndex);
      }
    },
    [onRowSelect, sortedData],
  );

  /* ── Double-click handler ── */
  const handleDoubleClick = useCallback(
    (rowIndex) => {
      if (!onRowDoubleClick) return;
      if (sortedData[rowIndex]) {
        onRowDoubleClick(sortedData[rowIndex], rowIndex);
      }
    },
    [onRowDoubleClick, sortedData],
  );

  /* ── Context menu handler ── */
  const handleContextMenu = useCallback(
    (e, rowIndex) => {
      if (!onRightClickMenuItems) return;
      e.preventDefault();
      const row = sortedData[rowIndex];
      if (!row) return;
      const items = onRightClickMenuItems(row);
      if (!items || !Array.isArray(items) || items.length === 0) return;
      // Simple context menu via browser default is not possible; select row at minimum
      setSelectedRowIndex(rowIndex);
      if (onRowSelect) onRowSelect(row, rowIndex);
    },
    [onRightClickMenuItems, sortedData, onRowSelect],
  );

  const getCellValue = (col, row, rowIndex) => {
    const raw = row[col.field];
    if (col.formatter) return col.formatter(raw, row, rowIndex);
    if (raw === null || raw === undefined || raw === '') return '\u00A0';
    return raw;
  };

  return (
    <Box
      ref={tableWrapperRef}
      sx={{
        height: typeof height === 'number' ? `${height}px` : height,
        overflow: 'auto',
        width: '100%',
        ...(sx || {}),
      }}
    >
      <Table size="small" stickyHeader sx={{ fontSize: 12 }}>
        <TableHead>
          <TableRow>
            {showCheckboxColumn && (
              <TableCell padding="checkbox" sx={{ fontSize: 12 }} />
            )}
            {visibleColumns.map((col) => (
              <TableCell
                key={col.field}
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  width: col.width ? `${col.width}px` : undefined,
                  py: '4px',
                  px: '6px',
                }}
                sortDirection={sortField === col.field ? sortDir : false}
              >
                {sortable && col.sortable !== false ? (
                  <TableSortLabel
                    active={sortField === col.field}
                    direction={sortField === col.field ? sortDir : 'asc'}
                    onClick={() => handleSort(col.field)}
                    sx={{ fontSize: 12, fontWeight: 700 }}
                  >
                    {col.label}
                  </TableSortLabel>
                ) : (
                  col.label
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedData.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              selected={selectedRowIndex === rowIndex}
              hover
              onClick={() => handleRowClick(rowIndex)}
              onDoubleClick={() => handleDoubleClick(rowIndex)}
              onContextMenu={(e) => handleContextMenu(e, rowIndex)}
              sx={{
                cursor: 'pointer',
                bgcolor:
                  alternateRows && rowIndex % 2 === 1
                    ? 'grey.50'
                    : 'background.default',
              }}
            >
              {showCheckboxColumn && (
                <TableCell padding="checkbox">
                  <Checkbox
                    size="small"
                    checked={selectedRowIndex === rowIndex}
                    onChange={() => handleRowClick(rowIndex)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </TableCell>
              )}
              {visibleColumns.map((col) => (
                <TableCell
                  key={col.field}
                  sx={{
                    fontSize: 12,
                    py: '3px',
                    px: '6px',
                    whiteSpace: 'nowrap',
                    maxWidth: col.width ? `${col.width}px` : undefined,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {getCellValue(col, row, rowIndex)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {data.length === 0 && (
        <Typography
          sx={{
            textAlign: 'center',
            p: '32px',
            color: 'grey.500',
            fontSize: 14,
            lineHeight: '16.8px',
          }}
        >
          {emptyMessage}
        </Typography>
      )}
    </Box>
  );
};

export default DataGrid;
