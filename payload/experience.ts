import { IExperience } from '../component/experience/IExperience';

const experience: IExperience.Payload = {
  disable: false,
  disableTotalPeriod: false,
  list: [
    {
      title: '네이버랩스 (NAVER LABS)',
      positions: [
        {
          title: '3D Vision Research Engineer (Intern)',
          startedAt: '2026-04',
          endedAt: '2026-10',
          durationMonths: 6,
          includeInTotal: false,
          descriptions: [
            '**실내 도면 생성 자동화를 위한 Vision 모델 설계·학습** 및 추론 파이프라인 개발 (Room mAP50-95 0.88 / Door F1-score 0.96)',
            'GT가 없는 실내 공간 데이터의 **Training-free 3D Mesh Refinement** 파이프라인 개발',
            'Semantic Texture Baking 및 재질 교체 시뮬레이션 뷰어 개발',
          ],
        },
      ],
    },
    {
      title: '자이언트스텝 (GIANTSTEP)',
      positions: [
        {
          title: 'AI Research Engineer',
          startedAt: '2025-07',
          endedAt: '2026-03',
          descriptions: [
            '**자연어 기반 비디오·3D 에셋 검색 플랫폼**의 AI 파이프라인 및 추론 API 개발, **사내 서비스 배포** (Top-1 Accuracy 87.21%)',
            'Generative AI 기반 **Agentic 3D Scene Generation PoC 개발 및 실제 업무 도입**',
            '사내 AI모델 활용을 위한 Playground 서비스 개발: 실무 페인포인트의 AI해결 가능성 검증(PoC), 최적 오픈소스 선정 및 API화',
            '매달 논문 리뷰 및 AI 뉴스레터 작성을 통한 최신 기술 현황 공유',
          ],
        },
      ],
    },
    {
      title: '삼성 메디슨',
      positions: [
        {
          title: 'Vision Engineer (Intern)',
          startedAt: '2022-01',
          endedAt: '2022-06',
          includeInTotal: false,
          descriptions: [
            '**초음파 의료기기 불량 검출** AI 개발 및 검증 (정확도 약 60% → 90% 이상 개선)',
            '최신 연구 트렌드 분석을 위한 논문 리뷰 및 내부 세미나 진행',
          ],
        },
      ],
    },
  ],
};

export default experience;
