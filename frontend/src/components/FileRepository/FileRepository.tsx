import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './FileRepository.css';

interface FileData {
    id: string;
    title: string;
    description: string;
    originalName: string;
    size: number;
    uploadDate: string;
    downloadCount: number;
}

const FileRepository: React.FC = () => {
    const [files, setFiles] = useState<FileData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchFiles();
    }, []);

    const fetchFiles = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:5001/api/files');
            if (!response.ok) {
                throw new Error('Failed to fetch files');
            }
            const data = await response.json();
            setFiles(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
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

    const copyShareLink = (fileId: string) => {
        const shareUrl = `${window.location.origin}/share/${fileId}`;
        navigator.clipboard.writeText(shareUrl).then(() => {
            alert('공유 링크가 클립보드에 복사되었습니다!');
        }).catch(() => {
            alert('링크 복사에 실패했습니다.');
        });
    };

    const deleteFile = async (fileId: string, fileName: string) => {
        if (!window.confirm(`"${fileName}" 파일을 삭제하시겠습니까?`)) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:5001/api/files/${fileId}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('파일 삭제에 실패했습니다.');
            }

            // Refresh the file list
            fetchFiles();
            alert('파일이 삭제되었습니다.');
        } catch (error) {
            console.error('Delete error:', error);
            alert('파일 삭제 중 오류가 발생했습니다.');
        }
    };

    if (loading) {
        return (
            <div className="file-repository">
                <div className="loading">파일 목록을 불러오는 중...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="file-repository">
                <div className="error">오류: {error}</div>
            </div>
        );
    }

    return (
        <div className="file-repository">
            <div className="file-repository-header">
                <h1>파일 저장소</h1>
                <Link to="/files/upload" className="upload-button">
                    파일 업로드
                </Link>
            </div>

            <div className="file-stats">
                <div className="stat-item">
                    <span className="stat-number">{files.length}</span>
                    <span className="stat-label">총 파일</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">
                        {files.reduce((total, file) => total + file.downloadCount, 0)}
                    </span>
                    <span className="stat-label">총 다운로드</span>
                </div>
            </div>

            {files.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">📁</div>
                    <h3>업로드된 파일이 없습니다</h3>
                    <p>첫 번째 파일을 업로드해보세요!</p>
                    <Link to="/files/upload" className="upload-link">
                        파일 업로드하기
                    </Link>
                </div>
            ) : (
                <div className="file-list">
                    {files.map((file) => (
                        <div key={file.id} className="file-card">
                            <div className="file-info">
                                <div className="file-icon">📄</div>
                                <div className="file-details">
                                    <h3 className="file-title">{file.title}</h3>
                                    <p className="file-description">{file.description}</p>
                                    <div className="file-meta">
                                        <span className="file-name">{file.originalName}</span>
                                        <span className="file-size">{formatFileSize(file.size)}</span>
                                        <span className="file-date">{formatDate(file.uploadDate)}</span>
                                        <span className="file-downloads">다운로드: {file.downloadCount}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="file-actions">
                                <Link to={`/files/${file.id}`} className="action-button detail">
                                    상세보기
                                </Link>
                                <a
                                    href={`http://localhost:5001/api/files/${file.id}/download`}
                                    className="action-button download"
                                    download
                                >
                                    다운로드
                                </a>
                                <button
                                    onClick={() => copyShareLink(file.id)}
                                    className="action-button share"
                                >
                                    공유
                                </button>
                                <button
                                    onClick={() => deleteFile(file.id, file.title)}
                                    className="action-button delete"
                                >
                                    삭제
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FileRepository;
