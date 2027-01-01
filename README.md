# 두두 UGC 포트폴리오 (1페이지)

아웃도어 UGC 크리에이터 **두두(@endlf21)** 의 브랜드 협업 문의용 1페이지 포트폴리오입니다.
순수 정적 HTML/CSS/JS라 GitHub Pages에 폴더째 올리면 바로 공개됩니다. 서버·API·추적 스크립트는 없습니다.

## 폴더 구조

```
ugc-portfolio/
├─ index.html            페이지 본문 (한국어, 시맨틱 마크업, OG 메타)
├─ style.css             스타일 (딥 포레스트 + 웜 페이퍼 + 앰버 포인트)
├─ script.js             이메일 복사·토스트, 스무스 스크롤, 문의 메일 초안, 모바일 메뉴
├─ assets/
│  ├─ ridge.webp         히어로 배경 (내배낭의 능선 일러스트에서 복사)
│  └─ reels/             ← 실제 MP4·썸네일을 여기에 넣습니다 (.gitkeep만 있음)
└─ README.md             이 문서
```

## 미리보기

`index.html`을 브라우저로 열면 바로 보입니다. (폰트 Pretendard는 CDN에서 불러오고, 오프라인이면 시스템 폰트로 표시됩니다.)

## GitHub Pages 배포 방법

1. GitHub에 새 저장소를 만듭니다. 예: `ugc-portfolio` (Public).
2. 이 폴더(`ugc-portfolio/`) 안의 파일을 저장소 루트에 그대로 올립니다.
   - 웹 업로드: 저장소 → **Add file → Upload files** → `index.html`, `style.css`, `script.js`, `assets/`, `README.md`를 끌어다 놓고 Commit.
   - 또는 터미널:
     ```bash
     cd ugc-portfolio
     git init
     git add .
     git commit -m "Add UGC portfolio page"
     git branch -M main
     git remote add origin https://github.com/<계정>/ugc-portfolio.git
     git push -u origin main
     ```
3. 저장소 → **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main / (root)** → Save.
4. 1~2분 뒤 `https://<계정>.github.io/ugc-portfolio/` 에서 열립니다.

### 배포 후 꼭 바꿀 것 (2줄)

`index.html`의 Open Graph 이미지·주소는 배포 전에는 상대 경로라서 카카오톡·SNS 미리보기에서 잡히지 않을 수 있습니다. 주소가 정해지면 아래 두 줄을 절대 주소로 바꿔 주세요. (`og:url`은 주석으로 숨겨 두었으니 주석을 풀어 주세요.)

```html
<meta property="og:image" content="https://<계정>.github.io/ugc-portfolio/assets/ridge.webp">
<meta property="og:url" content="https://<계정>.github.io/ugc-portfolio/">
```

`twitter:image`도 같은 주소로 바꿔 주면 좋습니다.

## 실제 샘플 영상 넣는 방법 (나중에)

지금 각 샘플 카드에는 **"샘플 영상 업로드 예정"** 자리(9:16 점선 박스)가 있습니다.
영상이 준비되면:

1. 파일을 `assets/reels/`에 넣습니다.
   - `reel-01.mp4` + 썸네일 `reel-01.jpg` (감성 훅 15초)
   - `reel-02.mp4` + `reel-02.jpg` (실사용 리뷰 20초)
   - `reel-03.mp4` + `reel-03.jpg` (문제해결형 20초)
   - 세로 9:16, H.264(MP4) 권장. 10~20MB 이하면 모바일에서도 가볍게 열립니다.
2. `index.html`에서 해당 카드의 `<div class="reel__slot" ...> ... </div>` 블록을 지우고, 같은 자리에 아래를 넣습니다. (각 카드 위에 주석으로도 안내를 적어 두었습니다.)

```html
<video class="reel__media" controls muted playsinline preload="metadata" poster="assets/reels/reel-01.jpg">
  <source src="assets/reels/reel-01.mp4" type="video/mp4">
</video>
```

`style.css`에 `.reel__media` 스타일(9:16 프레임에 꽉 차게)을 이미 넣어 두었습니다.
썸네일만 먼저 보여주고 싶다면 `<img class="reel__media" src="assets/reels/reel-01.jpg" alt="...">` 도 됩니다.
카드의 `Reel 01` 배지·제목·컷 구성·추천 브랜드 글은 그대로 두고, 필요하면 문구만 고치면 됩니다.

## 다른 내용을 바꿀 때

| 바꿀 내용 | 위치 |
|---|---|
| 이메일 주소 | `index.html`의 `endlf22@naver.com` 전체 검색 (메일 링크·복사 버튼·`script.js`의 `MAIL_TO`) |
| 인스타그램·스레드 링크 | `index.html` `channels` 목록의 `href` |
| 보유 장비 5종 | `index.html` `#gear` 섹션의 `gear-card` |
| 패키지 구성·문구 | `index.html` `#packages` 섹션 |
| 색·폰트 감도 | `style.css` 맨 위 `:root` 토큰 |

## 참고

- 이 페이지에는 **가격·제휴 링크·전화번호·개인정보를 넣지 않았습니다.** 브랜드가 보는 포트폴리오라 깔끔하게 유지합니다.
- 문의 메일 초안은 브라우저에서 `mailto:` 링크를 만들 뿐, 어떤 내용도 서버로 보내거나 저장하지 않습니다.
- 폴더 `naebaenang-src/`(내배낭 원본)는 이 페이지 제작 과정에서 수정하지 않았습니다.
