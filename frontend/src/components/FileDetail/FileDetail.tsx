import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './FileDetail.css';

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

const FileDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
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

    const copyShareLink = () => {
        if (!file) return;

        const shareUrl = `${window.location.origin}/share/${file.id}`;
        navigator.clipboard.writeText(shareUrl).then(() => {
            alert('공유 링크가 클립보드에 복사되었습니다!');
        }).catch(() => {
            alert('링크 복사에 실패했습니다.');
        });
    };

    const handleDownload = () => {
        if (!file) return;

        const downloadUrl = `http://localhost:5001/api/files/${file.id}/download`;
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = file.originalName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (loading) {
        return (
            <div className="file-detail">
                <div className="loading">파일 정보를 불러오는 중...</div>
            </div>
        );
    }

    if (error || !file) {
        return (
            <div className="file-detail">
                <div className="error-container">
                    <div className="error-icon">❌</div>
                    <h2>오류가 발생했습니다</h2>
                    <p>{error || '파일을 찾을 수 없습니다.'}</p>
                    <button onClick={() => navigate('/files')} className="back-button">
                        파일 목록으로 돌아가기
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="file-detail">
            <div className="detail-container">
                <div className="detail-header">
                    <button onClick={() => navigate('/files')} className="back-link">
                        ← 파일 목록으로
                    </button>
                    <h1>{file.title}</h1>
                </div>

                <div className="file-info-card">
                    <div className="file-icon">📄</div>
                    <div className="file-main-info">
                        <h2>{file.title}</h2>
                        <p className="file-description">{file.description}</p>

                        <div className="file-meta-grid">
                            <div className="meta-item">
                                <span className="meta-label">파일명:</span>
                                <span className="meta-value">{file.originalName}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">파일 크기:</span>
                                <span className="meta-value">{formatFileSize(file.size)}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">업로드 날짜:</span>
                                <span className="meta-value">{formatDate(file.uploadDate)}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">다운로드 횟수:</span>
                                <span className="meta-value">{file.downloadCount}회</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="action-buttons">
                    <button onClick={handleDownload} className="action-button download">
                        📥 다운로드
                    </button>
                    <button onClick={copyShareLink} className="action-button share">
                        🔗 공유 링크 복사
                    </button>
                </div>

                <div className="share-info">
                    <h3>공유 링크</h3>
                    <p>아래 링크를 통해 누구나 파일을 다운로드할 수 있습니다:</p>
                    <div className="share-link">
                        <code>{`${window.location.origin}/share/${file.id}`}</code>
                        <button
                            onClick={copyShareLink}
                            className="copy-button"
                        >
                            복사
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FileDetail;
