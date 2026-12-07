import { TeamCalendar, TeamLeave } from '../../core/models';

export interface CalendarDay {
  date: string;
  holiday: string;
  weekend: boolean;
  people: string[];
}

function twoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

// gives the month like '2026-12'
export function monthOf(date: Date): string {
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}`;
}

// moveMonth('2026-12', 1) -> '2027-01'
export function moveMonth(month: string, step: number): string {
  const [year, number] = month.split('-').map(Number);
  return monthOf(new Date(year, number - 1 + step, 1));
}

// everyone who is on leave on this date
function peopleOff(date: string, leave: TeamLeave[]): string[] {
  const people: string[] = [];
  for (const item of leave) {
    if (date < item.start_date || date > item.end_date) {
      continue;
    }
    if (item.day_part === 'FULL') {
      people.push(item.employee_name);
    } else {
      people.push(`${item.employee_name} (${item.day_part.toLowerCase()})`);
    }
  }
  return people;
}

// one entry per day of the month, weekends and holidays stay empty
export function monthDays(month: string, calendar: TeamCalendar): CalendarDay[] {
  const [year, number] = month.split('-').map(Number);
  const count = new Date(year, number, 0).getDate();
  const days: CalendarDay[] = [];
  for (let i = 1; i <= count; i++) {
    const date = `${month}-${twoDigits(i)}`;
    const weekday = new Date(year, number - 1, i).getDay();
    const weekend = weekday === 0 || weekday === 6;
    const holiday = calendar.holidays.find((item) => item.day === date)?.name ?? '';
    const dayOff = weekend || holiday !== '';
    const people = dayOff ? [] : peopleOff(date, calendar.leave);
    days.push({ date, holiday, weekend, people });
  }
  return days;
}
