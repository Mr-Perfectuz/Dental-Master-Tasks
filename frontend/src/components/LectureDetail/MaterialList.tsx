import React from 'react';
import { Material } from '../../types';
import './MaterialList.css';

interface MaterialListProps {
    materials: Material[];
    onMaterialClick: (url: string) => void;
}

const MaterialList: React.FC<MaterialListProps> = ({ materials, onMaterialClick }) => {
    const getMaterialIcon = (type: Material['type']) => {
        switch (type) {
            case 'pdf':
                return '📄';
            case 'video':
                return '🎥';
            case 'link':
                return '🔗';
            case 'document':
                return '📁';
            default:
                return '📄';
        }
    };

    const getMaterialTypeText = (type: Material['type']) => {
        switch (type) {
            case 'pdf':
                return 'PDF';
            case 'video':
                return '비디오';
            case 'link':
                return '링크';
            case 'document':
                return '문서';
            default:
                return '파일';
        }
    };

    if (materials.length === 0) {
        return (
            <div className="materials-empty">
                <p>등록된 강의 자료가 없습니다.</p>
            </div>
        );
    }

    return (
        <div className="material-list">
            {materials.map(material => (
                <div
                    key={material.id}
                    className="material-item"
                    onClick={() => onMaterialClick(material.url)}
                >
                    <div className="material-icon">
                        {getMaterialIcon(material.type)}
                    </div>

                    <div className="material-info">
                        <div className="material-name">
                            {material.name}
                        </div>
                        <div className="material-meta">
                            <span className="material-type">
                                {getMaterialTypeText(material.type)}
                            </span>
                            {material.size && (
                                <span className="material-size">
                                    {material.size}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="material-action">
                        <span className="download-icon">⬇</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MaterialList;
