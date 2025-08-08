import { Lecture } from '../types';

export const mockLectures: Lecture[] = [
    {
        id: '1',
        title: '치과 임플란트 기초 강의',
        instructor: '김치과',
        date: new Date('2025-08-08'),
        startTime: '09:00',
        endTime: '11:00',
        description: '치과 임플란트의 기본 원리와 수술 기법에 대해 심도 있게 학습합니다. 본 강의에서는 임플란트 식립의 단계별 과정, 골유도재생술(GBR), 상악동 거상술, 즉시 임플란트 식립 등 다양한 임플란트 수술 기법을 다룹니다. 또한 임플란트 성공률을 높이기 위한 진단 방법, 치료 계획 수립, 그리고 수술 후 관리 방법까지 포괄적으로 학습할 수 있습니다. 실제 임상 사례를 통한 실무 중심의 교육이 이루어집니다.',
        materials: [
            {
                id: '1',
                name: '임플란트 기초 강의자료.pdf',
                type: 'pdf',
                url: '/materials/implant-basics.pdf',
                size: '3.2MB'
            },
            {
                id: '2',
                name: '임플란트 수술 동영상',
                type: 'video',
                url: '/materials/implant-surgery.mp4',
                size: '45.8MB'
            }
        ],
        category: '임플란트',
        room: 'A101',
        maxParticipants: 25,
        currentParticipants: 20
    },
    {
        id: '2',
        title: '치과 보철학 심화 과정',
        instructor: '이보철',
        date: new Date('2025-08-09'),
        startTime: '14:00',
        endTime: '16:00',
        description: '치과 보철의 고급 기법과 최신 트렌드를 심화 학습합니다. 본 강의에서는 디지털 보철과 CAD/CAM 시스템의 활용법, 컴퓨터 보조 설계 및 제작(CAD/CAM) 기술, 3D 프린팅을 활용한 보철물 제작, 그리고 디지털 임프레션 시스템의 활용법을 다룹니다. 또한 다양한 보철물의 설계 원리, 재료 선택, 그리고 최신 디지털 기술을 활용한 정밀한 보철물 제작 과정을 실습을 통해 학습할 수 있습니다. 임상에서 바로 적용 가능한 실무 중심의 교육이 제공됩니다.',
        materials: [
            {
                id: '3',
                name: '보철학 심화 강의자료.pdf',
                type: 'pdf',
                url: '/materials/prosthodontics-advanced.pdf',
                size: '4.1MB'
            },
            {
                id: '4',
                name: 'CAD/CAM 시스템 가이드',
                type: 'document',
                url: '/materials/cad-cam-guide.pdf',
                size: '2.8MB'
            }
        ],
        category: '보철',
        room: 'B203',
        maxParticipants: 20,
        currentParticipants: 18
    },
    {
        id: '3',
        title: '소아치과 치료 기법',
        instructor: '박소아',
        date: new Date('2025-08-10'),
        startTime: '10:00',
        endTime: '12:00',
        description: '소아치과에서의 특별한 치료 기법과 환자 관리 방법을 체계적으로 학습합니다. 본 강의에서는 소아 환자의 발달 단계별 특성 이해, 행동 관리 기법, 소아 전용 마취 기법, 그리고 소아 치과 치료의 특수성을 다룹니다. 또한 예방 치학의 중요성, 불소 도포, 치아 홈 메우기(실런트), 그리고 소아 교정의 기초 지식까지 포괄적으로 학습할 수 있습니다. 아이들의 심리적 안정을 위한 접근법과 부모 상담 기법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 이루어집니다.',
        materials: [
            {
                id: '5',
                name: '소아치과 치료 매뉴얼.pdf',
                type: 'pdf',
                url: '/materials/pediatric-dentistry.pdf',
                size: '3.5MB'
            },
            {
                id: '6',
                name: '소아 환자 관리 가이드',
                type: 'document',
                url: '/materials/pediatric-care.pdf',
                size: '1.9MB'
            }
        ],
        category: '소아치과',
        room: 'C305',
        maxParticipants: 30,
        currentParticipants: 25
    },
    {
        id: '4',
        title: '치주과 수술 기법',
        instructor: '최치주',
        date: new Date('2025-08-11'),
        startTime: '13:00',
        endTime: '15:00',
        description: '치주질환의 진단과 치료 기법을 심화 학습합니다. 본 강의에서는 치주질환의 분류와 진단 방법, 치주 탐침 검사, 방사선 검사, 그리고 치주 치료의 기본 원리를 다룹니다. 또한 치석 제거술, 치근면 활택술, 치주 수술의 다양한 기법(피판 수술, 골이식술, 치주 조직 재생술), 그리고 최신 레이저 치료 기법까지 포괄적으로 학습할 수 있습니다. 치주 치료 후 관리와 예방법, 그리고 임플란트 주변염의 치료 방법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 제공됩니다.',
        materials: [
            {
                id: '7',
                name: '치주과 수술 가이드.pdf',
                type: 'pdf',
                url: '/materials/periodontics-surgery.pdf',
                size: '5.2MB'
            }
        ],
        category: '치주과',
        room: 'A101',
        maxParticipants: 22,
        currentParticipants: 18
    },
    {
        id: '5',
        title: '구강악안면외과 기초',
        instructor: '정악안',
        date: new Date('2025-08-12'),
        startTime: '15:00',
        endTime: '17:00',
        description: '구강악안면외과의 기본 원리와 수술 기법을 체계적으로 학습합니다. 본 강의에서는 구강악안면외과의 진단 방법, 수술 전 평가, 그리고 다양한 수술 기법을 다룹니다. 사랑니 발치의 적응증과 금기증, 복잡한 발치 케이스의 처리 방법, 그리고 악골 골절의 진단과 치료 방법까지 포괄적으로 학습할 수 있습니다. 또한 구강 내 종양의 진단과 치료, 악안면 기형의 수술적 교정, 그리고 최신 수술 기법과 장비의 활용법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 이루어집니다.',
        materials: [
            {
                id: '8',
                name: '악안면외과 기초 강의자료.pdf',
                type: 'pdf',
                url: '/materials/oral-surgery-basics.pdf',
                size: '4.8MB'
            },
            {
                id: '9',
                name: '사랑니 발치 동영상',
                type: 'video',
                url: '/materials/wisdom-tooth-extraction.mp4',
                size: '38.5MB'
            }
        ],
        category: '악안면외과',
        room: 'B203',
        maxParticipants: 28,
        currentParticipants: 24
    },
    {
        id: '6',
        title: '치과 방사선학',
        instructor: '한방사',
        date: new Date('2025-08-13'),
        startTime: '09:00',
        endTime: '11:00',
        description: '치과 방사선 촬영 기법과 판독법을 심화 학습합니다. 본 강의에서는 치과 방사선의 기본 원리, 방사선 안전 관리, 그리고 다양한 방사선 촬영 기법을 다룹니다. 파노라마 촬영, 치근단 촬영, 교합면 촬영의 적응증과 촬영 기법, 그리고 최신 CBCT(원추형 빔 CT)의 활용법과 판독 기법까지 포괄적으로 학습할 수 있습니다. 또한 방사선 판독의 기본 원리, 병변의 진단 방법, 그리고 방사선 안전 관리 지침도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 제공됩니다.',
        materials: [
            {
                id: '10',
                name: '치과 방사선학 강의자료.pdf',
                type: 'pdf',
                url: '/materials/dental-radiology.pdf',
                size: '6.1MB'
            },
            {
                id: '11',
                name: 'CBCT 판독 가이드',
                type: 'document',
                url: '/materials/cbct-guide.pdf',
                size: '3.3MB'
            }
        ],
        category: '방사선학',
        room: 'D401',
        maxParticipants: 35,
        currentParticipants: 30
    },
    {
        id: '7',
        title: '치과 마취학',
        instructor: '조마취',
        date: new Date('2025-08-14'),
        startTime: '14:00',
        endTime: '16:00',
        description: '치과에서 사용되는 다양한 마취 기법을 체계적으로 학습합니다. 본 강의에서는 치과 마취의 기본 원리, 국소마취와 전신마취의 적응증과 금기증, 그리고 다양한 마취 기법을 다룹니다. 국소마취제의 종류와 특성, 마취 기법(침윤마취, 차단마취), 그리고 전신마취의 적응증과 주의사항까지 포괄적으로 학습할 수 있습니다. 또한 소아 마취의 특수성, 고위험 환자의 마취 관리, 그리고 마취 후 합병증의 예방과 처치 방법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 이루어집니다.',
        materials: [
            {
                id: '12',
                name: '치과 마취학 매뉴얼.pdf',
                type: 'pdf',
                url: '/materials/dental-anesthesia.pdf',
                size: '4.5MB'
            }
        ],
        category: '마취학',
        room: 'A101',
        maxParticipants: 25,
        currentParticipants: 22
    },
    {
        id: '8',
        title: '치과 보존학 심화',
        instructor: '김보존',
        date: new Date('2025-08-15'),
        startTime: '10:00',
        endTime: '12:00',
        description: '치과 보존학의 고급 기법과 최신 트렌드를 심화 학습합니다. 본 강의에서는 치과 보존학의 기본 원리, 레진 보철의 다양한 기법, 그리고 인레이/온레이의 설계와 제작 방법을 다룹니다. 또한 컴포지트 레진의 종류와 특성, 접착 시스템의 활용법, 그리고 최신 디지털 기술을 활용한 보존 치료까지 포괄적으로 학습할 수 있습니다. 미세한 치아 구조의 보존, 심미적 보존 치료, 그리고 보존 치료 후 관리 방법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 제공됩니다.',
        materials: [
            {
                id: '13',
                name: '보존학 심화 강의자료.pdf',
                type: 'pdf',
                url: '/materials/conservative-dentistry.pdf',
                size: '4.2MB'
            },
            {
                id: '14',
                name: '레진 보철 실습 가이드',
                type: 'document',
                url: '/materials/resin-restoration.pdf',
                size: '2.1MB'
            }
        ],
        category: '보존학',
        room: 'C305',
        maxParticipants: 18,
        currentParticipants: 15
    },
    {
        id: '9',
        title: '치과 교정학 기초',
        instructor: '이교정',
        date: new Date('2025-08-08'),
        startTime: '14:00',
        endTime: '16:00',
        description: '치과 교정의 기본 원리와 진단 방법을 체계적으로 학습합니다. 본 강의에서는 교정학의 기본 원리, 악안면 성장 발달, 그리고 교정 진단의 기본 방법을 다룹니다. 또한 다양한 교정 장치의 종류와 특성, 교정 치료의 적응증과 금기증, 그리고 교정 치료 계획의 수립 방법까지 포괄적으로 학습할 수 있습니다. 성장기 교정, 성인 교정, 그리고 최신 교정 기법(투명 교정, 디지털 교정)의 활용법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 이루어집니다.',
        materials: [
            {
                id: '15',
                name: '교정학 기초 강의자료.pdf',
                type: 'pdf',
                url: '/materials/orthodontics-basics.pdf',
                size: '5.5MB'
            }
        ],
        category: '교정학',
        room: 'B203',
        maxParticipants: 30,
        currentParticipants: 28
    },
    {
        id: '10',
        title: '치과 진단학',
        instructor: '박진단',
        date: new Date('2025-08-09'),
        startTime: '09:00',
        endTime: '11:00',
        description: '치과 진단의 기본 원리와 방법론을 심화 학습합니다. 본 강의에서는 치과 진단의 기본 원리, 환자 문진의 체계적 방법, 그리고 다양한 검사 기법을 다룹니다. 또한 치과 검사의 기본 순서, 방사선 검사의 해석, 그리고 진단의 기본 원리까지 포괄적으로 학습할 수 있습니다. 또한 구강 내 검사, 치주 검사, 그리고 다양한 진단 도구의 활용법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 제공됩니다.',
        materials: [
            {
                id: '16',
                name: '진단학 매뉴얼.pdf',
                type: 'pdf',
                url: '/materials/dental-diagnosis.pdf',
                size: '3.8MB'
            }
        ],
        category: '진단학',
        room: 'A101',
        maxParticipants: 25,
        currentParticipants: 20
    },
    {
        id: '11',
        title: '치과 응급처치',
        instructor: '최응급',
        date: new Date('2025-08-10'),
        startTime: '15:00',
        endTime: '17:00',
        description: '치과 응급 상황에서의 처치 방법을 체계적으로 학습합니다. 본 강의에서는 치과 응급의 분류와 대응 원리, 출혈의 응급 처치, 통증의 긴급 완화 방법, 그리고 감염의 응급 처치를 다룹니다. 또한 치과 외상의 응급 처치, 알레르기 반응의 대응, 그리고 심폐소생술의 기본 원리까지 포괄적으로 학습할 수 있습니다. 또한 응급 약물의 사용법, 응급 장비의 활용법, 그리고 응급 상황에서의 의사소통 기법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 이루어집니다.',
        materials: [
            {
                id: '17',
                name: '응급처치 가이드.pdf',
                type: 'pdf',
                url: '/materials/emergency-treatment.pdf',
                size: '4.0MB'
            },
            {
                id: '18',
                name: '응급처치 동영상',
                type: 'video',
                url: '/materials/emergency-video.mp4',
                size: '52.3MB'
            }
        ],
        category: '응급처치',
        room: 'D401',
        maxParticipants: 20,
        currentParticipants: 18
    },
    {
        id: '12',
        title: '치과 감염관리',
        instructor: '한감염',
        date: new Date('2025-08-11'),
        startTime: '10:00',
        endTime: '12:00',
        description: '치과에서의 감염 관리와 예방법을 체계적으로 학습합니다. 본 강의에서는 치과 감염 관리의 기본 원리, 소독과 멸균의 차이점, 그리고 다양한 소독 멸균 기법을 다룹니다. 또한 개인보호장비의 올바른 사용법, 치과 기구의 소독 멸균 과정, 그리고 감염 관리의 기본 원리까지 포괄적으로 학습할 수 있습니다. 또한 혈액 매개 감염의 예방, 공기 매개 감염의 예방, 그리고 감염 관리의 모니터링 방법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 제공됩니다.',
        materials: [
            {
                id: '19',
                name: '감염관리 매뉴얼.pdf',
                type: 'pdf',
                url: '/materials/infection-control.pdf',
                size: '3.6MB'
            }
        ],
        category: '감염관리',
        room: 'C305',
        maxParticipants: 35,
        currentParticipants: 32
    },
    {
        id: '13',
        title: '치과 영상학',
        instructor: '정영상',
        date: new Date('2025-08-12'),
        startTime: '14:00',
        endTime: '16:00',
        description: '치과 영상 촬영 기법과 판독법을 심화 학습합니다. 본 강의에서는 치과 영상의 기본 원리, 다양한 영상 촬영 기법, 그리고 영상 판독의 기본 방법을 다룹니다. 또한 디지털 영상의 특성, 영상 처리 기법, 그리고 최신 영상 기술의 활용법까지 포괄적으로 학습할 수 있습니다. 또한 영상의 품질 관리, 영상 판독의 정확도 향상 방법, 그리고 영상 자료의 관리 방법도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 이루어집니다.',
        materials: [
            {
                id: '20',
                name: '영상학 강의자료.pdf',
                type: 'pdf',
                url: '/materials/dental-imaging.pdf',
                size: '4.7MB'
            }
        ],
        category: '영상학',
        room: 'B203',
        maxParticipants: 28,
        currentParticipants: 25
    },
    {
        id: '14',
        title: '치과 약물학',
        instructor: '김약물',
        date: new Date('2025-08-13'),
        startTime: '09:00',
        endTime: '11:00',
        description: '치과에서 사용되는 약물의 특성과 사용법을 체계적으로 학습합니다. 본 강의에서는 치과 약물학의 기본 원리, 항생제의 종류와 특성, 그리고 진통제의 적절한 사용법을 다룹니다. 또한 항생제의 적응증과 금기증, 약물 상호작용, 그리고 약물 부작용의 예방과 처치 방법까지 포괄적으로 학습할 수 있습니다. 또한 소아 약물 사용의 특수성, 고령자 약물 사용의 주의사항, 그리고 약물 처방의 기본 원리도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 제공됩니다.',
        materials: [
            {
                id: '21',
                name: '약물학 가이드.pdf',
                type: 'pdf',
                url: '/materials/dental-pharmacology.pdf',
                size: '3.9MB'
            }
        ],
        category: '약물학',
        room: 'A101',
        maxParticipants: 30,
        currentParticipants: 27
    },
    {
        id: '15',
        title: '치과 생리학',
        instructor: '이생리',
        date: new Date('2025-08-14'),
        startTime: '15:00',
        endTime: '17:00',
        description: '치과 생리학의 기본 원리를 체계적으로 학습합니다. 본 강의에서는 치과 생리학의 기본 원리, 구강 조직의 생리적 특성, 그리고 치아와 치주 조직의 생리학적 특성을 다룹니다. 또한 타액의 생리학적 기능, 치아 발육의 생리학적 과정, 그리고 구강 내 미생물의 생리학적 특성까지 포괄적으로 학습할 수 있습니다. 또한 치아 감각의 생리학적 기전, 치주 조직의 생리학적 특성, 그리고 구강 내 환경의 생리학적 조절 기전도 함께 다뤄 실제 임상에서 활용할 수 있는 실무 중심의 교육이 이루어집니다.',
        materials: [
            {
                id: '22',
                name: '생리학 강의자료.pdf',
                type: 'pdf',
                url: '/materials/dental-physiology.pdf',
                size: '4.3MB'
            }
        ],
        category: '생리학',
        room: 'C305',
        maxParticipants: 25,
        currentParticipants: 22
    }
];
