import React from 'react';
import { format, addWeeks, subWeeks, addMonths, subMonths, addDays, subDays, startOfWeek, endOfWeek } from 'date-fns';
import { ko } from 'date-fns/locale';
import './CalendarHeader.css';

interface CalendarHeaderProps {
    currentDate: Date;
    currentView: 'daily' | 'weekly' | 'monthly';
    onViewChange: (view: 'daily' | 'weekly' | 'monthly') => void;
    onDateChange: (date: Date) => void;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
    currentDate,
    currentView,
    onViewChange,
    onDateChange
}) => {
    const handlePrevious = () => {
        let newDate: Date;
        switch (currentView) {
            case 'daily':
                newDate = subDays(currentDate, 1);
                break;
            case 'weekly':
                newDate = subWeeks(currentDate, 1);
                break;
            case 'monthly':
                newDate = subMonths(currentDate, 1);
                break;
            default:
                newDate = currentDate;
        }
        onDateChange(newDate);
    };

    const handleNext = () => {
        let newDate: Date;
        switch (currentView) {
            case 'daily':
                newDate = addDays(currentDate, 1);
                break;
            case 'weekly':
                newDate = addWeeks(currentDate, 1);
                break;
            case 'monthly':
                newDate = addMonths(currentDate, 1);
                break;
            default:
                newDate = currentDate;
        }
        onDateChange(newDate);
    };

    const handleToday = () => {
        onDateChange(new Date());
    };

    const getHeaderTitle = () => {
        switch (currentView) {
            case 'daily':
                return format(currentDate, 'yyyy년 MM월 dd일 (EEEE)', { locale: ko });
            case 'weekly':
                const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
                const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
                const startStr = format(weekStart, 'MM월 dd일', { locale: ko });
                const endStr = format(weekEnd, 'MM월 dd일', { locale: ko });
                return `${startStr} - ${endStr}`;
            case 'monthly':
                return format(currentDate, 'yyyy년 MM월', { locale: ko });
            default:
                return '';
        }
    };

    return (
        <div className="calendar-header">
            <div className="calendar-header-left">
                <button className="calendar-nav-btn" onClick={handlePrevious}>
                    ‹
                </button>
                <button className="calendar-nav-btn" onClick={handleNext}>
                    ›
                </button>
                <button className="calendar-today-btn" onClick={handleToday}>
                    오늘
                </button>
            </div>

            <div className="calendar-header-center">
                <h1 className="calendar-title">{getHeaderTitle()}</h1>
            </div>

            <div className="calendar-header-right">
                <div className="calendar-view-buttons">
                    <button
                        className={`view-btn ${currentView === 'daily' ? 'active' : ''}`}
                        onClick={() => onViewChange('daily')}
                    >
                        일간
                    </button>
                    <button
                        className={`view-btn ${currentView === 'weekly' ? 'active' : ''}`}
                        onClick={() => onViewChange('weekly')}
                    >
                        주간
                    </button>
                    <button
                        className={`view-btn ${currentView === 'monthly' ? 'active' : ''}`}
                        onClick={() => onViewChange('monthly')}
                    >
                        월간
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CalendarHeader;
