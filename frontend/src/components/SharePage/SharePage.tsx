import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './SharePage.css';

interface FileData {
    id: string;
    title: string;
    description: string;
    filename: string;
    originalName: string;
    size: number;
    uploadDate: string;
    downloadCount: number;
}

const SharePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [file, setFile] = useState<FileData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            fetchFileDetails();
        }
    }, [id]);

    const fetchFileDetails = async () => {
        try {
            setLoading(true);
            const response = await fetch(`http://localhost:5001/api/files/${id}`);
            if (!response.ok) {
                throw new Error('파일을 찾을 수 없습니다.');
            }
            const data = await response.json();
            setFile(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : '파일 정보를 불러오는데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const formatDate = (dateString: string): string => {
        return new Date(dateString).toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleDownload = () => {
        if (!file) return;

        const downloadUrl = `http://localhost:5001/share/${file.id}`;
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = file.originalName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (loading) {
        return (
            <div className="share-page">
                <div className="loading">파일 정보를 불러오는 중...</div>
            </div>
        );
    }

    if (error || !file) {
        return (
            <div className="share-page">
                <div className="error-container">
                    <div className="error-icon">❌</div>
                    <h2>파일을 찾을 수 없습니다</h2>
                    <p>{error || '요청하신 파일이 존재하지 않거나 삭제되었습니다.'}</p>
                    <div className="error-actions">
                        <button onClick={() => window.history.back()} className="back-button">
                            이전 페이지로
                        </button>
                        <button onClick={() => window.location.href = '/'} className="home-button">
                            홈으로
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="share-page">
            <div className="share-container">
                <div className="share-header">
                    <div className="share-icon">📄</div>
                    <h1>공유된 파일</h1>
                </div>

                <div className="file-card">
                    <div className="file-info">
                        <div className="file-icon">📄</div>
                        <div className="file-details">
                            <h2 className="file-title">{file.title}</h2>
                            <p className="file-description">{file.description}</p>
                            <div className="file-meta">
                                <span className="file-name">{file.originalName}</span>
                                <span className="file-size">{formatFileSize(file.size)}</span>
                                <span className="file-date">{formatDate(file.uploadDate)}</span>
                                <span className="file-downloads">다운로드: {file.downloadCount}회</span>
                            </div>
                        </div>
                    </div>

                    <div className="download-section">
                        <button onClick={handleDownload} className="download-button">
                            📥 파일 다운로드
                        </button>
                        <p className="download-note">
                            * 이 파일은 공유 링크를 통해 접근되었습니다.
                        </p>
                    </div>
                </div>

                <div className="share-footer">
                    <p>이 파일은 안전하게 공유되었습니다.</p>
                    <p>파일 소유자에게 문의하시려면 파일 정보를 확인해주세요.</p>
                </div>
            </div>
        </div>
    );
};

export default SharePage;
