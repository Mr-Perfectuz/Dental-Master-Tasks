import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FileUpload.css';

const FileUpload: React.FC = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState<File | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            if (selectedFile.type === 'application/pdf') {
                setFile(selectedFile);
                setError(null);
            } else {
                setError('PDF 파일만 업로드 가능합니다.');
                setFile(null);
            }
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            if (droppedFile.type === 'application/pdf') {
                setFile(droppedFile);
                setError(null);
            } else {
                setError('PDF 파일만 업로드 가능합니다.');
                setFile(null);
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!file) {
            setError('파일을 선택해주세요.');
            return;
        }

        if (!title.trim()) {
            setError('제목을 입력해주세요.');
            return;
        }

        if (!description.trim()) {
            setError('설명을 입력해주세요.');
            return;
        }

        setUploading(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('title', title.trim());
            formData.append('description', description.trim());

            const response = await fetch('http://localhost:5001/api/files/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || '업로드에 실패했습니다.');
            }

            const result = await response.json();
            alert('파일이 성공적으로 업로드되었습니다!');
            navigate('/files');
        } catch (err) {
            setError(err instanceof Error ? err.message : '업로드 중 오류가 발생했습니다.');
        } finally {
            setUploading(false);
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <div className="file-upload">
            <div className="upload-container">
                <h1>파일 업로드</h1>

                <form onSubmit={handleSubmit} className="upload-form">
                    <div className="form-group">
                        <label htmlFor="title">제목 *</label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="파일 제목을 입력하세요"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">설명 *</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="파일에 대한 설명을 입력하세요"
                            rows={4}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>파일 선택 *</label>
                        <div
                            className={`file-drop-zone ${dragActive ? 'drag-active' : ''} ${file ? 'has-file' : ''}`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileChange}
                                className="file-input"
                                id="file-input"
                            />
                            <label htmlFor="file-input" className="file-label">
                                {file ? (
                                    <div className="file-selected">
                                        <div className="file-icon">📄</div>
                                        <div className="file-info">
                                            <div className="file-name">{file.name}</div>
                                            <div className="file-size">{formatFileSize(file.size)}</div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="file-placeholder">
                                        <div className="upload-icon">📁</div>
                                        <p>PDF 파일을 드래그하거나 클릭하여 선택하세요</p>
                                        <span className="file-type">PDF 파일만 지원됩니다</span>
                                    </div>
                                )}
                            </label>
                        </div>
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <div className="form-actions">
                        <button
                            type="button"
                            onClick={() => navigate('/files')}
                            className="cancel-button"
                            disabled={uploading}
                        >
                            취소
                        </button>
                        <button
                            type="submit"
                            className="upload-submit-button"
                            disabled={uploading || !file || !title.trim() || !description.trim()}
                        >
                            {uploading ? '업로드 중...' : '업로드'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FileUpload;
