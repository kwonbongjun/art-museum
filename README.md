# Art Museum Project

## 프로젝트 소개

3D 모델을 전시한 인터랙티브 가상 박물관입니다. 사용자는 3D 공간에서 전시된 작품들을 자유롭게 탐색하고, 작품을 클릭하여 AI가 생성한 상세한 작품 설명을 확인할 수 있습니다.

## 주요 기능

### 🏛️ 3D 가상 박물관
- react-three-fiber를 사용한 몰입감 있는 3D 환경
- 실시간 3D 모델 렌더링 및 인터랙션
- 부드러운 카메라 이동과 오브젝트 선택 시스템

### 🎨 인터랙티브 작품 감상
- 3D 모델 클릭 시 카메라가 자동으로 작품 앞으로 이동
- Raycasting을 통한 정확한 오브젝트 선택
- 선택된 작품 하이라이트 효과

### 🤖 AI 기반 작품 설명
- HuggingFace API를 활용한 실시간 텍스트 생성
- 각 작품에 대한 AI가 생성한 상세한 설명 제공
- CORS 문제 해결을 위한 서버사이드 API 프록시

### 🎮 3D 모델 생성 (실험적)
- 텍스트 프롬프트 또는 이미지 업로드를 통한 3D 모델 생성
- HuggingFace의 3D 생성 모델 통합
- 생성된 모델의 실시간 박물관 배치

## 기술 스택

- Next.js (App Router)
- react-three-fiber (r3f)
- Tailwind CSS
- Zustand
- Hugging Face API

## 프로젝트 구조

```
src/
├── app/
│   ├── api/              # Next.js API Routes
│   │   ├── generate-text/    # AI 텍스트 생성 API
│   │   └── generate-3d/      # 3D 모델 생성 API
│   ├── globals.css       # 전역 스타일
│   ├── layout.tsx        # 루트 레이아웃
│   └── page.tsx          # 메인 페이지
├── components/
│   ├── MuseumScene.tsx   # 3D 박물관 씬 컴포넌트
│   └── ModelGenerator.tsx # 3D 모델 생성 UI
├── hooks/
│   └── useMuseumStore.ts # Zustand 상태 관리
├── lib/
│   └── huggingface.ts    # HuggingFace API 클라이언트
├── types/
│   └── 3d-generation.ts  # 3D 생성 관련 타입 정의
└── styles/               # 커스텀 스타일

public/
└── assets/               # 3D 모델 파일 (.glb)
    ├── Cow.glb
    └── Elephant.glb
```

## 기여하기

1. 이 저장소를 포크하세요
2. 새로운 기능 브랜치를 생성하세요 (`git checkout -b feature/amazing-feature`)
3. 변경사항을 커밋하세요 (`git commit -m 'Add some amazing feature'`)
4. 브랜치에 푸시하세요 (`git push origin feature/amazing-feature`)
5. Pull Request를 생성하세요

## 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 문제 해결

### CORS 에러가 발생하는 경우
- 환경 변수가 올바르게 설정되었는지 확인
- 개발 서버를 재시작해보세요

### 3D 모델이 로드되지 않는 경우
- `public/assets/` 폴더에 .glb 파일이 있는지 확인
- 브라우저 콘솔에서 에러 메시지 확인

### AI 텍스트 생성이 작동하지 않는 경우
- HuggingFace API 키가 유효한지 확인
- 네트워크 연결 상태 확인

## 환경 변수

프로젝트를 실행하기 전에 `.env.local` 파일을 루트 디렉토리에 생성하고 다음 환경 변수들을 설정하세요:

```env
# HuggingFace API 키 (서버사이드용)
HF_API_KEY=your_huggingface_api_key

# HuggingFace API 키 (클라이언트사이드용 - 선택사항)
NEXT_PUBLIC_HF_API_KEY=your_huggingface_api_key
```

### HuggingFace API 키 발급 방법
1. [HuggingFace](https://huggingface.co/) 회원가입
2. Settings > Access Tokens에서 새 토큰 생성
3. 사용하고자 하는 모델에 대한 접근 권한 확인

## 시작 방법

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
`.env.local` 파일을 생성하고 HuggingFace API 키를 설정하세요.

### 3. 개발 서버 실행
```bash
npm run dev
```

### 4. 브라우저에서 확인
`http://localhost:3000`에서 3D 박물관을 체험할 수 있습니다.

## 사용법

### 🎯 기본 조작
- **마우스 드래그**: 카메라 회전
- **마우스 휠**: 줌 인/아웃
- **작품 클릭**: 작품 선택 및 카메라 이동

### 🤖 AI 작품 설명 보기
1. 원하는 3D 작품을 클릭
2. 카메라가 자동으로 작품 앞으로 이동
3. 화면 우측에 "AI로 작품 설명 생성" 버튼 클릭
4. AI가 생성한 작품 설명 확인

### 🎨 3D 모델 생성 (실험적)
1. "3D 모델 생성" 버튼 클릭
2. 텍스트 프롬프트 입력 또는 이미지 업로드
3. "생성하기" 버튼 클릭
4. 생성된 모델이 박물관에 자동 배치

## 프로젝트 구조
