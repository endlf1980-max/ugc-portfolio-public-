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
│  ├─ hero-real.webp     히어로 배경 (실제 해안 노을 캠프 사진, 1920×1440)
│  ├─ hero-real.jpg      OG·SNS 공유 썸네일 (1200×900)
│  ├─ gallery/           실제 필드 컷 갤러리 사진 8장 (gallery-01~08.webp, 최대 1400px)
│  └─ reels/             실제 영상·썸네일 (reel-01~03 .mp4 / .jpg)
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
<meta property="og:image" content="https://<계정>.github.io/ugc-portfolio/assets/hero-real.jpg">
<meta property="og:url" content="https://<계정>.github.io/ugc-portfolio/">
```

`twitter:image`도 같은 주소로 바꿔 주면 좋습니다.

## 샘플 영상 (반영 완료)

각 샘플 카드에는 실제 필드에서 촬영한 16:9 가로형 영상이 들어가 있습니다. `assets/reels/` 안의 파일 6개:

| 카드 | 영상 | 썸네일 | 내용 | 스펙 |
|---|---|---|---|---|
| Reel 01 | `reel-01.mp4` (8.3MB) | `reel-01.jpg` | 2026.12.24 선자령 설산 백패킹, 눈 능선 텐트촌 드론 항공샷 | 27.5초 · 1280×720 · 30fps · H.264 · 무음 |
| Reel 02 | `reel-02.mp4` (5.8MB) | `reel-02.jpg` | 2026.11.13 설경 숲길, 배낭 하이커 트레일 팔로우 컷 | 15.3초 · 1280×720 · 29.97fps · H.264 · 무음 |
| Reel 03 | `reel-03.mp4` (3.0MB) | `reel-03.jpg` | 2026.11.13 해안 일출 캠핑장, 등대·텐트촌 드론 항공샷 | 14.7초 · 1280×720 · 30fps · H.264 · 무음 |

- 원본 DJI 영상은 1280×720 · 약 3Mbps · 5.4~10.5MB였고, 웹 스트리밍용으로 H.264(High, yuv420p, `+faststart`) CRF 23~27로 다시 인코딩했습니다. 원본 오디오는 3편 모두 무음(-91dB)이라 오디오 트랙은 제거했습니다.
- 영상 교체 시 `index.html`의 해당 카드 `<video class="reel__media" ...>` 안 `poster`·`<source>` 경로만 바꾸면 됩니다. 카드 프레임(`.reel__frame`)은 16:9이며, 세로형 9:16 영상을 넣을 때는 `style.css`의 `.reel__frame` `aspect-ratio`를 `9 / 16`으로 되돌리고 `object-fit`을 `contain` 또는 `cover`로 맞추세요.
- `Reel 01` 배지·제목·컷 구성·추천 브랜드 글은 실제 영상 내용에 맞춰 적혀 있습니다. 영상을 바꾸면 문구도 함께 고쳐 주세요.

## 실제 필드 컷 갤러리 (반영 완료)

샘플 영상 아래 `#gallery` 섹션에 실제 촬영 사진 8장을 CSS 멀티컬럼 메이슨리(3열, 원본 비율 유지·크롭 없음)로 배치했습니다. 모든 이미지는 1400px 이하 WebP로 변환하고 `loading="lazy"`를 넣었으며, EXIF(위치 포함)는 제거되어 있습니다.

| 파일 | 원본 | 내용 | 크기 |
|---|---|---|---|
| `gallery-01.webp` | IMG_1375 | 설산 능선, 역광 속 돔텐트(어썸홀리데이 래디언스 2P UL)와 풍력발전기 | 1400×1050 |
| `gallery-02.webp` | IMG_1383 | 텐트 내부 POV, 설산 풍력단지 조망 | 1400×1050 |
| `gallery-03.webp` | IMG_1368 | 동계 설산 사이트, 침낭·텐트 세팅 | 1400×1050 |
| `gallery-04.webp` | IMG_9245 | 능선 일출·일몰, 초원 야영 사이트 | 1400×1050 |
| `gallery-05.webp` | IMG_0495 | 해안 돌담 사이트, 텐트 세팅 | 1400×1050 |
| `gallery-06.webp` | IMG_0521 | 필드 디테일 클로즈업(소라·돌담·텐트) | 1400×1050 |
| `gallery-07.webp` | IMG_0109 | 해안 능선 트레킹(뒷모습, 얼굴 비노출) | 788×1400 |
| `gallery-08.webp` | IMG_0351 | 야간 사이트 라이팅·텐트 무드 | 1400×788 |

- 위치·장소명은 확인되지 않아 캡션에 넣지 않고, 화면에 보이는 풍경 설명만 적었습니다.
- 갤러리 순서는 모바일 1열에서도 자연스럽게 읽히도록 `gallery-01 → 07 → 02 → 03 → 04 → 05 → 08 → 06` DOM 순서로 섞어 두었습니다(데스크톱 3열 높이 균형).
- 사진을 추가할 때는 같은 패턴의 `<figure class="shot reveal">`를 `.gallery` 안에 넣으면 됩니다.

## 다른 내용을 바꿀 때

| 바꿀 내용 | 위치 |
|---|---|
| 이메일 주소 | `index.html`의 `endlf22@naver.com` 전체 검색 (메일 링크·복사 버튼·`script.js`의 `MAIL_TO`) |
| 인스타그램·스레드 링크 | `index.html` `channels` 목록의 `href` |
| 히어로 배경 사진 | `style.css` `.hero__bg` 의 `url(...)` (`assets/hero-real.webp`) |
| 보유 장비 5종 | `index.html` `#gear` 섹션의 `gear-card` |
| 패키지 구성·문구 | `index.html` `#packages` 섹션 |
| 색·폰트 감도 | `style.css` 맨 위 `:root` 토큰 |

## 참고

- 이 페이지에는 **가격·제휴 링크·전화번호·개인정보를 넣지 않았습니다.** 브랜드가 보는 포트폴리오라 깔끔하게 유지합니다.
- 문의 메일 초안은 브라우저에서 `mailto:` 링크를 만들 뿐, 어떤 내용도 서버로 보내거나 저장하지 않습니다.
- 폴더 `naebaenang-src/`(내배낭 원본)는 이 페이지 제작 과정에서 수정하지 않았습니다.
