import React, { useState } from 'react';
import dayjs from 'dayjs';
import Calendar from './components/Calender';
import events from './data/event.json';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CalenderApp = () => {
  const [currentDate, setCurrentDate] = useState(dayjs());

  const handlePrevMonth = () => setCurrentDate(currentDate.subtract(1, 'month'));
  const handleNextMonth = () => setCurrentDate(currentDate.add(1, 'month'));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-[1600px] mx-auto w-full">
     
      

        {/* Month Header */}
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
            {currentDate.format('MMMM YYYY')}
          </h2>
          <div className="flex items-center space-x-4">
            <button
              onClick={handlePrevMonth}
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
            >
              <ChevronRight />
            </button>
          </div>
        </header>

        {/* Calendar */}
        <Calendar currentDate={currentDate} events={events} />
      </div>
    </div>
  );
};

export default CalenderApp;
