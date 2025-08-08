import React from 'react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { Lecture } from '../../types';
import './LectureDetail.css';

interface LectureDetailProps {
    lecture: Lecture;
    onBack: () => void;
}

const LectureDetail: React.FC<LectureDetailProps> = ({ lecture, onBack }) => {
    const getParticipantPercentage = () => {
        if (!lecture.maxParticipants) return 0;
        return Math.round((lecture.currentParticipants || 0) / lecture.maxParticipants * 100);
    };

    return (
        <div className="lecture-detail">
            <div className="lecture-detail-header">
                <button className="back-btn" onClick={onBack}>
                    ← 뒤로가기
                </button>
                <h1 className="lecture-title">{lecture.title}</h1>
            </div>

            <div className="lecture-detail-content">
                <div className="lecture-info-section">
                    <div className="lecture-basic-info">
                        <div className="info-item">
                            <span className="info-label">강사</span>
                            <span className="info-value">{lecture.instructor}</span>
                        </div>

                        <div className="info-item">
                            <span className="info-label">날짜</span>
                            <span className="info-value">
                                {format(lecture.date, 'yyyy년 MM월 dd일 (EEEE)', { locale: ko })}
                            </span>
                        </div>

                        <div className="info-item">
                            <span className="info-label">시간</span>
                            <span className="info-value">
                                {lecture.startTime} - {lecture.endTime}
                            </span>
                        </div>

                        {lecture.room && (
                            <div className="info-item">
                                <span className="info-label">강의실</span>
                                <span className="info-value">{lecture.room}</span>
                            </div>
                        )}

                        <div className="info-item">
                            <span className="info-label">카테고리</span>
                            <span className="info-value category-tag">{lecture.category}</span>
                        </div>
                    </div>

                    {lecture.maxParticipants && (
                        <div className="lecture-participants">
                            <div className="participants-info">
                                <span className="participants-label">참가자</span>
                                <span className="participants-count">
                                    {lecture.currentParticipants || 0} / {lecture.maxParticipants}
                                </span>
                            </div>
                            <div className="participants-progress">
                                <div
                                    className="progress-bar"
                                    style={{ width: `${getParticipantPercentage()}%` }}
                                ></div>
                            </div>
                            <span className="participants-percentage">
                                {getParticipantPercentage()}%
                            </span>
                        </div>
                    )}
                </div>

                <div className="lecture-description">
                    <h3>강의 설명</h3>
                    <p>{lecture.description}</p>
                </div>
            </div>
        </div>
    );
};

export default LectureDetail;
