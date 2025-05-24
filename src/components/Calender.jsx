import React from 'react';
import dayjs from 'dayjs';
import { AlertTriangle } from 'lucide-react';

const getMonthDays = (date) => {
  const start = date.startOf('month');
  const end = date.endOf('month');
  const days = [];

  const startDay = start.day();
  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= end.date(); i++) {
    days.push(dayjs(new Date(date.year(), date.month(), i)));
  }

  return days;
};

// Check for time overlap
const isOverlapping = (event1, event2) => {
  const start1 = dayjs(`${event1.date} ${event1.startTime}`);
  const end1 = dayjs(`${event1.date} ${event1.endTime}`);
  const start2 = dayjs(`${event2.date} ${event2.startTime}`);
  const end2 = dayjs(`${event2.date} ${event2.endTime}`);

  return start1.isBefore(end2) && start2.isBefore(end1);
};

// Get IDs of all conflicting events
const getDelegatedEventIds = (events) => {
  const conflictSet = new Set();

  const grouped = events.reduce((acc, event) => {
    (acc[event.date] = acc[event.date] || []).push(event);
    return acc;
  }, {});

  Object.values(grouped).forEach((list) => {
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        if (isOverlapping(list[i], list[j])) {
          conflictSet.add(list[i].id);
          conflictSet.add(list[j].id);
        }
      }
    }
  });

  return conflictSet;
};

const Calendar = ({ currentDate, events }) => {
  const days = getMonthDays(currentDate);
  const today = dayjs();
  const conflictIds = getDelegatedEventIds(events);

  const getEventsForDate = (date) =>
    events.filter((event) => dayjs(event.date).isSame(date, 'day'));

  const eventColors = {
    blue: 'bg-blue-500',
    red: 'bg-red-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    pink: 'bg-pink-500',
    indigo: 'bg-indigo-500',
    teal: 'bg-teal-500',
  };

  return (
    <div className="w-full">
      {/* Delegation Warning Header */}
      {conflictIds.size > 0 && (
        <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-3 rounded mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-700" />
          <span className="font-semibold">Delegation Conflicts:</span>
          <span>{conflictIds.size}</span>
        </div>
      )}

      {/* Weekdays */}
      <div className="grid grid-cols-7 border-b text-sm sm:text-base text-gray-600 font-semibold uppercase">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="p-2 text-center border-r last:border-none">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 text-sm sm:text-base">
        {days.map((day, index) => {
          const dateEvents = day ? getEventsForDate(day) : [];
          const hasConflict = dateEvents.some((e) => conflictIds.has(e.id));
          const isToday = day?.isSame(today, 'day');

          return (
            <div
              key={index}
              className={`relative min-h-[100px] sm:min-h-[120px] md:min-h-[140px] bg-white p-2 border border-gray-200 flex flex-col justify-start ${
                isToday ? 'border-4 border-blue-600' : ''
              }`}
            >
              {/* Warning icon */}
              {hasConflict && (
                <div className="absolute top-2 right-2 text-red-600" title="Conflict">
                  <AlertTriangle size={16} />
                </div>
              )}

              {/* Day number with circle for today */}
            <div className="text-sm text-gray-500 mb-1 font-semibold">
  {day && (
    <div
      className={`inline-flex items-center justify-center w-7 h-7 ${
        isToday ? 'bg-blue-600 text-white rounded-full p-5' : ''
      }`}
    >
      {day.date()}
    </div>
  )}
</div>


              {/* Events */}
              <div className="flex flex-col gap-1 overflow-hidden">
                {day &&
                  dateEvents.map((event, idx) => {
                    const bgColor = eventColors[event.color] || 'bg-gray-400';
                    const isConflict = conflictIds.has(event.id);
                    return (
                      <div
                        key={idx}
                        className={`text-white text-xs sm:text-sm rounded px-2 py-1 truncate font-medium shadow-sm ${
                          isConflict ? 'bg-red-700' : bgColor
                        }`}
                        title={`${event.title} (${event.startTime}–${event.endTime})`}
                      >
                        <span className="font-bold">{event.startTime}</span> {event.title}
                      </div>
                    );
                  })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
