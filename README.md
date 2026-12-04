# GradFlow

국내 AI·컴퓨터과학 + 뇌과학·뇌공학·인지과학 대학원 입시 일정을 한눈에 보여주는 정적 사이트입니다.

- **D-day 카운트다운** — 다가오는 마감일을 카드로
- **가로 타임라인(Gantt)** — 원서접수·면접·최종발표 흐름을 대학별로 비교
- **학교별 상세 카드** — 모집인원, 공식 링크, 전형 메모
- **내 지원 현황 트래커** — 지원 상태·서류 체크리스트를 브라우저에 저장
- **분야 필터** — AI·컴퓨터과학 / 뇌과학·뇌공학·인지과학

일정 데이터는 각 대학원 공식 모집요강을 직접 조사해 작성합니다. 공식 공고는 전형 중에도 바뀔 수 있으니 반드시 각 대학원 홈페이지에서 재확인하세요. 2027학년도 전형이 아직 공고되지 않은 학교는 날짜를 비워두고 "일정 미확인"으로 표시합니다.

## 배포

`main` 브랜치에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 자동으로 GitHub Pages에 배포합니다: https://openprojectarchive.github.io/GradFlow/

저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 설정해야 합니다(최초 1회).

## 로컬 실행

정적 파일이라 별도 빌드가 필요 없습니다. `index.html`을 간단한 로컬 서버로 열면 됩니다.

```
python -m http.server 8000
```

## 데이터 수정

`assets/data.js`의 `ADMISSIONS` 배열에 항목을 추가/수정하면 됩니다.

## 기여

오류 제보나 일정 업데이트는 [Issue](https://github.com/openprojectarchive/GradFlow/issues)로 알려주세요.
