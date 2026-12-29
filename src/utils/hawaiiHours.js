import { studioData } from '../data/studioData.js';

const WEEKDAY_MAP = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function formatHour(hour, minute = 0) {
  const period = hour >= 12 ? 'pm' : 'am';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const m = minute === 0 ? '' : `:${String(minute).padStart(2, '0')}`;
  return `${h12}${m} ${period}`;
}

/**
 * Calculates the current Hawaii Standard Time (Pacific/Honolulu) day,
 * formatted clock string, and live Open Now / Currently Closed status.
 */
export function getHawaiiStatus(now = new Date()) {
  const tz = studioData.hours.timezone;

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const getPart = (type) => parts.find((p) => p.type === type)?.value;

  const weekdayShort = getPart('weekday');
  const dayIndex = WEEKDAY_MAP[weekdayShort] ?? 0;
  const rawHour = parseInt(getPart('hour') || '0', 10);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = parseInt(getPart('minute') || '0', 10);

  const timeFormatted = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const todayEntry = studioData.hours.schedule.find((d) => d.dayIndex === dayIndex);
  const nowMinutes = hour * 60 + minute;
  const openMinutes = todayEntry.openHour * 60 + todayEntry.openMin;
  const closeMinutes = todayEntry.closeHour * 60 + todayEntry.closeMin;

  const isOpen = nowMinutes >= openMinutes && nowMinutes < closeMinutes;

  let statusDetail = '';
  if (isOpen) {
    statusDetail = `Open until ${formatHour(todayEntry.closeHour, todayEntry.closeMin)} HST`;
  } else if (nowMinutes < openMinutes) {
    statusDetail = `Opens today at ${formatHour(todayEntry.openHour, todayEntry.openMin)} HST`;
  } else {
    const tomorrowIndex = (dayIndex + 1) % 7;
    const tomorrowEntry = studioData.hours.schedule.find((d) => d.dayIndex === tomorrowIndex);
    statusDetail = `Opens ${tomorrowEntry.day} at ${formatHour(tomorrowEntry.openHour, tomorrowEntry.openMin)} HST`;
  }

  return {
    dayIndex,
    todayName: todayEntry.day,
    timeFormatted,
    isOpen,
    statusLabel: isOpen ? 'Open Now' : 'Currently Closed',
    statusDetail,
  };
}
