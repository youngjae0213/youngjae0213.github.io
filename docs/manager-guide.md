# 포트폴리오 관리자 가이드

## 최초 공개 및 Pages CMS 연결

1. 로컬 검토본에서 홈, 대표 프로젝트, 연구 수치, 연구 이미지, 공개 연락처와 PDF를 확인합니다. 공개 승인을 받은 항목만 공개 저장소로 옮깁니다.
2. GitHub 계정에서 `youngjae0213/youngjae0213.github.io`가 이미 있는지 확인합니다. 기존 저장소가 있으면 파일과 브랜치를 먼저 검토합니다. 새 사이트로 진행할 경우 GitHub Pages 무료 호스팅용 공개 저장소를 사용합니다.
3. 공개용 소스가 `main`에 준비되면 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
4. **Actions → Build and deploy portfolio**에서 실행이 끝났는지 확인합니다. 필요하면 **Run workflow**로 다시 실행합니다. 공개 사이트가 열리면 **Settings → Pages**에서 HTTPS를 확인합니다.
5. [Pages CMS](https://app.pagescms.org/)에서 GitHub로 로그인합니다. **Install Pages CMS**를 선택하고 GitHub에서 포트폴리오 저장소만 허용합니다. 저장소와 `main` 브랜치를 선택하면 왼쪽에 편집 항목이 표시됩니다.
6. 공개가 승인된 문구를 한 줄 편집하고, GitHub 커밋과 Actions 실행이 생기는지 확인합니다. 공개 사이트에서 반영을 확인합니다. 로그아웃 상태에서는 편집 양식과 저장소 쓰기에 접근할 수 없어야 합니다.

저장소에 비밀번호, 액세스 토큰, 인증 키를 입력할 단계는 없습니다. 공개 커밋의 이메일 노출을 줄이려면 GitHub 이메일 설정에서 비공개 주소 사용을 설정하고 CMS 테스트 커밋의 작성자 정보를 확인합니다.

## 자주 하는 편집

| 수정할 내용 | Pages CMS 메뉴와 동작 |
| --- | --- |
| 홈 소개, 상세 소개, 연구 관심사 | **Home, about, and contact**에서 Home introduction, About paragraphs, Research interests를 변경합니다. |
| 프로필 사진 | 같은 메뉴에서 **Profile photo**를 선택하거나 업로드하고 **Profile photo alt text**를 입력합니다. |
| 연도, 전공, 과목, 연구 경험 | **Education, research, publications and skills**의 해당 항목을 열고 목록을 추가·수정·삭제합니다. 연구 항목에서 관련 프로젝트와 공개 그림을 선택할 수 있습니다. |
| 논문, 학회 발표, 포스터, 보고서 | 같은 메뉴에서 **Publications and presentations**에 항목을 추가하고 유형을 선택합니다. 확인한 저자, 발표처, 날짜, DOI 또는 파일을 입력합니다. |
| 기술 역량 | 같은 메뉴의 **Technical skills**에서 기술군에 기술과 도구를 추가합니다. 항목이 비어 있는 기술군은 페이지에 표시되지 않습니다. |
| 연락처 | **Home, about, and contact → Public email addresses / Professional links**에서 공개용 정보만 편집합니다. |

편집을 저장하면 GitHub에 변경 내용이 기록됩니다. Actions가 배포하는 데 시간이 걸릴 수 있습니다.

## 새 프로젝트를 추가하는 방법

1. **Projects → New entry**에서 제목, 카드 설명, 카테고리를 입력합니다. 주소에 쓰일 파일 이름은 영문 소문자와 하이픈을 권장합니다. 주소를 공유한 후에는 제목을 바꾸더라도 파일 이름을 유지하면 기존 링크가 계속 작동합니다.
2. 기간, 기관, 팀, 본인의 역할, 기술 태그를 필요한 만큼 입력합니다. 카테고리와 태그는 여러 개 고를 수 있습니다.
3. **Project write-up**에 연구 목적, 방법, 개인 기여, 확인된 결과를 작성합니다. 편집기에서 **Research project outline**을 선택하거나 [프로젝트 템플릿](project-template.md)을 사용합니다. 본문이 비어 있는 섹션 제목은 빌드할 때 자동으로 숨겨집니다.
4. **Cover image**, **Graphs and figures**, **Image gallery**에서 파일을 선택합니다. 이미지에 대체 텍스트를 쓰고, 연구 그림에는 캡션과 출처를 입력합니다. **PDF documents**에는 열람 가능한 파일을, **Video links**에는 외부 동영상 링크를, **GitHub repository URL**에는 저장소 링크를 넣습니다.
5. **Duration**에는 `March 2025 – February 2026` 또는 `March 2026 – Present`처럼 입력합니다. 기간을 모를 때는 공개 시점을 **Release date**에 입력할 수 있습니다. 카드는 진행 중인 작업과 종료·공개 시점이 최근인 프로젝트부터 표시됩니다. 시점이 같거나 비어 있으면 **Tie-break order**의 숫자가 작은 항목이 먼저 나옵니다. 홈에는 **Feature on home page**를 켠 프로젝트 중 처음 세 개가 나옵니다.
6. 공개 승인이 끝난 항목에서 **Show on public website**를 켜고 저장합니다. 프로젝트 목록과 상세 주소, 분류 필터, 관련 프로젝트는 다음 빌드에서 생성됩니다.

### 기존 프로젝트를 수정하거나 삭제할 때

- **수정**은 기존 프로젝트를 열어 저장합니다. 파일 이름이 같으면 주소가 유지됩니다.
- **사이트에서 내리기**는 **Show on public website**를 끕니다. 공개 저장소의 파일과 Git 이력은 계속 공개됩니다.
- **삭제**는 프로젝트 메뉴에서 **Delete**를 선택합니다. 같은 파일을 공유하는 다른 페이지가 있는지 확인한 뒤 사용하지 않는 미디어를 정리합니다.
- **카테고리·태그 이름 변경**은 **Project categories** 또는 **Project tags**에서 표시 이름만 수정합니다. 분류를 지우기 전에는 연결된 모든 프로젝트에서 해당 분류를 제거하거나 교체합니다.

## 연구 이미지 및 CV 교체

- 프로젝트 사진·그래프는 **Project and research images** 라이브러리에서 JPG, PNG, WebP 또는 SVG를 업로드합니다. SVG는 본인이 만든 파일이나 검토된 파일을 사용합니다. PDF는 문서 라이브러리에서 관리합니다.
- 공개 승인을 받은 그림만 사용하고, 사진의 위치 등 메타데이터와 PDF의 주소·전화번호를 업로드 전에 검사합니다. 큰 영상은 외부 서비스 링크를 사용합니다.
- 새 CV의 파일 이름을 `cv.pdf`로 맞춥니다. **CV, resume and project PDFs** 라이브러리의 루트에 업로드하고 같은 이름에서 **Replace**를 선택합니다. 경로가 같으므로 기존 열람·다운로드 링크가 새 PDF를 가리킵니다. 사이트의 날짜는 파일을 변경한 Git 커밋 날짜에서 읽습니다.
- Resume도 `resume.pdf`를 같은 방식으로 교체합니다. 다른 파일 이름을 쓸 경우 **Home, about, and contact**에서 해당 PDF를 다시 선택합니다.

## 비공개 초안과 미리보기

내부 검토용 텍스트와 연구 자료는 로컬 또는 연구실이 허용한 비공개 보관 위치에 둡니다. 로컬의 **`review-content/projects/`**에 추가한 프로젝트는 **`pnpm review`**에서만 미리 볼 수 있습니다. CMS의 브라우저 임시 초안은 입력을 이어 쓰는 기능입니다. CMS에서 **Save / Create entry**를 누르거나 미디어를 업로드하면 연결된 저장소에 기록됩니다. 공개 저장소에서는 모든 브랜치와 이력이 공개되므로 공개 승인을 받은 글과 파일만 저장합니다.

여러 기기에서 비공개 원고를 편집해야 한다면 별도의 비공개 저장소에 Pages CMS를 연결하고, 검토가 끝난 내용을 공개 CMS의 양식에 옮깁니다. 공개 저장소와 연결된 브랜치나 공개 Pull Request는 공개해도 되는 자료의 검토에 사용합니다.

## GitHub에서 직접 수정하고 복구하는 방법

1. GitHub 저장소에서 수정할 Markdown 또는 YAML 파일을 열고 연필 아이콘으로 편집합니다. 프로젝트 메타데이터는 Markdown 상단의 두 `---` 사이에 있습니다. 본문은 아래쪽에 작성합니다.
2. 변경할 때 카테고리·태그와 미디어 경로는 기존 항목과 같은 형식을 따릅니다. 검토가 필요하면 공개해도 되는 내용만 별도 브랜치와 Pull Request에서 확인합니다.
3. **History** 또는 저장소의 커밋 목록에서 이전 값을 확인합니다. 단일 글은 이전 내용을 복사해 현재 편집기에 다시 저장합니다. 전체 변경을 취소해야 하면 해당 커밋과 관련 후속 변경을 검토하고 GitHub에서 되돌리는 커밋을 만듭니다.
4. 삭제한 파일을 복구할 때는 원래 파일 이름과 경로를 사용하면 기존 링크가 되살아납니다. 과거에 공개한 파일은 삭제 후에도 Git 이력이나 사본에 남을 수 있습니다.

## 배포 문제 해결

- **404**가 나오면 저장소 이름, **Settings → Pages**의 Source, **Actions**의 마지막 배포 결과를 확인합니다. 최초 공개 전에는 목표 주소에 사이트가 표시되지 않습니다.
- **Build 단계 실패**는 YAML 문법, 비어 있는 필수 항목, 잘못된 분류 참조를 먼저 확인합니다.
- **Check site 단계 실패**는 로그의 페이지와 누락된 경로를 보고 PDF·이미지 파일명 또는 링크를 맞춥니다.
- **설치·권한 문제**는 GitHub의 Apps 설정에서 Pages CMS가 대상 저장소에 설치되었는지 확인합니다. 편집 후 GitHub 커밋이 있다면 Actions를, 커밋이 없다면 CMS 저장 상태와 선택된 브랜치를 확인합니다.

디자인 색상과 간격은 `src/styles/global.css`, 페이지 템플릿은 `src/pages/`와 `src/components/`에서 관리합니다. CMS 서비스를 변경할 때는 기존 Markdown·YAML 파일과 경로를 재사용할 수 있습니다. 커스텀 도메인을 연결할 때는 GitHub Pages 설정과 Astro의 `site` 값을 함께 바꿉니다.

[Pages CMS 편집 안내](https://pagescms.org/docs/guides/editing/) · [Pages CMS 미디어](https://pagescms.org/docs/guides/media/) · [GitHub Pages 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
