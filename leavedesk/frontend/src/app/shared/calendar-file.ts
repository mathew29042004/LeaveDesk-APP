import { LeaveRequest } from '../core/models';

// 2026-12-07 -> 20261207
function compact(date: string): string {
  return date.replaceAll('-', '');
}

// next day, because an all day event ends the morning after its last day
function nextDay(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + 1));
  return next.toISOString().slice(0, 10);
}

// makes an .ics file for one leave (only dates, no reason)
export function calendarFile(request: LeaveRequest, now: Date): string {
  let title = `${request.leave_type.charAt(0)}${request.leave_type.slice(1).toLowerCase()} leave`;
  if (request.day_part !== 'FULL') {
    title += ` (${request.day_part.toLowerCase()})`;
  }
  const stamp = now.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LeaveDesk//EN',
    'BEGIN:VEVENT',
    `UID:leave-${request.id}@leavedesk`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compact(request.start_date)}`,
    `DTEND;VALUE=DATE:${compact(nextDay(request.end_date))}`,
    `SUMMARY:${title}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  // .ics files need \r\n line endings
  return lines.join('\r\n') + '\r\n';
}

export function saveCalendarFile(request: LeaveRequest) {
  const file = new Blob([calendarFile(request, new Date())], { type: 'text/calendar' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = `leave-${request.start_date}.ics`;
  link.click();
  URL.revokeObjectURL(link.href);
}
