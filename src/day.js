import dayjs from 'dayjs';

const generateDays = (month, year) => {
  const startOfMonth = dayjs(`${year}-${month}-01`);
  const endOfMonth = startOfMonth.endOf('month');

  const startDay = startOfMonth.day(); // 0 (Sunday) to 6
  const daysInMonth = endOfMonth.date();

  let days = [];
  for (let i = 0; i < startDay; i++) {
    days.push(null); // filler days
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(dayjs(`${year}-${month}-${d}`));
  }

  return days;
};
