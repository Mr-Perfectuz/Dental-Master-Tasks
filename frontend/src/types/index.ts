export interface Lecture {
    id: string;
    title: string;
    instructor: string;
    date: Date;
    startTime: string;
    endTime: string;
    description: string;
    materials: Material[];
    category: string;
    room?: string;
    maxParticipants?: number;
    currentParticipants?: number;
}

export interface Material {
    id: string;
    name: string;
    type: 'pdf' | 'video' | 'link' | 'document';
    url: string;
    size?: string;
}

export interface CalendarView {
    type: 'daily' | 'weekly' | 'monthly';
    currentDate: Date;
}

export interface CalendarEvent {
    lecture: Lecture;
    position: {
        top: number;
        left: number;
        width: number;
        height: number;
    };
}

export interface CalendarState {
    view: CalendarView;
    selectedDate: Date;
    lectures: Lecture[];
    selectedLecture: Lecture | null;
}
