# Cozy Desk Clock

Apple StandBy, Braun Clock, Muji에서 영감을 받은 데스크톱 시계 애플리케이션입니다.  
시계, 달력, 날씨, 인사말, 명언을 하나의 화면에 담아 하루 종일 켜 두기 좋은 위젯형 UI를 제공합니다.

**Repository:** [github.com/ronafa-debug/groom-260605-eletron-clock-and-calendar](https://github.com/ronafa-debug/groom-260605-eletron-clock-and-calendar)

---

## 주요 기능

| 기능 | 설명 |
|------|------|
| **아날로그 시계** | 시·분·초침, `requestAnimationFrame` 기반 부드러운 움직임 |
| **디지털 시계** | 12시간 / 24시간 형식, 초 표시 on/off |
| **월간 달력** | 현재 날짜 강조, 월 자동 변경 |
| **날씨 위젯** | OpenWeather API 연동 (키 없을 시 광주 샘플 데이터) |
| **인사말** | 시간대별 Good Morning / Afternoon / Evening |
| **오늘의 명언** | 날짜 기준 하루 1개 표시 |
| **설정** | 시계 형식, 다크/라이트 모드, 항상 위, 초 표시, 온도 단위 |
| **Electron** | frameless 창, F11 전체화면, 항상 위 옵션 |
| **Windows 배포** | portable `.exe` 빌드 지원 (`npm run build:win`) |

---

## 기술 스택

| 구분 | 기술 |
|------|------|
| Framework | Electron 37+ |
| Frontend | React 19, TypeScript, Vite |
| Build | electron-vite, electron-builder |
| Styling | Tailwind CSS 4 |
| State | Zustand (persist) |
| Date | dayjs |
| Weather | OpenWeather API, axios |

---

## 화면 레이아웃

기준 해상도 **1200×800**으로 설계되며, 창 크기에 따라 전체 UI가 비율을 유지하며 축소·확대됩니다.

```
┌──────────────────────────────────────────────┐
│  Cozy Desk Clock                    ⚙  ─  ✕  │
├──────────────────────────────────────────────┤
│                                              │
│   [아날로그 시계]          [월간 달력]        │
│   [디지털 시계]          SEPTEMBER           │
│   [인사말]                                   │
│                                              │
│   ─────────────────────────────────────      │
│   ☀️ 26°C · Gwangju, KR · Humidity 55%       │
│   ─────────────────────────────────────      │
│          "Be better than yesterday."         │
│                                              │
└──────────────────────────────────────────────┘
```

- **왼쪽**: 아날로그 시계, 디지털 시계, 시간대별 인사말
- **오른쪽**: 월간 달력
- **하단**: 날씨 정보 (한 줄), 오늘의 명언

---

## 프로젝트 구조

```
cozy-desk-clock/
├── electron/
│   ├── main.ts          # Electron 메인 프로세스
│   └── preload.ts       # IPC 브릿지
├── src/
│   ├── components/
│   │   ├── AnalogClock.tsx
│   │   ├── DigitalClock.tsx
│   │   ├── CalendarWidget.tsx
│   │   ├── WeatherWidget.tsx
│   │   ├── GreetingWidget.tsx
│   │   ├── QuoteWidget.tsx
│   │   └── SettingsModal.tsx
│   ├── pages/
│   │   └── HomePage.tsx
│   ├── hooks/
│   │   ├── useClock.ts
│   │   ├── useWeather.ts
│   │   ├── useTheme.ts
│   │   └── useViewportScale.ts
│   ├── store/
│   │   └── settingsStore.ts
│   └── utils/
│       ├── dateUtils.ts
│       ├── weatherUtils.ts
│       └── quoteUtils.ts
├── electron.vite.config.ts
├── electron-builder.yml
├── .env.example
└── package.json
```

---

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

> `postinstall` 스크립트가 Electron 바이너리를 자동 설치합니다.  
> 설치 후 `Electron uninstall` 오류가 발생하면 아래 명령을 실행하세요.
>
> ```bash
> node node_modules/electron/install.js
> ```

### 2. 환경 변수 설정 (선택)

```bash
cp .env.example .env
```

`.env` 파일에 OpenWeather API 키를 입력합니다.

```
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
```

API 키는 [OpenWeather](https://openweathermap.org/api)에서 무료로 발급할 수 있습니다.  
키가 없어도 **Gwangju, KR / 26°C** 샘플 데이터로 동작합니다.

### 3. 개발 / 빌드

```bash
# 개발 모드
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

### 4. Windows 실행 파일(.exe) 빌드

지인과 공유할 수 있는 portable `.exe` 파일을 생성합니다.

```bash
npm run build:win
```

빌드가 완료되면 `release/` 폴더에 아래 파일이 생성됩니다.

| 파일 | 설명 |
|------|------|
| `Cozy Desk Clock-1.0.0-portable.exe` | 설치 없이 바로 실행 가능한 portable 실행 파일 (~90MB) |
| `win-unpacked/` | 압축 해제된 앱 폴더 (개발·디버깅용) |

**공유 방법:** `Cozy Desk Clock-1.0.0-portable.exe` 파일만 전달하면 됩니다.  
받는 사람은 더블클릭으로 바로 실행할 수 있으며, 별도 설치가 필요 없습니다.

> Windows SmartScreen 경고가 표시될 수 있습니다. 코드 서명 인증서가 없는 앱에서 흔히 나타나는 메시지이며, **추가 정보 → 실행**을 선택하면 실행됩니다.

---

## 설정 옵션

| 옵션 | 설명 |
|------|------|
| Clock format | 12-hour / 24-hour |
| Dark mode | 다크 / 라이트 모드 전환 |
| Always on top | 창을 항상 최상단에 표시 |
| Show seconds | 아날로그·디지털 시계 초 표시 |
| Temperature unit | Celsius / Fahrenheit |

설정 값은 `localStorage`에 저장되어 앱 재시작 후에도 유지됩니다.

---

## 단축키

| 키 | 동작 |
|----|------|
| **F11** | 전체화면 토글 |

---

## 디자인

| 요소 | 색상 |
|------|------|
| Background (Dark) | `#111827` |
| Background (Light) | `#F3F4F6` |
| Primary Text | `#FFFFFF` / `#111827` |
| Secondary Text | `#9CA3AF` / `#6B7280` |
| Accent | `#EF4444` |

다크/라이트 모드는 CSS 변수(`data-theme`)로 전환되며, 시계·달력·설정 모달 등 전체 UI에 적용됩니다.

---

## Electron 창 설정

| 항목 | 값 |
|------|-----|
| Width | 1200 |
| Height | 800 |
| Resizable | true |
| Frame | false |
| Transparent | false |
| Always on top | false (설정에서 변경 가능) |

---

## 개발 및 수정 이력

### 초기 구현 (MVP)

- Electron + React + TypeScript + Vite 프로젝트 스캐폴딩
- 아날로그/디지털 시계, 달력, 날씨, 인사말, 명언 위젯 구현
- Zustand 기반 설정 저장, OpenWeather API 연동
- frameless 창, F11 전체화면, 항상 위 IPC 처리

### 오류 수정 및 개선

#### 1. 설정 토글 버튼 정렬

- **문제**: 설정 모달의 토글 스위치에서 흰색 원형 핸들이 버튼 영역 밖으로 벗어남
- **원인**: `absolute` 위치 + `translate-x` 조합으로 트랙 밖으로 렌더링
- **해결**: `inline-flex` + `p-0.5` 패딩 기반 레이아웃으로 변경하여 핸들이 트랙 안에서만 이동하도록 수정

#### 2. 다크/라이트 모드 미동작

- **문제**: 설정에서 Dark mode를 꺼도 화면이 라이트 모드로 전환되지 않음
- **원인**: `darkMode` 상태만 저장하고 UI에 테마를 적용하지 않음
- **해결**:
  - `useTheme` 훅으로 `document.documentElement`에 `data-theme` 속성 적용
  - CSS 변수(`--theme-bg`, `--theme-text` 등) 기반 테마 시스템 구축
  - `main.tsx`에서 localStorage 기반 초기 테마 동기화

#### 3. 날씨 온도·지역 미표시

- **문제**: 온도 단위 설정은 있으나 메인 화면에 온도와 지역이 표시되지 않음
- **원인**:
  - API 키 없을 때 온도 단위 변환 미적용
  - 콘텐츠가 화면 아래로 밀려 잘리는 레이아웃
- **해결**:
  - 날씨 데이터를 `tempCelsius`로 저장하고 표시 시점에 단위 변환
  - API 키 없을 때도 Gwangju, KR / 26°C 샘플 데이터 표시
  - 날씨 위젯에 온도·지역·습도 정보 명확히 표시

#### 4. 레이아웃 재구성

- **변경**: 세로 나열 → 시계(왼쪽) + 달력(오른쪽) 가로 배치
- **변경**: 날씨 정보를 시계·달력 하단에 한 줄로 표시  
  (`☀️ 26°C · Gwangju, KR · Humidity 55%`)

#### 5. 창 크기 반응형 스케일링

- **요청**: 창 크기를 줄이거나 늘리면 UI 전체가 함께 축소·확대
- **해결**:
  - `useViewportScale` 훅 추가 (기준: 1200×800)
  - `transform: scale()`로 전체 UI를 비율 유지하며 스케일링
  - 설정 모달은 스케일 영역 밖에 배치하여 가독성 유지

#### 6. Windows portable `.exe` 배포

- **요청**: 지인과 공유할 수 있는 실행 파일 형식으로 패키징
- **해결**:
  - `electron-builder` 설정 추가 (`electron-builder.yml`)
  - `npm run build:win`으로 portable 실행 파일 생성
  - 출력: `release/Cozy Desk Clock-1.0.0-portable.exe` (~90MB, 설치 불필요)
  - 코드 서명 미적용 환경 대응: `signAndEditExecutable: false`

### 빌드 관련 참고

- `electron-vite`와 Vite 8 간 peer dependency 충돌 시 `--legacy-peer-deps`로 설치
- ESM 빌드 환경에서 preload 출력 파일명은 `preload.mjs`
- `electron` 패키지는 `devDependencies`에 포함 (electron-builder 요구사항)
- Windows `.exe` 패키징은 `electron-builder` 사용 (`npm run build:win`)
- portable 빌드 실패 시 `%LOCALAPPDATA%\electron-builder\Cache` 삭제 후 재시도

---

## 향후 기능 (예정)

- Pomodoro Timer, Todo List
- Spotify Now Playing
- 배경 이미지 / Photo Slideshow
- Floating Widget Mode
- 다중 테마 (Space, Forest, Ocean, Cyberpunk)
- OpenAI Realtime API 음성 명령

---

## License

MIT
