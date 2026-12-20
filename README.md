# 서하도 · 여름을 건너는 섬

![서하도 해안도로를 달리는 순환버스](assets/hero.webp)

남쪽 바다, 서쪽 노을. 마을버스를 타고 은포리, 솔재리, 달목리, 버들리를 둘러보는 가상의 섬 여행입니다.

- 순환버스에서 내리면 33개 지점의 360도 거리뷰로 골목과 해안을 걸을 수 있습니다.
- 섬 지도에서 지형과 버스 노선을 살피고 특산물과 관광지를 찾아볼 수 있습니다.
- 등장인물 사진에서 각 인물이 지내는 곳을 찾아가거나, 풍경을 찍어 엽서로 남길 수 있습니다.

## 실행

별도 빌드나 API 키 없이 정적 웹 서버에서 실행됩니다. Python 3이 설치되어 있다면 이 폴더에서 다음 명령을 실행하세요.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

브라우저에서 [첫 화면](http://127.0.0.1:8000/)을 엽니다.

## GitHub Pages

저장소 최상위에 `index.html`과 `assets/`를 함께 둡니다. GitHub의 **Settings → Pages**에서 **Deploy from a branch**를 선택하고 `main` 브랜치의 `/ (root)`를 지정합니다.

## 주요 파일

| 파일 | 내용 |
| --- | --- |
| `index.html`, `app.js` | 홈페이지 구성, 메뉴, 화면 이동 |
| `world.js` | 마을, 장소, 등장인물 정보 |
| `transport.js`, `roads.js`, `panorama.js` | 순환버스, 골목 이동, 360도 풍경 |
| `camera.js`, `postcard.js` | 사진 촬영, 여행첩, 엽서 |
| `assets/` | 일러스트, 인물 사진, 풍경, 글꼴 |

여행첩은 방문한 사이트의 브라우저 저장소에 기록합니다. 다른 기기나 도메인으로 자동 동기화되지 않습니다.

## 글꼴

Noto Sans CJK KR과 Noto Serif CJK KR의 저작권 표시는 [글꼴 고지](assets/OFL.txt)에, Caveat의 고지는 [엽서 글꼴 고지](assets/post/OFL.txt)에 있습니다.
