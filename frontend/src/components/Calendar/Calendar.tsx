import React, { useState } from 'react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { ko } from 'date-fns/locale';
import { CalendarView, Lecture } from '../../types';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import './Calendar.css';

interface CalendarProps {
    lectures: Lecture[];
    onLectureClick: (lecture: Lecture) => void;
}

const Calendar: React.FC<CalendarProps> = ({ lectures, onLectureClick }) => {
    const [currentView, setCurrentView] = useState<CalendarView['type']>('weekly');
    const [currentDate, setCurrentDate] = useState(new Date());

    const handleViewChange = (view: CalendarView['type']) => {
        setCurrentView(view);
    };

    const handleDateChange = (date: Date) => {
        setCurrentDate(date);
    };

    const getWeekDays = () => {
        // Get the start of the current week (Monday)
        const start = startOfWeek(currentDate, { weekStartsOn: 1 });
        const end = endOfWeek(currentDate, { weekStartsOn: 1 });
        return eachDayOfInterval({ start, end });
    };

    const getMonthDays = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        // Get the start of the week containing the first day of the month
        const start = startOfWeek(firstDay, { weekStartsOn: 1 });
        // Get the end of the week containing the last day of the month
        const end = endOfWeek(lastDay, { weekStartsOn: 1 });
        return eachDayOfInterval({ start, end });
    };

    const getLecturesForDate = (date: Date) => {
        return lectures.filter(lecture => isSameDay(lecture.date, date));
    };

    const renderCalendarContent = () => {
        switch (currentView) {
            case 'daily':
                return (
                    <div className="calendar-daily">
                        <div className="daily-header">
                            <h2>{format(currentDate, 'yyyy년 MM월 dd일 (EEEE)', { locale: ko })}</h2>
                        </div>
                        <div className="daily-content">
                            {getLecturesForDate(currentDate).map(lecture => (
                                <div key={lecture.id} className="lecture-card" onClick={() => onLectureClick(lecture)}>
                                    <h3>{lecture.title}</h3>
                                    <p><strong>강사:</strong> {lecture.instructor}</p>
                                    <p><strong>시간:</strong> {lecture.startTime} - {lecture.endTime}</p>
                                    <p><strong>강의실:</strong> {lecture.room}</p>
                                    <p><strong>카테고리:</strong> {lecture.category}</p>
                                    <p><strong>참가자:</strong> {lecture.currentParticipants || 0} / {lecture.maxParticipants || 0}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case 'weekly':
                return (
                    <CalendarGrid
                        days={getWeekDays()}
                        lectures={lectures}
                        onLectureClick={onLectureClick}
                        viewType="weekly"
                    />
                );

            case 'monthly':
                return (
                    <CalendarGrid
                        days={getMonthDays()}
                        lectures={lectures}
                        onLectureClick={onLectureClick}
                        viewType="monthly"
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div className="calendar-container">
            <CalendarHeader
                currentDate={currentDate}
                currentView={currentView}
                onViewChange={handleViewChange}
                onDateChange={handleDateChange}
            />
            <div className="calendar-content">
                {renderCalendarContent()}
            </div>
        </div>
    );
};

export default Calendar;
