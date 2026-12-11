import { IProject } from '../component/project/IProject';

const WHERE = {
  GS: '자이언트스텝 / AI Research Engineer',
  NVL: '네이버랩스 / 3D Vision Research Engineer (Intern)',
  SM: '삼성메디슨 / Vision Engineer (Intern)',
  MMC: '한림대학교 MMC Lab Graduate Researcher',
  preMMC: '한림대학교 MMC Lab Bachelor Course',
};

const project: IProject.Payload = {
  disable: false,
  showMoreCount: 3,
  list: [
    {
      title: '실내 3D Mesh Refinement 및 인테리어 시뮬레이션 개발',
      startedAt: '2026-07',
      endedAt: '2026-10',
      contribution: '기여도: 100%',
      skillKeywords: ['PyTorch', 'Hugging Face', 'GenRecon', 'Docker Compose', 'MVS-Texturing'],
      where: WHERE.NVL,
      descriptions: [
        {
          content:
            '실내 3D Mesh의 품질 개선 및 영역별 재질 교체를 지원하는 3D 에셋 생성·시뮬레이션 데모 개발',
          descriptions: [
            { content: 'GT가 없는 환경에서 Training-free 방식의 Mesh Refinement 설계' },
            { content: 'Semantic Texture Baking 및 PBR 생성 API 연동 시뮬레이션 뷰어 개발' },
          ],
        },
        {
          content: '인테리어 시뮬레이션 고도화를 위한 파이프라인 기반 구축',
        },
      ],
    },
    {
      title: '3D Mesh 기반 도면 생성 자동화 개발',
      startedAt: '2026-04',
      endedAt: '2026-06',
      contribution: '기여도: 100%',
      skillKeywords: ['PyTorch', 'YOLO', 'Transformer', 'Shapely', 'Docker'],
      where: WHERE.NVL,
      descriptions: [
        {
          content: '3D 스캔 데이터로부터 실내 평면 도면을 자동 생성하는 파이프라인을 설계·개발',
          descriptions: [
            { content: 'Density Map기반 BEV 회전 정렬 모델 개발 (MAE 0.55°)' },
            {
              content:
                'YOLO Segmentation + Transformer Refinement기반 Room Polygon Prediction 및 Door Prediction 모델 개발 (mAP50-95 0.88 / F1 0.96)',
            },
            { content: '기존 편집 툴 호환 포맷 및 Docker 기반 단일 명령 실행 환경 구축' },
          ],
        },
        {
          content: '건당 **14분의 수작업 작도를 2–3초로 단축**해 워크플로우를 검수 중심으로 전환',
        },
      ],
    },
    {
      title: 'Agentic 3D Scene Generation 개발',
      startedAt: '2025-11',
      endedAt: '2026-02',
      contribution: '기여도: 90%',
      skillKeywords: ['Claude', 'MCP', 'Blender Python API', 'SAM3D', 'SAM3'],
      where: WHERE.GS,
      descriptions: [
        {
          content:
            '반복적인 Scene 구성 업무 자동화를 위한 Agentic 3D Scene Generation 시스템 개발 전담',
          descriptions: [
            { content: 'LLM 기반 Scene Planning 및 Multi-module Orchestration 구조 설계' },
            { content: 'MCP 기반 Tool Calling 및 Blender 연동을 위한 Custom Add-on 개발' },
            { content: 'Object Detection/Generation 모듈 구현 및 AI 파이프라인 통합' },
          ],
        },
        {
          content: '기존 수 시간 소요되던 작업을 사용자 상호작용 시간을 포함해 **10분 내로 단축**',
        },
        {
          content: 'Blender 기반 자동 Scene 생성 PoC 구현 및 실무 적용',
        },
      ],
    },
    {
      title: '사내 에셋 검색 플랫폼 개발',
      startedAt: '2025-08',
      endedAt: '2026-01',
      contribution: '기여도: 60%',
      skillKeywords: ['JAX/Flax', 'FastAPI', 'VideoPrism', 'PySceneDetect', 'FFmpeg', 'Docker'],
      where: WHERE.GS,
      descriptions: [
        {
          content: ' 자연어 기반 비디오·3D 에셋 검색 플랫폼의 AI 파트 설계 및 개발 전담',
          descriptions: [
            { content: 'JAX 기반 임베딩 추론을 활용한 비디오 처리 파이프라인 개발' },
            { content: '다중 시점 렌더링 기반 3D 에셋 이미지 생성·임베딩 파이프라인 개발' },
            { content: '비디오·3D 에셋 및 텍스트 인코더의 임베딩 추론 API 개발·백엔드 연동' },
          ],
        },
        {
          content: '테스트 데이터 기준 **Top-1 Accuracy 87.21%, Top-5 Accuracy 98.84% 달성**',
        },
        {
          content: '실제 서비스 환경에서 **1초 이내 검색 응답** 구현 및 사내 웹 서비스 배포·운영',
        },
      ],
    },
    {
      title: '사내 Playground 서비스 개발',
      startedAt: '2025-07',
      endedAt: '2026-02',
      contribution: '기여도: 30%',
      skillKeywords: ['PyTorch', 'FastAPI', 'Gradio', 'Docker'],
      where: WHERE.GS,
      descriptions: [
        {
          content: '현업 부서의 업무 효율화를 위한 AI Playground 서비스 개발',
          descriptions: [
            { content: '현업 인터뷰를 통한 요구사항 정의 및 AI 적용 가능성 검증' },
            { content: 'Generative AI 오픈소스 모델 조사 및 PoC 수행' },
          ],
        },
        {
          content: 'FastAPI 기반 **AI 추론 API 3종 및 데모 서비스** 구현',
        },
        {
          content: '최신 AI 기술 현황을 공유하는 사내 뉴스레터 정기 발행',
        },
      ],
    },
    {
      title: 'NeRF가 유발하는 모달리티 변환에 강인한 워터마킹 연구',
      startedAt: '2023-08',
      endedAt: '2025-11',
      contribution: '기여도: 80%',
      skillKeywords: ['PyTorch', 'PyTorch3D', 'NeRF', 'MeshLab'],
      where: WHERE.MMC,
      descriptions: [
        {
          content: 'NeRF 기반 모달리티 변환 환경에서 강인한 3D 워터마킹 모델 설계·개발',
          descriptions: [
            {
              content:
                '3D Texture, Rendering Image, NeRF Output 간 모달리티 차이를 고려한 워터마킹 삽입·추출 구조 설계',
            },
            {
              content:
                'NeRF 학습 및 렌더링 과정에서 발생하는 모달리티 변환에도 강인한 독립 Decoder 기반 워터마킹 모델 개발',
            },
            { content: '워터마크 추출 성능 및 이미지 품질 Trade-off 분석' },
          ],
        },
        {
          content:
            'ACM Transactions on Multimedia Computing, Communications and Applications(TOMM)[Q1, JCR 7%] 논문 게재',
        },
      ],
    },
    {
      title: 'Diffusion inpainting 검출 모델 연구',
      startedAt: '2022-12',
      endedAt: '2024-06',
      contribution: '기여도: 70%',
      skillKeywords: ['PyTorch', 'Diffusion Models', 'Transformer', 'U-Net', 'FFT', 'Docker'],
      where: WHERE.MMC,
      descriptions: [
        {
          content:
            'Diffusion Inpainting으로 생성된 이미지 조작 영역을 픽셀 단위로 탐지하는 Localization 모델 개발',
          descriptions: [
            { content: 'COCO 기반 약 3만 장 규모의 Diffusion Inpainting 조작 데이터셋 구축' },
            {
              content:
                'Frequency Feature 기반 Inter-Intra Similarity 모듈을 설계하여 조작 영역 탐지 성능 개선',
            },
          ],
        },
        {
          content: 'Image and Vision Computing [Q1, JCR 18.1%] 논문 게재',
        },
      ],
    },
    {
      title: '3차원 홀로그래피와 딥러닝을 이용한 췌장암 진단 기술 개발',
      startedAt: '2022-08',
      endedAt: '2024-02',
      contribution: '기여도: 40%',
      skillKeywords: ['PyTorch', 'CNN'],
      where: WHERE.MMC,
      descriptions: [
        {
          content:
            '홀로그래피 영상과 정형 데이터를 활용한 췌장암 진단 Multimodal Multitask 모델 설계·개발',
          descriptions: [
            { content: '홀로그래피 영상 전처리 및 정형 데이터 통합' },
            { content: '세포주 분류와 암 분류를 동시에 수행하는 Multitask Learning 적용' },
          ],
        },
        {
          content: 'Computer Methods and Programs in Biomedicine [SCIE, JCR 13.6%] 논문 게재',
        },
      ],
    },
    {
      title: '초음파기기 불량품 진단 모델 개발',
      startedAt: '2022-02',
      endedAt: '2022-06',
      contribution: '기여도: 100%',
      skillKeywords: ['Caffe', 'DIGITS', 'CNN'],
      where: WHERE.SM,
      descriptions: [
        {
          content: '초음파 의료기기 불량 진단을 위한 CNN 기반 다중 분류 모델 설계·개발',
          descriptions: [
            { content: '라벨링 기준 표준화 및 데이터 재수집·정제' },
            { content: 'CNN 기반 2단계 계층적 분류 구조 적용' },
          ],
        },
        {
          content: '불량 검출 정확도를 약 **60%에서 90% 이상으로 개선**',
        },
      ],
    },
  ],
};

export default project;
