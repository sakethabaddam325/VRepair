import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShellContextOptional } from './DashboardShell.jsx';
import {
  Box, Stack, Typography, Paper, TextField, List, ListItem,
  Button, Chip, Divider, ButtonBase,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import MenuIcon from '@mui/icons-material/Menu';
import StarIcon from '@mui/icons-material/Star';
import SearchIcon from '@mui/icons-material/Search';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import CheckIcon from '@mui/icons-material/Check';
import FilterListIcon from '@mui/icons-material/FilterList';

/* ─── Mock Data ─── */
const TODAYS_LOAD = { p1Critical: 14,
  p2High: 38,
  p3Normal: 127,
  unassigned: 56,
  total: 2556,
  lastRefreshed: '03/19/2026 03:24 PM',
};

const WORKLISTS = [
  { id: 'WL001', name: 'SASI_KT', description: 'KT · Center IT Staff · Last opened today', count: 2556, pinned: true },
  { id: 'WL002', name: 'WORKLIST-DEMO', description: 'Work List Demo · Owned by Tammi, Vishnu', count: 84, pinned: false },
  { id: 'WL003', name: 'NMC TESTING1', description: 'Testing · Center IT Staff', count: 12, pinned: false },
  { id: 'WL004', name: 'VISHNU_CENTER_WRKLIST', description: 'Test Center Type · Center IT Staff', count: 7, pinned: false },
  { id: 'WL005', name: 'MYLIST2', description: 'List for Mon-SVC · Center IT Staff', count: 31, pinned: false },
];

const ASSIGNED_TICKETS = [
  { id: 'NYI1127246', circuit: 'WHNJKO4QA', group: 'CSM', priority: 'P1', status: 'NM', statusLabel: 'OPEN', time: '2h ago', color: '#D52B1E' },
  { id: 'DCI1100098', circuit: 'GTRM', group: 'ENC Group', priority: 'P2', status: 'PP', statusLabel: 'PENDING', time: '6h ago', color: '#ED7000' },
  { id: 'NYI1121246', circuit: 'VIDEOASSET', group: 'VAT', priority: 'P3', status: 'AP', statusLabel: 'OPEN', time: 'Yesterday', color: '#FFBC3D' },
  { id: 'MAAA04LK91', circuit: 'VIDEOASSET', group: 'VAT', priority: 'P3', status: 'AP', statusLabel: 'OPEN', time: 'Yesterday', color: '#FFBC3D' },
];

const RECENT_ACTIVITY = [
  { ticket: 'NYI1127246', circuit: 'WHNJKO4QA', type: 'CSM', lastAction: 'Added Remark', status: 'Open', statusVariant: 'opn', time: '10 min ago' },
  { ticket: 'DCI1100098', circuit: 'GTRM Group', type: 'ENC', lastAction: 'Group Fixed', status: 'Pending', statusVariant: 'warning', time: '1h ago' },
  { ticket: 'NYI1121432', circuit: 'VIDEOASSET', type: 'VAT', lastAction: 'Assigned User', status: 'Open', statusVariant: 'opn', time: '3h ago' },
  { ticket: 'NYI1121318', circuit: 'VIDEOASSET', type: 'VAT', lastAction: 'Remarks Updated', status: 'Closed', statusVariant: 'success', time: 'Yesterday' },
  { ticket: 'MAAA04LK91', circuit: 'VIDEOASSET', type: 'VAT', lastAction: 'Opened Ticket', status: 'Closed', statusVariant: 'success', time: 'Yesterday' },
];

const QUICK_LINKS = [
  { label: 'GTRM Search', icon: 'search' },
  { label: 'Flash Search', icon: 'search' },
  { label: 'ETMS Ticket', icon: 'search' },
  { label: 'Group TR Search', icon: 'search' },
  { label: 'Validation List', icon: 'check' },
  { label: 'My Flagged List', icon: 'filter' },
];

const textActionSx = {
  fontSize: 14,
  color: 'info.main',
  p: 0,
  '&:hover': { textDecoration: 'underline' },
};

const textLinkSx = {
  fontSize: 12,
  color: 'info.main',
  p: 0,
  '&:hover': { textDecoration: 'underline' },
};

const ticketLinkSx = {
  fontSize: 14,
  color: 'info.main',
  fontWeight: 700,
  p: 0,
  textAlign: 'left',
  '&:hover': { textDecoration: 'underline' },
};

export default function DashboardPage() {
  const [searchValue, setSearchValue] = useState('');
  const shell = useShellContextOptional();
  const navigate = useNavigate();

  const openTicketTab = useCallback(
    (ticketId) => {
      if (shell?.openTicketTab) shell.openTicketTab(ticketId);
      else navigate('/ticket/' + encodeURIComponent(ticketId));
    },
    [shell, navigate],
  );

  const openWorklistDetail = useCallback(
    (worklistId, worklistName, recordCount) => {
      if (shell?.openWorklistDetail) shell.openWorklistDetail(worklistId, worklistName, recordCount);
    },
    [shell],
  );

  const switchToPrimaryTab = useCallback(
    (tabId) => {
      shell?.switchToPrimaryTab?.(tabId);
    },
    [shell],
  );

  const handleSearch = () => {
    const value = searchValue.trim();
    if (!value) return;
    openTicketTab(value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const handleOpenWorklist = (worklist) => {
    openWorklistDetail(worklist.id || worklist.name, worklist.name, worklist.recordCount || worklist.count || 0);
  };

  const handleTicketClick = (ticketId) => {
    openTicketTab(ticketId);
  };

  return (
    <Stack
      direction="column"
      sx={{ gap: '20px',
        p: '0 24px 20px',
        maxWidth: 1400,
        mx: 'auto',
        width: '100%',
      }}
    >
      {/* ─── Today's Load Strip ─── */}
      <Stack
        component="section"
        direction="row"
        alignItems="center"
        sx={{ gap: '16px',
          bgcolor: 'background.default',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '6px',
          py: '12px',
          px: '20px',
          flexWrap: 'wrap',
        }}
      >
        <Typography
          component="span"
          sx={{ fontSize: 12, fontWeight: 700, color: 'grey.500', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}
        >
          TODAY'S LOAD
        </Typography>
        <Stack direction="row" sx={{ gap: '8px' }}>
          {/* P1 Critical */}
          <Stack direction="column" alignItems="center" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '3px', py: '4px', px: '12px', minWidth: 72 }}>
            <Typography sx={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2, color: '#D52B1E' }}>{TODAYS_LOAD.p1Critical}</Typography>
            <Typography sx={{ fontSize: 11, color: '#D52B1E', whiteSpace: 'nowrap' }}>P1 Critical</Typography>
          </Stack>
          {/* P2 High */}
          <Stack direction="column" alignItems="center" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '3px', py: '4px', px: '12px', minWidth: 72 }}>
            <Typography sx={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2, color: '#ED7000' }}>{TODAYS_LOAD.p2High}</Typography>
            <Typography sx={{ fontSize: 11, color: '#ED7000', whiteSpace: 'nowrap' }}>P2 High</Typography>
          </Stack>
          {/* P3 Normal */}
          <Stack direction="column" alignItems="center" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '3px', py: '4px', px: '12px', minWidth: 72 }}>
            <Typography sx={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2, color: '#0077B4' }}>{TODAYS_LOAD.p3Normal}</Typography>
            <Typography sx={{ fontSize: 11, color: '#0077B4', whiteSpace: 'nowrap' }}>P3 Normal</Typography>
          </Stack>
          <Stack direction="column" alignItems="center" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '3px', py: '4px', px: '12px', minWidth: 72 }}>
            <Typography sx={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>{TODAYS_LOAD.unassigned}</Typography>
            <Typography sx={{ fontSize: 11, color: 'grey.500', whiteSpace: 'nowrap' }}>Unassigned</Typography>
          </Stack>
        </Stack>
        <Typography component="span" sx={{ fontSize: 14, color: 'grey.800', flex: 1 }}>
          <strong>{TODAYS_LOAD.total.toLocaleString()}</strong> total tickets across your worklists
        </Typography>
        <Stack direction="row" alignItems="center" sx={{ gap: '12px', ml: 'auto' }}>
          <Typography component="span" sx={{ fontSize: 11, color: 'grey.500', whiteSpace: 'nowrap' }}>
            Last refreshed: {TODAYS_LOAD.lastRefreshed}
          </Typography>
          <Button variant="outlined" size="small" startIcon={<RefreshIcon fontSize="small" />} onClick={() => {}}>
            Refresh
          </Button>
        </Stack>
      </Stack>

      {/* ─── Main Content Grid ─── */}
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '20px', alignItems: 'start', '@media (max-width: 1024px)': { gridTemplateColumns: '1fr' } }}>
        {/* ─── Left Column ─── */}
        <Stack direction="column" sx={{ gap: '20px' }}>
          {/* My Worklists */}
          <Paper component="section" elevation={0} variant="outlined" sx={{ borderColor: 'divider', borderRadius: '6px', overflow: 'hidden' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ py: '12px', px: '16px' }}>
              <Stack direction="row" alignItems="center" sx={{ gap: '8px' }}>
                <MenuIcon fontSize="small" />
                <Typography variant="h5" component="h2" sx={{ fontSize: 14, fontWeight: 700, color: 'text.primary', m: 0 }}>My Worklists</Typography>
              </Stack>
              <ButtonBase sx={textActionSx} onClick={() => {}}>+ Create New List</ButtonBase>
            </Stack>
            <Divider />
            <List disablePadding>
              {WORKLISTS.map((wl) => (
                <ListItem
                  key={wl.id}
                  sx={{ display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    py: '10px',
                    px: '16px',
                    borderBottom: '1px solid',
                    borderColor: 'grey.100',
                    transition: 'background 0.12s ease',
                    '&:last-child': { borderBottom: 'none' },
                    '&:hover': { bgcolor: 'grey.100' },
                  }}
                >
                  <Stack direction="row" alignItems="center" sx={{ gap: '10px', minWidth: 0 }}>
                    {wl.pinned ? (
                      <Box component="span" sx={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
                        <StarIcon sx={{ fontSize: 16, color: '#ED7000' }} />
                      </Box>
                    ) : (
                      <Box component="span" sx={{ width: 16, flexShrink: 0 }} />
                    )}
                    <Stack direction="column" sx={{ gap: '2px', minWidth: 0 }}>
                      <Stack direction="row" alignItems="center" sx={{ gap: '8px', fontSize: 14, fontWeight: 700, color: 'text.primary' }}>
                        {wl.name}
                        {wl.pinned && <Chip label="Pinned" size="small" sx={{ fontSize: 11, height: 20 }} />}
                      </Stack>
                      <Typography component="span" sx={{ fontSize: 12, color: 'grey.500', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {wl.description}
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack direction="row" alignItems="center" sx={{ gap: '12px', flexShrink: 0 }}>
                    <Typography component="span" sx={{ fontSize: 14, fontWeight: 700, color: 'info.main', minWidth: 40, textAlign: 'right' }}>
                      {wl.count.toLocaleString()}
                    </Typography>
                    <Button variant="outlined" size="small" sx={{ fontSize: 11, py: '2px', px: '8px', minWidth: 0 }} onClick={() => handleOpenWorklist(wl)}>
                      Open →
                    </Button>
                  </Stack>
                </ListItem>
              ))}
            </List>
            <Divider />
            <Stack direction="row" justifyContent="space-between" sx={{ py: '10px', px: '16px' }}>
              <ButtonBase sx={textLinkSx} onClick={() => switchToPrimaryTab('all-worklists')}>≡ View all worklists (30+)</ButtonBase>
              <ButtonBase sx={textLinkSx} onClick={() => switchToPrimaryTab('worklist-settings')}>⚙ Manage &amp; settings</ButtonBase>
            </Stack>
          </Paper>

          {/* Recent Activity */}
          <Paper component="section" elevation={0} variant="outlined" sx={{ borderColor: 'divider', borderRadius: '6px', overflow: 'hidden' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ py: '12px', px: '16px' }}>
              <Stack direction="row" alignItems="center" sx={{ gap: '8px' }}>
                <RefreshIcon fontSize="small" />
                <Typography variant="h5" component="h2" sx={{ fontSize: 14, fontWeight: 700, color: 'text.primary', m: 0 }}>Recent Activity</Typography>
              </Stack>
              <ButtonBase sx={textActionSx} onClick={() => {}}>Clear history</ButtonBase>
            </Stack>
            <Divider />
            <Box
              component="table"
              sx={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}
            >
              <Box component="thead">
                <Box component="tr">
                  {['TICKET #', 'CIRCUIT / GROUP', 'TYPE', 'LAST ACTION', 'STATUS', 'TIME'].map((col) => (
                    <Box key={col} component="th" sx={{ textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'grey.500', textTransform: 'uppercase', letterSpacing: '0.3px', py: '8px', px: '16px', borderBottom: '1px solid', borderColor: 'divider', whiteSpace: 'nowrap' }}>{col}</Box>
                  ))}
                </Box>
              </Box>
              <Box component="tbody">
                {RECENT_ACTIVITY.map((row) => (
                  <Box key={row.ticket + row.time} component="tr" sx={{ '&:hover': { bgcolor: 'grey.100' } }}>
                    <Box component="td" sx={{ py: '8px', px: '16px', borderBottom: '1px solid', borderColor: 'grey.100', color: 'text.primary', verticalAlign: 'middle', '&:last-child': { borderBottom: 'none' } }}>
                      <ButtonBase sx={ticketLinkSx} onClick={() => handleTicketClick(row.ticket)}>{row.ticket}</ButtonBase>
                    </Box>
                    <Box component="td" sx={{ py: '8px', px: '16px', borderBottom: '1px solid', borderColor: 'grey.100', color: 'text.primary', verticalAlign: 'middle' }}>{row.circuit}</Box>
                    <Box component="td" sx={{ py: '8px', px: '16px', borderBottom: '1px solid', borderColor: 'grey.100', color: 'text.primary', verticalAlign: 'middle' }}>{row.type}</Box>
                    <Box component="td" sx={{ py: '8px', px: '16px', borderBottom: '1px solid', borderColor: 'grey.100', color: 'text.primary', verticalAlign: 'middle' }}>{row.lastAction}</Box>
                    <Box component="td" sx={{ py: '8px', px: '16px', borderBottom: '1px solid', borderColor: 'grey.100', color: 'text.primary', verticalAlign: 'middle' }}><Chip label={row.status} size="small" color={row.statusVariant === 'opn' ? 'info' : row.statusVariant === 'success' ? 'success' : 'warning'} sx={{ fontSize: 11, height: 20 }} /></Box>
                    <Box component="td" sx={{ py: '8px', px: '16px', borderBottom: '1px solid', borderColor: 'grey.100', color: 'grey.500', verticalAlign: 'middle', whiteSpace: 'nowrap' }}>{row.time}</Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Paper>
        </Stack>

        {/* ─── Right Column ─── */}
        <Stack direction="column" sx={{ gap: '20px' }}>
          {/* My Assigned Tickets */}
          <Paper component="section" elevation={0} variant="outlined" sx={{ borderColor: 'divider', borderRadius: '6px', overflow: 'hidden' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ py: '12px', px: '16px' }}>
              <Stack direction="row" alignItems="center" sx={{ gap: '8px' }}>
                <HeadsetMicIcon fontSize="small" />
                <Typography variant="h5" component="h2" sx={{ fontSize: 14, fontWeight: 700, color: 'text.primary', m: 0 }}>My Assigned Tickets</Typography>
              </Stack>
              <Chip label="3 active" size="small" color="error" sx={{ fontSize: 11, height: 20 }} />
            </Stack>
            <Divider />
            <Stack direction="column">
              {ASSIGNED_TICKETS.map((ticket) => (
                <Stack
                  key={ticket.id}
                  direction="row"
                  sx={{ gap: 0,
                    py: '12px',
                    px: '16px',
                    borderBottom: '1px solid',
                    borderColor: 'grey.100',
                    cursor: 'pointer',
                    transition: 'background 0.12s ease',
                    '&:last-child': { borderBottom: 'none' },
                    '&:hover': { bgcolor: 'grey.100' },
                  }}
                  onClick={() => handleTicketClick(ticket.id)}
                >
                  <Box sx={{ width: 4, borderRadius: '2px', flexShrink: 0, mr: '10px', bgcolor: ticket.color }} />
                  <Stack direction="column" sx={{ gap: '4px', flex: 1, minWidth: 0 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <ButtonBase sx={ticketLinkSx} onClick={(e) => { e.stopPropagation(); handleTicketClick(ticket.id); }}>{ticket.id}</ButtonBase>
                      <Typography component="span" sx={{ fontSize: 12, color: 'grey.500', whiteSpace: 'nowrap' }}>{ticket.time}</Typography>
                    </Stack>
                    <Typography component="span" sx={{ fontSize: 12, color: 'grey.500' }}>{ticket.circuit} · {ticket.group}</Typography>
                    <Stack direction="row" sx={{ gap: '4px', flexWrap: 'wrap' }}>
                      <Chip label={ticket.priority} size="small" sx={{ fontSize: 11, height: 20 }} />
                      <Chip label={ticket.status} size="small" sx={{ fontSize: 11, height: 20 }} />
                      <Chip label={ticket.statusLabel} size="small" color={ticket.statusLabel === 'OPEN' ? 'info' : 'warning'} sx={{ fontSize: 11, height: 20 }} />
                    </Stack>
                  </Stack>
                </Stack>
              ))}
            </Stack>
            <Divider />
            <Stack justifyContent="center" alignItems="center" sx={{ py: '10px', px: '16px' }}>
              <ButtonBase sx={textLinkSx} onClick={() => {}}>≡ View all assigned tickets</ButtonBase>
            </Stack>
          </Paper>

          {/* Quick Search */}
          <Paper component="section" elevation={0} variant="outlined" sx={{ borderColor: 'divider', borderRadius: '6px', overflow: 'hidden' }}>
            <Stack direction="row" alignItems="center" sx={{ py: '12px', px: '16px' }}>
              <Stack direction="row" alignItems="center" sx={{ gap: '8px' }}>
                <SearchIcon fontSize="small" />
                <Typography variant="h5" component="h2" sx={{ fontSize: 14, fontWeight: 700, color: 'text.primary', m: 0 }}>Quick Search</Typography>
              </Stack>
            </Stack>
            <Divider />
            <Stack direction="column" sx={{ p: '16px', gap: '12px' }}>
              <Typography variant="subtitle2" component="label" sx={{ fontSize: 14, color: 'grey.800' }}>
                Search by Ticket # or Circuit ID
              </Typography>
              <Stack direction="row" sx={{ gap: '8px' }}>
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder="e.g. NYI1127246 or WHNJKO4QA"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  sx={{ flex: 1 }}
                />
                <Button variant="contained" size="small" onClick={handleSearch}>Search</Button>
              </Stack>
              <Stack direction="column" sx={{ gap: '8px' }}>
                <Typography component="span" sx={{ fontSize: 12, color: 'grey.500' }}>Jump to:</Typography>
                <Stack direction="row" sx={{ gap: '8px', flexWrap: 'wrap' }}>
                  {QUICK_LINKS.map((link) => (
                    <ButtonBase
                      key={link.label}
                      onClick={() => {}}
                      sx={{ display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        bgcolor: 'grey.100',
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: '22px',
                        py: '4px',
                        px: '10px',
                        fontSize: 12,
                        color: 'grey.800',
                        transition: 'background 0.12s ease, border-color 0.12s ease',
                        '&:hover': { bgcolor: 'background.default', borderColor: 'info.main', color: 'info.main' },
                      }}
                    >
                      {link.icon === 'search' && <SearchIcon sx={{ fontSize: 14, color: 'info.main' }} />}
                      {link.icon === 'check' && <CheckIcon sx={{ fontSize: 14, color: 'info.main' }} />}
                      {link.icon === 'filter' && <FilterListIcon sx={{ fontSize: 14, color: 'info.main' }} />}
                      {link.label}
                    </ButtonBase>
                  ))}
                </Stack>
              </Stack>
            </Stack>
          </Paper>
        </Stack>
      </Box>

      {/* Footer */}
      <Typography
        component="footer"
        sx={{ textAlign: 'center', fontSize: 11, color: 'grey.500', py: '16px' }}
      >
        vRepair · React Redesign · Dashboard Wireframe · UX POC · March 2026
      </Typography>
    </Stack>
  );
}
