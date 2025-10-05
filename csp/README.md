# CSP

Content Security Policy (CSP)은 웹 애플리케이션에서 콘텐츠의 출처를 제어하여 XSS(Cross-Site Scripting) 및 데이터 인젝션 공격을 방지하는 보안 메커니즘입니다.\
CSP는 HTTP 헤더 또는 HTML `<meta>` 태그를 통해 설정할 수 있으며, 브라우저가 특정 출처에서만 리소스를 로드하도록 제한합니다.

## CSP Directive의 예

- `default-src`: 기본 소스 정책을 설정합니다. 다른 지시어가 명시되지 않은 경우 이 지시어가 적용됩니다.
    - 예: `default-src 'self';` (자신의 도메인에서만 리소스 로드 허용)
    - 기본적으로 inline이 허용되지 않으니, html 내부 스크립트나 스타일을 사용하려면 별도로 허용해줘야 함
- `script-src`: 스크립트 리소스의 출처를 지정합니다.
    - `unsafe-inline`: 인라인 스크립트 허용 (권장하지 않음)
    - `unsafe-eval`: `eval()` 함수 사용 허용 (권장하지 않음)
- `style-src`: 스타일시트 리소스의 출처를 지정합니다.
- `img-src`: 이미지 리소스의 출처를 지정합니다.
- `connect-src`: AJAX, WebSocket 등의 연결 리소스의 출처를 지정
- `font-src`: 폰트 리소스의 출처를 지정합니다.
- `media-src`: 오디오 및 비디오 리소스의 출처를 지정합니다
- `frame-src`: 프레임 및 iframe 리소스의 출처를 지정합니다.
- `object-src`: 플러그인 리소스의 출처를 지정합니다.
- `report-to`: CSP 위반 보고서를 전송할 엔드포인트를 지정합니다.
    - 아직 모든 브라우저에서 지원하지는 않음 (Firefox X)
- `script-src-attr`: 인라인 스크립트의 `on*` 속성 사용을 제어합니다.
- `style-src-attr`: 인라인 스타일의 `style` 속성 사용을 제어합니다.
- `worker-src`: 웹 워커 및 서비스 워커의 출처를 지정합니다.

## Strict CSP

- `nonce-source`: script 태그에 지정된 랜덤 토큰이 CSP 헤더에 지정되어 토큰과 일치하는 경우에만 스크립트가 실행됨 (script 태그의 nonce 속성과 맞아야함)
- `hash-source`: 해시 함수로 계산된 값을 지정하여, HTML/CSS/JS 코드의 무결성을 검증함
    - 이러한 방식은 정적 리소스만 처리하는 데 유용하며, 동적 콘텐츠에는 적합하지 않음
- `strict-dynamic`: 신뢰할 수 있는 스크립트가 동적으로 로드하는 스크립트를 허용합니다.\
   이 지시어는 `nonce` 또는 `hash`와 함께 사용되어야 하며, 이를 통해 동적으로 로드된 스크립트도 신뢰할 수 있게 됩니다.