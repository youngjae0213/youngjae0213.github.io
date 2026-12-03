# 프로젝트 작성 템플릿

Pages CMS의 **Projects → New entry**에서 제목과 설명을 채우고 분류를 고릅니다. 본문에는 현재 프로젝트에 필요한 제목만 남깁니다. 실험 결과와 시뮬레이션 결과, 팀의 결과와 본인의 기여를 문장 속에서 명확히 구분해 주세요.

## 본문 예시

```markdown
## Overview
무엇을 만들거나 검증했는지 두세 문장으로 설명합니다.

## Background
왜 이 문제가 중요한지 설명합니다.

## Problem Statement
기존 방식의 한계나 해결할 문제를 설명합니다.

## Objective
측정, 제작, 시뮬레이션 등 작업의 목표를 명시합니다.

## Methodology
실험이나 해석 방법을 설명합니다.

## System Design
시스템 구성과 주요 설계 결정을 설명합니다.

## Implementation
코드, 실험 장치 또는 제작 공정을 설명합니다.

## My Contributions
직접 수행한 작업과 맡은 책임을 구체적으로 적습니다.

## Results
확인된 결과와 평가 조건을 같이 씁니다.

## Key Achievements
근거가 있는 성과와 관련 공개 자료를 연결합니다.

## Challenges and Lessons Learned
제약과 해결 과정에서 배운 점을 적습니다.

## Future Work
후속 과제를 정리합니다.
```

그림, 이미지, PDF, 영상, 프로젝트 저장소와 외부 참고자료는 각각의 양식에서 추가할 수 있습니다. 수식이나 표, 코드블록은 CMS 본문의 **Source**에서 편집합니다. 수식에는 인라인 `$...$` 또는 별도 줄의 `$$...$$`, 코드에는 언어 이름을 붙인 Markdown 코드블록을 씁니다.

직접 파일을 작성할 경우 `src/content/projects/<short-name>.md`에 새 파일을 만들고 아래 예시의 값을 바꿉니다. 초안은 로컬의 `review-content/projects/`에서 작성할 수 있습니다.

```yaml
---
title: Mechanical Control Project
summary: A short description for the project card.
categories: [src/content/data/categories/control-systems.yml]
tags: [src/content/data/tags/labview.yml]
role: My verified contribution
featured: false
order: 100
published: false
---
```

표시할 카테고리와 태그는 위 예시처럼 기존 분류 파일의 저장소 경로로 참조합니다. 승인된 프로젝트는 `published: true`일 때 공개용 사이트에 포함됩니다.
