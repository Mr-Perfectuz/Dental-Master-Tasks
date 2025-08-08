import React from 'react';
import { format, isSameDay, isSameMonth, isToday } from 'date-fns';
import { Lecture } from '../../types';
import './CalendarGrid.css';

interface CalendarGridProps {
    days: Date[];
    lectures: Lecture[];
    onLectureClick: (lecture: Lecture) => void;
    viewType: 'weekly' | 'monthly';
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
    days,
    lectures,
    onLectureClick,
    viewType
}) => {
    const weekDays = ['월', '화', '수', '목', '금', '토', '일'];

    const getLecturesForDate = (date: Date) => {
        return lectures.filter(lecture => isSameDay(lecture.date, date));
    };

    const isCurrentMonth = (date: Date) => {
        const currentDate = new Date();
        return isSameMonth(date, currentDate);
    };

    const renderLectureCard = (lecture: Lecture, viewType: 'weekly' | 'monthly') => {
        if (viewType === 'monthly') {
            return (
                <div
                    key={lecture.id}
                    className="lecture-item monthly"
                    onClick={() => onLectureClick(lecture)}
                    title={`${lecture.title} - ${lecture.startTime}`}
                >
                    <div className="lecture-title-compact">
                        {lecture.title}
                    </div>
                </div>
            );
        } else {
            return (
                <div
                    key={lecture.id}
                    className="lecture-item weekly"
                    onClick={() => onLectureClick(lecture)}
                >
                    <div className="lecture-time">
                        {lecture.startTime}
                    </div>
                    <div className="lecture-title">
                        {lecture.title}
                    </div>
                    {lecture.room && (
                        <div className="lecture-room">
                            {lecture.room}
                        </div>
                    )}
                </div>
            );
        }
    };

    return (
        <div className="calendar-grid">
            <div className="calendar-weekdays">
                {weekDays.map(day => (
                    <div key={day} className="calendar-weekday">
                        {day}
                    </div>
                ))}
            </div>

            <div className="calendar-days">
                {days.map((date, index) => {
                    const dayLectures = getLecturesForDate(date);
                    const isCurrentDay = isToday(date);
                    const isCurrentMonthDay = isCurrentMonth(date);

                    return (
                        <div
                            key={index}
                            className={`calendar-day ${isCurrentDay ? 'today' : ''} ${!isCurrentMonthDay ? 'other-month' : ''
                                }`}
                        >
                            <div className="day-header">
                                <span className="day-number">{format(date, 'd')}</span>
                            </div>

                            <div className="day-content">
                                {dayLectures.map(lecture => renderLectureCard(lecture, viewType))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CalendarGrid;
