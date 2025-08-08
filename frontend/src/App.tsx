import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import Calendar from './components/Calendar/Calendar';
import LectureDetail from './components/LectureDetail/LectureDetail';
import FileRepository from './components/FileRepository/FileRepository';
import FileUpload from './components/FileUpload/FileUpload';
import FileDetail from './components/FileDetail/FileDetail';
import SharePage from './components/SharePage/SharePage';
import { Lecture } from './types';
import { mockLectures } from './data/mockData';
import './App.css';

const AppContent: React.FC = () => {
  const navigate = useNavigate();

  const handleLectureClick = (lecture: Lecture) => {
    navigate(`/lecture/${lecture.id}`);
  };

  const handleBackToCalendar = () => {
    navigate('/');
  };

  return (
    <div className="app">
      <nav className="main-navigation">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            📅 강의 캘린더
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">
              캘린더
            </Link>
            <Link to="/files" className="nav-link">
              파일 저장소
            </Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="calendar-page">
              <h1 className="page-title">치과 강의 캘린더</h1>
              <Calendar
                lectures={mockLectures}
                onLectureClick={handleLectureClick}
              />
            </div>
          }
        />
        <Route
          path="/lecture/:id"
          element={
            <LectureDetailWrapper
              lectures={mockLectures}
              onBack={handleBackToCalendar}
            />
          }
        />
        <Route path="/files" element={<FileRepository />} />
        <Route path="/files/upload" element={<FileUpload />} />
        <Route path="/files/:id" element={<FileDetail />} />
        <Route path="/share/:id" element={<SharePage />} />
      </Routes>
    </div>
  );
};

// URL 파라미터를 사용하는 래퍼 컴포넌트
const LectureDetailWrapper: React.FC<{
  lectures: Lecture[];
  onBack: () => void;
}> = ({ lectures, onBack }) => {
  const { id } = useParams<{ id: string }>();
  const lecture = lectures.find(l => l.id === id);

  if (!lecture) {
    return (
      <div className="lecture-not-found">
        <h2>강의를 찾을 수 없습니다.</h2>
        <button onClick={onBack} className="back-btn">
          ← 캘린더로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <LectureDetail
      lecture={lecture}
      onBack={onBack}
    />
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
