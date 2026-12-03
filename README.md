# Youngjae Lee · Academic & Engineering Portfolio

Columbia University 기계공학 석사 과정의 연구와 엔지니어링 작업을 소개하는 정적 포트폴리오입니다. 사이트 본문은 영어로, 운영 안내는 한국어로 작성했습니다.

## 로컬에서 보기

Node.js 24와 pnpm 11이 있는 터미널에서 이 폴더를 열고 다음을 실행합니다.

```powershell
pnpm install --frozen-lockfile
pnpm review
```

터미널에 표시되는 **Local** 주소를 브라우저에서 엽니다. 기본 주소는 `http://127.0.0.1:4321/`입니다. 검토 모드는 내 컴퓨터에서만 접속을 받으며 `review-content/projects/`의 검토용 프로젝트까지 보여줍니다.

## 기술 구성

- **Astro**가 Markdown·YAML에서 HTML 페이지를 만듭니다. 일부 화면 동작만 브라우저 JavaScript로 처리합니다.
- **Pages CMS**가 `.pages.yml`에 정의된 양식으로 GitHub 저장소의 파일을 편집합니다.
- **GitHub Actions**가 콘텐츠 유효성, 내부 링크와 미디어를 점검한 후 정적 사이트를 **GitHub Pages**에 배포합니다.
- 공개 목표 주소는 [youngjae0213.github.io](https://youngjae0213.github.io)입니다.

| 경로 | 용도 |
| --- | --- |
| `src/pages/`, `src/layouts/`, `src/components/` | 페이지와 재사용 화면 구성 |
| `src/styles/global.css` | 색상, 레이아웃, 반응형 화면 |
| `src/content/projects/` | 공개 승인을 받은 프로젝트 Markdown |
| `src/content/data/` | 프로필·학력·연구·출판·기술·분류 데이터 |
| `public/uploads/` | 공개용 사진·그림·PDF |
| `review-content/` | 로컬 검토용 초안. Git과 일반 빌드에서 제외 |
| `.pages.yml`, `.github/workflows/pages.yml` | CMS 양식, GitHub Pages 배포 |
| `docs/` | 관리자 가이드와 프로젝트 양식 |

## 빌드와 검증

```powershell
pnpm build:review
pnpm check:site --review
pnpm build
pnpm check:site
```

일반 빌드는 `src/content/projects/` 안에서 `published: true`인 프로젝트만 내보냅니다. 공개 사이트 업로드에는 일반 빌드의 `dist/` 산출물을 사용합니다. 프로젝트나 미디어의 경로가 바뀌면 내부 링크 검사에서 문제를 확인할 수 있습니다.

## 운영 문서

- [한국어 관리자 가이드](docs/manager-guide.md)
- [재사용 프로젝트 템플릿](docs/project-template.md)
- [검증 결과와 남은 작업](docs/verification.md)
