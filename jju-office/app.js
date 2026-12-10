/* ============================================================
   쭈대표 AI 오피스 · app
   ============================================================ */
(function () {
  'use strict';

  var LS_KEY = 'jju-office-store-v1';

  /* ---------------- people ---------------- */
  var PEOPLE = {
    boss:     { name: '쭈대표', initial: '대', cls: 'p-boss', device: '' },
    director: { name: '주드', title: '총괄이사', initial: '주', cls: 'p-director', device: '본폰' },
    jju1:     { name: '하루', title: '팀장', initial: '하', cls: 'p-jju1', device: '1번 폰' },
    jju2:     { name: '다온', title: '과장', initial: '다', cls: 'p-jju2', device: '2번 폰' },
    jju3:     { name: '로이', title: '대리', initial: '로', cls: 'p-jju3', device: '3번 폰' }
  };

  /* 화면 표시 이름은 직함까지 붙입니다 — 주드 총괄이사 · 하루 팀장 · 다온 과장 · 로이 대리
     아바타 원 글자(initial)와 내부 키(id)·멘션(@주드)은 짧은 이름 그대로 둡니다. */
  function pname(p) { return p ? (p.title ? p.name + ' ' + p.title : p.name) : ''; }
  function pnameOf(id) { return pname(PEOPLE[id]) || id; }
  var CREW_IDS = ['director', 'jju1', 'jju2', 'jju3'];

  /* ---------------- 캐릭터 아바타 (v36) ---------------- */
  /* 4인방 아바타는 외부 파일 요청 없이 그리는 인라인 SVG입니다(선명·가벼움·오프라인 안전).
     id·defs·외부 참조를 쓰지 않아 여러 번 복제해도 충돌하지 않습니다. */
  var CHAR_ART = {
    /* 쭈대표(대표님) — v40: 대표님 공식 캐리커쳐(카카오 채널 프로필 640px → 160×160 리사이즈).
       사진이 안 뜨면(오프라인 첫 로딩·파일 없음) 아래 CHAR_ART_FALLBACK 의 그려 둔 캐릭터로 대신합니다. */
    boss: '<img class="char-img" src="assets/boss-avatar.png" alt="쭈대표 캐리커쳐" width="64" height="64" decoding="async">',
    director: '<svg class="char-svg" viewBox="0 0 64 64" role="presentation" focusable="false" aria-hidden="true"><rect width="64" height="64" fill="#243152"/><ellipse cx="32" cy="63" rx="31" ry="12" fill="#1B2540"/><rect x="27.4" y="35" width="9.2" height="12" rx="4.2" fill="#E0B590"/><path d="M2 64 C2 51.6 15.6 45 32 45 C48.4 45 62 51.6 62 64 Z" fill="#2E3E60"/><path d="M27 45.2 C30 45.1 34 45.1 37 45.2 L34.4 54.2 L29.6 54.2 Z" fill="#F2EFE5"/><path d="M27 45.2 L31.4 45.2 L32 48.8 L28.1 49.6 Z" fill="#243250"/><path d="M37 45.2 L32.6 45.2 L32 48.8 L35.9 49.6 Z" fill="#243250"/><path d="M32 47.4 L33.9 49.6 L33 58.6 Q32 59.4 31 58.6 L30.1 49.6 Z" fill="#E3B14C"/><path d="M30.7 45.8 h2.6 l1 1.6 h-4.6 Z" fill="#F0CB79"/><circle cx="45.8" cy="53" r="2.4" fill="#E3B14C"/><circle cx="45.8" cy="53" r="1" fill="#F7E0AC"/><ellipse cx="32" cy="25.8" rx="17.4" ry="15.6" fill="#4A4455"/><circle cx="32" cy="30.8" r="15.8" fill="#F4CFAE"/><circle cx="16.8" cy="32.0" r="3.1" fill="#E4B996"/><circle cx="47.199999999999996" cy="32.0" r="3.1" fill="#E4B996"/><path d="M15.4 26.2 C15.6 17.4 22.2 11.6 32 11.6 C42.2 11.6 49.2 17.6 48.6 26.6 C47.6 22.6 44.8 20.6 41.2 20.8 C37.8 21 35.4 22.6 31.8 22.4 C27.2 22.2 24.4 20 21.4 20.6 C18.6 21.2 16.4 23.2 15.4 26.2 Z" fill="#4A4455"/><path d="M33.6 12.4 C33.2 15.6 33 18.8 32.9 21.8" stroke="#6B6478" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M26.6 14.4 C25.2 16.8 24.4 19 24.2 21.2" stroke="#767084" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M40.4 15.4 C40.2 17.4 40 19.2 39.7 20.6" stroke="#767084" stroke-width="1.05" fill="none" stroke-linecap="round"/><path d="M15.8 24.4 C15.2 28.6 15.4 32.4 16.4 34.8 C17.4 31.6 17.8 27.8 17.4 24 Z" fill="#3E3849"/><path d="M48.2 24.4 C48.8 28.6 48.6 32.4 47.6 34.8 C46.6 31.6 46.2 27.8 46.6 24 Z" fill="#3E3849"/><rect x="24.5" y="28.2" width="3.6" height="1.5" rx="0.75" fill="#6A6376"/><rect x="35.900000000000006" y="28.2" width="3.6" height="1.5" rx="0.75" fill="#6A6376"/><g class="char-eyes"><circle cx="26.4" cy="32.6" r="2.5" fill="#2B2633"/><circle cx="37.6" cy="32.6" r="2.5" fill="#2B2633"/><circle cx="25.65" cy="31.700000000000003" r="0.85" fill="#FFFFFF"/><circle cx="36.85" cy="31.700000000000003" r="0.85" fill="#FFFFFF"/></g><g fill="none" stroke="#E3B14C" stroke-width="1.8" stroke-linejoin="round"><rect x="20.2" y="27.8" width="10.4" height="9" rx="2.4"/><rect x="33.4" y="27.8" width="10.4" height="9" rx="2.4"/><path d="M30.6 31.8 H33.4"/><path d="M20.2 30.6 L16.6 31.4"/><path d="M43.8 30.6 L47.4 31.4"/></g><path d="M21 28.6 H28.8 V31.4 H21 Z" fill="#FFFFFF" opacity="0.09"/><ellipse cx="21" cy="37" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.34"/><ellipse cx="43" cy="37" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.34"/><path d="M28.8 39.6 Q32 42 35.2 39.6" stroke="#A65C48" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>',
    jju1: '<svg class="char-svg" viewBox="0 0 64 64" role="presentation" focusable="false" aria-hidden="true"><rect width="64" height="64" fill="#E4574C"/><ellipse cx="32" cy="63" rx="31" ry="12" fill="#CB463C"/><rect x="27.4" y="35" width="9.2" height="12" rx="4.2" fill="#E6AE7E"/><path d="M2 64 C2 51.6 15.6 45 32 45 C48.4 45 62 51.6 62 64 Z" fill="#F2604F"/><path d="M27 45.2 C30 45.1 34 45.1 37 45.2 L34.4 54.2 L29.6 54.2 Z" fill="#FFE8DC"/><path d="M27 45.2 L31.4 45.2 L32 48.8 L28.1 49.6 Z" fill="#D94E3F"/><path d="M37 45.2 L32.6 45.2 L32 48.8 L35.9 49.6 Z" fill="#D94E3F"/><path d="M14.4 30.4 C14.4 15.6 22.4 6.4 32 6.4 C41.6 6.4 49.6 15.6 49.6 30.4 L49.6 43.6 C49.6 45.4 47.6 45.8 46.4 44.4 C45.2 43 45 39.4 45 36.4 L45 28 C45 24 41 21.6 32 21.6 C23 21.6 19 24 19 28 L19 36.4 C19 39.4 18.8 43 17.6 44.4 C16.4 45.8 14.4 45.4 14.4 43.6 Z" fill="#6E3A2B"/><circle cx="32" cy="30.8" r="15.8" fill="#F8D3AF"/><circle cx="16.8" cy="32.0" r="3.1" fill="#E7B78D"/><circle cx="47.199999999999996" cy="32.0" r="3.1" fill="#E7B78D"/><path d="M15.2 27.4 C15.4 19.2 22.4 14 32 14 C41.6 14 48.8 19.2 48.8 27.4 C47.4 23.4 44 21.2 39.4 21.6 C35.4 22 32.6 24 28.4 23.4 C23.4 22.6 18 23.6 15.2 27.4 Z" fill="#6E3A2B"/><path d="M20.4 18.4 C26.6 13.2 39.8 13.6 44.4 20.2 C37 18.4 27.6 21 22.8 25.2 C19.6 27.8 19.2 21.4 20.4 18.4 Z" fill="#87482F"/><rect x="24.5" y="28" width="3.6" height="1.5" rx="0.75" fill="#8A4E33"/><rect x="35.900000000000006" y="28" width="3.6" height="1.5" rx="0.75" fill="#8A4E33"/><g class="char-eyes"><circle cx="26.4" cy="32.6" r="2.5" fill="#2E2330"/><circle cx="37.6" cy="32.6" r="2.5" fill="#2E2330"/><circle cx="25.65" cy="31.700000000000003" r="0.85" fill="#FFFFFF"/><circle cx="36.85" cy="31.700000000000003" r="0.85" fill="#FFFFFF"/></g><ellipse cx="21" cy="37" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.55"/><ellipse cx="43" cy="37" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.55"/><path d="M28.6 39 Q32 43 35.4 39" stroke="#C2503F" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M15.6 28.6 C13.2 12.4 25.4 4.6 32 4.6 C38.6 4.6 50.8 12.4 48.4 28.6" fill="none" stroke="#3B2B2C" stroke-width="2.5" stroke-linecap="round"/><rect x="11.2" y="26.6" width="6.6" height="10.4" rx="3.3" fill="#3B2B2C"/><rect x="12.2" y="28.4" width="4.6" height="6.8" rx="2.3" fill="#F2604F"/><rect x="46.2" y="26.6" width="6.6" height="10.4" rx="3.3" fill="#3B2B2C"/><rect x="47.2" y="28.4" width="4.6" height="6.8" rx="2.3" fill="#F2604F"/><path d="M17.6 34.4 C17.6 40 21.8 42.4 25.6 41.2" fill="none" stroke="#3B2B2C" stroke-width="1.8" stroke-linecap="round"/><circle cx="26.2" cy="41" r="2" fill="#3B2B2C"/><path d="M52.4 14.6 L53.4 18.2 L57 19.2 L53.4 20.2 L52.4 23.8 L51.4 20.2 L47.8 19.2 L51.4 18.2 Z" fill="#FFE7A0"/></svg>',
    jju2: '<svg class="char-svg" viewBox="0 0 64 64" role="presentation" focusable="false" aria-hidden="true"><rect width="64" height="64" fill="#2E9E7E"/><ellipse cx="32" cy="63" rx="31" ry="12" fill="#25886C"/><rect x="27.4" y="35" width="9.2" height="12" rx="4.2" fill="#D5A47A"/><path d="M2 64 C2 51.6 15.6 45 32 45 C48.4 45 62 51.6 62 64 Z" fill="#3AA98A"/><path d="M27 45.2 C30 45.1 34 45.1 37 45.2 L34.4 54.2 L29.6 54.2 Z" fill="#F6FBF7"/><path d="M27 45.2 L31.4 45.2 L32 48.8 L28.1 49.6 Z" fill="#2C8E75"/><path d="M37 45.2 L32.6 45.2 L32 48.8 L35.9 49.6 Z" fill="#2C8E75"/><circle cx="32" cy="9" r="5.6" fill="#1F4B45"/><path d="M29.6 7.2 A3.4 3.4 0 0 1 34.4 6.6" stroke="#2E6A61" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="32" cy="28.8" r="17.2" fill="#1F4B45"/><circle cx="32" cy="30.8" r="15.8" fill="#F3CCA8"/><circle cx="16.8" cy="32.0" r="3.1" fill="#E0B48C"/><circle cx="47.199999999999996" cy="32.0" r="3.1" fill="#E0B48C"/><path d="M15.2 27.2 C15.4 19 22.4 13.8 32 13.8 C41.6 13.8 48.6 19 48.8 27.2 C47.2 23.4 43.8 21.4 39 21.8 C35 22.2 32.4 24 28.2 23.4 C23.2 22.6 18 23.4 15.2 27.2 Z" fill="#1F4B45"/><path d="M20.6 18 C27 12.6 39.6 13 44.2 19.6 C36.8 17.8 27.4 20.4 22.6 24.6 C19.4 27.2 19.4 21 20.6 18 Z" fill="#2C6A61"/><path d="M17.2 22.4 L19 26.6 L16.2 26.8 Z" fill="#8FE3C9"/><rect x="24.5" y="28" width="3.6" height="1.5" rx="0.75" fill="#173D38"/><rect x="35.900000000000006" y="28" width="3.6" height="1.5" rx="0.75" fill="#173D38"/><g class="char-eyes"><circle cx="26.4" cy="32.6" r="2.5" fill="#22302E"/><circle cx="37.6" cy="32.6" r="2.5" fill="#22302E"/><circle cx="25.65" cy="31.700000000000003" r="0.85" fill="#FFFFFF"/><circle cx="36.85" cy="31.700000000000003" r="0.85" fill="#FFFFFF"/></g><g fill="none" stroke="#134A43" stroke-width="1.15" opacity="0.85"><circle cx="26.4" cy="32.6" r="5.2"/><circle cx="37.6" cy="32.6" r="5.2"/><path d="M31.6 32.2 H32.4"/><path d="M21.2 31.6 L17.6 30.6"/><path d="M42.8 31.6 L46.4 30.6"/></g><ellipse cx="21" cy="37" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.45"/><ellipse cx="43" cy="37" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.45"/><path d="M29 39.4 Q32 41.8 35 39.4" stroke="#8E5B45" stroke-width="1.8" stroke-linecap="round" fill="none"/><rect x="40.2" y="49" width="9.8" height="8.6" rx="2.2" fill="#F6FBF7"/><rect x="42" y="53.6" width="1.8" height="2.4" fill="#3AA98A"/><rect x="44.5" y="51.8" width="1.8" height="4.2" fill="#2C8E75"/><rect x="47" y="50.4" width="1.8" height="5.6" fill="#3AA98A"/></svg>',
    jju3: '<svg class="char-svg" viewBox="0 0 64 64" role="presentation" focusable="false" aria-hidden="true"><rect width="64" height="64" fill="#6E7FC8"/><ellipse cx="32" cy="63" rx="31" ry="12" fill="#5C6DB4"/><rect x="27.4" y="35" width="9.2" height="12" rx="4.2" fill="#E4AE84"/><path d="M2 64 C2 51.6 15.6 45 32 45 C48.4 45 62 51.6 62 64 Z" fill="#7C63C4"/><path d="M27 45.2 C30 45.1 34 45.1 37 45.2 L34.4 54.2 L29.6 54.2 Z" fill="#A9DCF7"/><path d="M27 45.2 L31.4 45.2 L32 48.8 L28.1 49.6 Z" fill="#6A52AE"/><path d="M37 45.2 L32.6 45.2 L32 48.8 L35.9 49.6 Z" fill="#6A52AE"/><path d="M32 49.6 L32 61" stroke="#5E47A8" stroke-width="1.4" fill="none"/><ellipse cx="32" cy="27.4" rx="17.2" ry="15.4" fill="#4B3A78"/><circle cx="32" cy="30.8" r="15.8" fill="#F7D2AE"/><circle cx="16.8" cy="32.0" r="3.1" fill="#E5B58C"/><circle cx="47.199999999999996" cy="32.0" r="3.1" fill="#E5B58C"/><path d="M16.4 21.8 C17.6 25.6 19.4 27.6 21.8 28.6 C20.2 25.2 19.6 22.8 19.8 20.4 Z" fill="#4B3A78"/><path d="M47.6 21.8 C46.4 25.6 44.6 27.6 42.2 28.6 C43.8 25.2 44.4 22.8 44.2 20.4 Z" fill="#4B3A78"/><path d="M17.4 23 C24 20.6 40 20.6 46.6 23 C40 22.4 24 22.4 17.4 23 Z" fill="#3F3168" opacity="0.55"/><path d="M15.6 23.2 C15.8 12.6 23 6.6 32 6.6 C41 6.6 48.2 12.8 48.4 23.2 C40 19.8 24 19.8 15.6 23.2 Z" fill="#8FD3F4"/><path d="M15.6 23.2 C16 18.8 17.6 15.4 20.4 13.2 C21.2 17.6 22.8 20.6 25.2 22.8 Z" fill="#7AC7EE"/><path d="M46.8 20.4 C51.4 20.2 55.2 21.4 56.8 23.4 C57.8 24.8 57 26.4 54.6 26.8 C50.6 27.4 46.8 26 44.8 24 Z" fill="#7AC7EE"/><circle cx="32" cy="6.9" r="1.9" fill="#7AC7EE"/><rect x="24.5" y="29" width="3.6" height="1.5" rx="0.75" fill="#3A2C60"/><rect x="35.900000000000006" y="29" width="3.6" height="1.5" rx="0.75" fill="#3A2C60"/><g class="char-eyes"><path d="M22.6 33.2 Q26.2 30 29.8 33.2" stroke="#2A2230" stroke-width="1.9" fill="none" stroke-linecap="round"/><circle cx="37.6" cy="32.8" r="2.6" fill="#2A2230"/><circle cx="36.85" cy="31.9" r="0.9" fill="#FFFFFF"/></g><ellipse cx="21" cy="37" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.6"/><ellipse cx="43" cy="37" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.6"/><path d="M28.2 39 Q32 43.6 35.8 39" stroke="#B96A52" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="22.6" cy="54" r="4.6" fill="#A9DCF7"/><path d="M23.6 50.6 L21 54.4 L22.9 54.4 L21.8 57.6 L24.6 53.6 L22.7 53.6 Z" fill="#6E7FC8"/></svg>',
  };

  /* 사진 아바타가 뜨지 않을 때 쓰는 대체 그림 — 대표님 자리에 글자 배지가 나오지 않도록
    4인방과 같은 방식으로 그린 쭈대표 캐릭터를 남겨 둡니다. */
  var CHAR_ART_FALLBACK = {
    boss: '<svg class="char-svg" viewBox="0 0 64 64" role="presentation" focusable="false" aria-hidden="true"><rect width="64" height="64" fill="#8A5A2B"/><ellipse cx="32" cy="63" rx="31" ry="12" fill="#6E451C"/><rect x="27.4" y="35" width="9.2" height="12" rx="4.2" fill="#E3B48F"/><path d="M2 64 C2 51.6 15.6 45 32 45 C48.4 45 62 51.6 62 64 Z" fill="#33281E"/><path d="M27 45.2 C30 45.1 34 45.1 37 45.2 L34.4 54.2 L29.6 54.2 Z" fill="#FFF8EC"/><path d="M27 45.2 L31.4 45.2 L32 48.8 L28.1 49.6 Z" fill="#2B221A"/><path d="M37 45.2 L32.6 45.2 L32 48.8 L35.9 49.6 Z" fill="#2B221A"/><path d="M32 47.6 L34 50.6 L32 58.8 L30 50.6 Z" fill="#C79A3B"/><path d="M34 50.6 L33.2 53.4 L34.4 54.2 L35 51.6 Z" fill="#E3B14C"/><circle cx="44.8" cy="52.6" r="2.1" fill="#E9C464"/><circle cx="44.8" cy="52.6" r="0.9" fill="#FFF0C6"/><circle cx="32" cy="30.8" r="15.8" fill="#F4CFAE"/><circle cx="16.8" cy="32.0" r="3.1" fill="#E4B996"/><circle cx="47.2" cy="32.0" r="3.1" fill="#E4B996"/><path d="M15.6 27.2 C15.8 18.2 22.8 12.6 32 12.6 C41.4 12.6 48.4 18.4 48.4 27.4 C46.6 22.8 42.4 20.8 37.8 21.4 C34.2 21.8 32.6 23.2 28.6 22.6 C24 21.8 19.4 22.8 15.6 27.2 Z" fill="#2B2118"/><path d="M34.2 13.2 C33.6 16.2 33.3 18.8 33.2 21.6" stroke="#4E3E30" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M17.2 23.6 C16.4 26.6 16.2 29.6 16.6 32" stroke="#7E7264" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M46.8 23.6 C47.6 26.6 47.8 29.6 47.4 32" stroke="#7E7264" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M15.9 26.6 C15.1 30.4 15.3 33.8 16.3 36 C17.3 33 17.7 29.8 17.3 26.2 Z" fill="#241C14"/><path d="M48.1 26.6 C48.9 30.4 48.7 33.8 47.7 36 C46.7 33 46.3 29.8 46.7 26.2 Z" fill="#241C14"/><rect x="23.9" y="27.4" width="4.4" height="1.7" rx="0.85" fill="#241C14"/><rect x="35.7" y="27.4" width="4.4" height="1.7" rx="0.85" fill="#241C14"/><g class="char-eyes"><circle cx="26.4" cy="32.6" r="2.5" fill="#2A221B"/><circle cx="37.6" cy="32.6" r="2.5" fill="#2A221B"/><circle cx="25.65" cy="31.7" r="0.85" fill="#FFFFFF"/><circle cx="36.85" cy="31.7" r="0.85" fill="#FFFFFF"/></g><ellipse cx="21" cy="37.2" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.38"/><ellipse cx="43" cy="37.2" rx="3.2" ry="1.9" fill="#FF8A75" opacity="0.38"/><path d="M28.4 39.2 Q32 42.4 35.6 39.2" stroke="#A65C48" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M28.2 45.2 C30 45.6 34 45.6 35.8 45.2" stroke="#FFF8EC" stroke-width="1" fill="none" opacity="0.5"/></svg>'
  };

  /* v50 — 오피스 맵·시트·현재 위치 스트립에서 쓰는 5인 2등신 전신 캐릭터.
     assets/char-*.png (투명 PNG, 320px 높이) — 채팅 말풍선의 공식 캐리커쳐
     (assets/boss-avatar.png)와 4인방 인라인 SVG 는 그대로 둡니다. */
  var CHAR_ART_MAP = {
    boss: '<img class="char-img" src="assets/char-boss.png" alt="쭈대표 캐릭터" width="142" height="320" decoding="async">',
    director: '<img class="char-img" src="assets/char-director.png" alt="주드 총괄이사 캐릭터" width="137" height="320" decoding="async">',
    jju1: '<img class="char-img" src="assets/char-haru.png" alt="하루 팀장 캐릭터" width="158" height="320" decoding="async">',
    jju2: '<img class="char-img" src="assets/char-daon.png" alt="다온 과장 캐릭터" width="140" height="320" decoding="async">',
    jju3: '<img class="char-img" src="assets/char-roy.png" alt="로이 대리 캐릭터" width="138" height="320" decoding="async">'
  };

  /* 지도 위 캐릭터는 원형 아바타가 아니라 발끝이 좌표에 닿는 전신 그림입니다.
     (mapArt 로 그린 그림에만 .char 를 붙이고, 실패하면 예전 원형 그림으로 돌아갑니다.) */
  var MAP_CHAR_IDS = { boss: 1, director: 1, jju1: 1, jju2: 1, jju3: 1 };

  /* 아바타 칸(.map-avatar) 안에 캐릭터 그림(또는 사진)을 채웁니다.
     mapArt=true 면 오피스 맵용 그림이 있으면 그것을 씁니다(대표님). */
  function paintAvatar(node, id, mapArt) {
    if (!node) return;
    var mapChar = !!(mapArt && MAP_CHAR_IDS[id] && CHAR_ART_MAP[id]);
    var art = (mapChar && CHAR_ART_MAP[id]) || CHAR_ART[id] || '';
    node.innerHTML = '<span class="avatar-face">' + art + '</span>';
    node.classList.toggle('char', mapChar);
    var img = node.querySelector('img.char-img');
    if (!img) return;
    function useFallback() {
      var face = node.querySelector('.avatar-face');
      if (!face) return;
      node.classList.remove('char');
      var art = CHAR_ART_FALLBACK[id] || CHAR_ART[id];
      if (art) { face.innerHTML = art; return; }
      face.textContent = (PEOPLE[id] && PEOPLE[id].initial) || '·';
    }
    img.addEventListener('error', useFallback);
    if (img.complete && img.naturalWidth === 0) useFallback();
  }

  /* ---------------- crew ---------------- */
  var CREW = [
    {
      id: 'director', name: '주드 총괄이사', device: '본폰', handle: '지휘 총괄',
      role: '4인방 지시 하달과 결과 취합. 원고 사실 검수, 발행·시트 반영 확인, 일일 소싱 1종을 맡습니다.',
      tags: ['지휘', '원고 검수', '발행 확인', '소싱 1종']
    },
    {
      id: 'jju1', name: '하루 팀장', device: '1번 폰', handle: '@jju20231004',
      role: '스레드 1번 채널 운영. 월요일 유튜브 주제·대본 3종 추천과 원고 작성, 일일 소싱 1종을 맡습니다.',
      tags: ['1번 채널', '유튜브 대본', '소싱 1종']
    },
    {
      id: 'jju2', name: '다온 과장', device: '2번 폰', handle: '@songdossanai',
      role: '스레드 2번 채널 운영과 1688 신상품 서칭. 원고 작성과 발행 확인, 일일 소싱 1종을 맡습니다.',
      tags: ['2번 채널', '1688 서칭', '소싱 1종']
    },
    {
      id: 'jju3', name: '로이 대리', device: '3번 폰', handle: '@daliva_jnt',
      role: '스레드 3번 채널 운영. 업리카 세션 만료 시 직접 발행으로 대체하고, 오늘 할 일 프로그램과 소싱 1종을 맡습니다.',
      tags: ['3번 채널', '업리카 대응', '소싱 1종']
    }
  ];

  var ROOMS = {
    grand:   { meta: '🏛️ ' + CREW_IDS.map(pnameOf).join(' · ') + ' · 4명', placeholder: '지시를 한 줄로 (@all = 전원)' },
    command: { meta: '👑 쭈대표 · ' + pnameOf('director') + ' · 1:1', placeholder: pnameOf('director') + '에게 한 줄 지시' },
    lounge:  { meta: '☕ 자유 기록 · 아이디어와 공지', placeholder: '라운지에 남길 메모' }
  };

  /* 2026-11-26 오피스 기준 실제 진행 중인 할 일 — AI 서버 미연결 시 이 기기 목록으로 씁니다. */
  var TASKS_SEED = [
    { title: '로이 대리(3번 폰) 오피스 외부 연동 승인하기', owner: 'boss' },
    { title: '에이블리 12/1~3 77% 페이백 참여 여부 결정', owner: 'boss' },
    { title: '유튜브 [10회] 4050 AI 이렇게 시작하세요 QPrompt 확인·촬영', owner: 'boss' },
    { title: '컴퓨존 데스크탑 i51722 램 32GB·윈도우·배송지 결정', owner: 'boss' },
    { title: '소싱 시트 33~36행 검토 및 목요일 소싱 재개 여부 결정', owner: 'boss' },
    { title: '내일(11/27)부터 도매에빠지다 최신상품순 블로그 작성 개시', owner: 'jju2', due: 1 }
  ];

  function seedTasks() {
    return TASKS_SEED.map(function (t) {
      return {
        id: uid(), title: t.title, owner: t.owner, done: false,
        due_date: t.due === undefined ? '' : shiftISO(t.due),
        created_at: new Date().toISOString()
      };
    });
  }

  /* ---------------- ✅ 결재함 (v48) ----------------
     대표님 결정을 기다리는 안건을 office_tasks 에 그대로 담습니다(새 테이블·새 SQL 없음).
       · 제목 접두어가 상태를 나타냅니다 — [결재] 대기 · [결재✓] 승인 · [결재⏸] 보류 · [결재✕] 반려
       · 대기 안건의 owner 는 'boss'(대표님 결정), 처리한 안건의 owner 는 처리한 비서입니다.
       · 처리 시각은 updated_at 에 남습니다.
     할 일 화면에서는 접두어가 붙은 행을 걸러 내 결재 안건과 일반 할 일이 섞이지 않습니다. */
  var APV = {
    pending: { key: 'pending', mark: '', label: '대기', chip: 'chip chip-warn' },
    approved: { key: 'approved', mark: '✓', label: '승인', chip: 'chip chip-ok' },
    hold: { key: 'hold', mark: '⏸', label: '보류', chip: 'chip chip-warn' },
    rejected: { key: 'rejected', mark: '✕', label: '반려', chip: 'chip chip-danger' }
  };
  var APV_RE = /^\[결재([✓⏸✕])?\]\s*/;
  var APV_MARK_STATE = { '': 'pending', '✓': 'approved', '⏸': 'hold', '✕': 'rejected' };

  /* v48 초기 안건 — 2026-11-26 대시보드에 적혀 있던 '대표님 결정 대기' 3건입니다.
     새로 배포된 첫 기기에서 한 번만 office_tasks 에 [결재] 로 올리고, 그 뒤로는 서버 값을 씁니다. */
  var APV_SEED = [
    '원고 무단 복사 4계정 대응 (@liquidgroove · @mooni.lab.kr · @susieq286 · @hopkoohq) — 신고·차단·보류 중 선택',
    '에이블리 77% 페이백 참여 여부 — 12/1~3 비즈머니 증액분 · 12/9 지급 · 12/11까지 사용',
    '데스크탑(컴퓨존 i51722) — 11/25 보류 · 램 32GB·윈도우 11 추가 여부 남음'
  ];
  var APV_SEED_KEY = 'jju-office-apv-seed-v48';

  /* ---------------- state ---------------- */
  var state = {
    theme: 'light',
    view: 'office',
    room: 'grand',
    messages: [],
    tasks: [],
    taskFilter: 'all',
    dlCat: 'all',
    dlSort: 'new',
    supabase: { url: '', key: '' }
  };

  /* v39 — 서버 트래픽 절감 상태.
     cursor·primed 는 증분 조회(gt) 기준, fails 는 연속 실패(기준이 어긋났을 때 전체 재조회),
     paused 는 숨은 탭에서 폴링을 멈춰 둔 상태입니다. */
  var SB = { connected: false, timer: null, lastPull: 0, busy: false,
             tick: 0, cursor: '', primed: false, fails: 0, paused: false };

  /* 폴링 주기와 증분 조회 상한 (v39)
     — 예전에는 4.5초마다 office_messages 전체(최대 400행)를 다시 받았습니다.
       글이 쌓일수록 한 번의 폴링이 수십~수백 KB가 되어 무료 플랜 Egress(5GB)를 넘겼습니다. */
  var POLL_MS = 6000;
  var MSG_FIRST_LIMIT = 200;   /* 첫 조회: 최신 200건만 */
  var MSG_DELTA_LIMIT = 120;   /* 증분 1회 상한 — 꽉 차면 한 번 더 이어 받습니다 */

  var DEMO = false;
  try {
    DEMO = new URLSearchParams(location.search).get('demo') === '1';
  } catch (e) { DEMO = false; }

  var el = {};

  /* ---------------- utils ---------------- */
  function uid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
  }

  /* v55 — 사진 여러 장 저장 규칙
     1장: 지금까지처럼 공개 URL 문자열 · 2장 이상: JSON 배열 문자열(예 '["https://…","https://…"]')
     기기에만 있는 사진(data:)이 섞였는지도 같은 규칙으로 판단합니다. */
  function isLocalImage(value) {
    var v = typeof value === 'string' ? value : '';
    if (!v) return false;
    if (/^data:/i.test(v)) return true;
    if (v.charAt(0) === '[') {
      try {
        var a = JSON.parse(v);
        if (Array.isArray(a)) {
          return a.some(function (u) { return /^data:/i.test(String(u || '')); });
        }
      } catch (e) { /* 배열 문자열이 아니면 아래에서 단일 주소로 봅니다 */ }
    }
    return false;
  }

  function todayStamp() {
    var d = new Date();
    return new Date(d.getTime());
  }

  function iso(offsetMinutes) {
    return new Date(Date.now() - (offsetMinutes || 0) * 60000).toISOString();
  }

  function timeLabel(isoStr) {
    var d = new Date(isoStr);
    if (isNaN(d)) return '';
    var h = d.getHours();
    var m = d.getMinutes();
    var ap = h < 12 ? '오전' : '오후';
    var hh = h % 12;
    if (hh === 0) hh = 12;
    return ap + ' ' + hh + ':' + (m < 10 ? '0' + m : m);
  }

  function koDate() {
    try {
      return new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
    } catch (e) {
      return '';
    }
  }

  /* ---------------- ↩ 답글(인용) — v59 ----------------
     office_messages 에 새 컬럼(reply_to)을 만들 DDL 권한이 없어서, 인용 정보를 본문 첫 줄에
     사람이 그대로 읽어도 되는 한 줄로 남기고 앱이 그 줄을 말풍선 위 인용 블록으로 그립니다.
       ↩ 하루 팀장 · 오후 3:52 「원문 앞 48자…」
       실제 답글 내용
     이 형식을 모르는 기기·봇은 그냥 글 두 줄로 읽습니다(깨지지 않음). */
  var REPLY_LINE = /^↪ ([^\n]{1,40}?) · ([^\n]{1,26}?) 「([^」\n]{0,90})」\n/;
  var REPLY_MAX = 48;

  function replySnippet(body, max) {
    var plain = String(body || '').replace(REPLY_LINE, '').replace(/[「」]/g, ' ');
    var chars = Array.from(plain.replace(/\s+/g, ' ').trim());
    var n = max || REPLY_MAX;
    if (chars.length <= n) return chars.join('');
    return chars.slice(0, n - 1).join('') + '…';
  }

  /* 본문 → { quote: { who, at, snip } | null, text } — 인용 줄을 떼고 나머지를 돌려줍니다. */
  function splitReply(m) {
    var body = (m && m.body) || '';
    var hit = REPLY_LINE.exec(body);
    if (!hit) return { quote: null, text: body };
    return { quote: { who: hit[1], at: hit[2], snip: hit[3] }, text: body.slice(hit[0].length) };
  }

  /* 화면에 보여 줄 본문(인용 줄 제외) */
  function msgText(m) { return splitReply(m).text; }

  function authorLabel(m) {
    if (!m) return '비서';
    if (m.author_name) return m.author_name;
    if (PEOPLE[m.author]) return pname(PEOPLE[m.author]);
    return '비서';
  }

  function replyHeader(orig) {
    return '↪ ' + clipText(authorLabel(orig), 18) + ' · ' + timeLabel(orig.created_at) +
      ' 「' + replySnippet(orig.body) + '」\n';
  }

  function savePack(msgs) {
    return {
      theme: state.theme,
      view: state.view,
      room: state.room,
      messages: msgs,
      tasks: state.tasks,
      taskFilter: state.taskFilter,
      dlCat: state.dlCat,
      dlSort: state.dlSort,
      supabase: state.supabase
    };
  }

  function writeStore(pack) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(pack));
      return true;
    } catch (e) { return false; }
  }

  /* 기기 저장(data URL) 사진은 무겁습니다. 저장 한도를 넘으면 최근 keep장만 남긴 사본을 만듭니다
     — 화면(state)의 메시지는 건드리지 않습니다. */
  function trimPhotoCopies(msgs, keep) {
    var out = [];
    var seen = 0;
    for (var i = msgs.length - 1; i >= 0; i--) {
      var m = msgs[i];
      var isLocalPhoto = m && isLocalImage(m.image_url);
      if (!isLocalPhoto) { out.unshift(m); continue; }
      seen += 1;
      if (seen <= keep) { out.unshift(m); continue; }
      var c = {};
      Object.keys(m).forEach(function (k) { c[k] = m[k]; });
      delete c.image_url;
      c.image_lost = true;
      out.unshift(c);
    }
    return out;
  }

  function save() {
    if (DEMO) return;
    var recent = state.messages.slice(-400);
    if (writeStore(savePack(recent))) return;
    /* 한도 초과 — 오래된 기기 저장 사진부터 정리해 글은 남깁니다. */
    if (writeStore(savePack(trimPhotoCopies(recent, 3)))) return;
    writeStore(savePack(trimPhotoCopies(recent, 0)));
  }

  function load() {
    if (DEMO) return false;
    var raw = null;
    try { raw = localStorage.getItem(LS_KEY); } catch (e) { raw = null; }
    if (!raw) return false;
    try {
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return false;
      state.theme = s.theme === 'dark' ? 'dark' : 'light';
      state.room = ROOMS[s.room] ? s.room : 'grand';
      state.messages = Array.isArray(s.messages) ? s.messages : [];
      state.tasks = (Array.isArray(s.tasks) ? s.tasks : []).filter(function (t) { return !isSnapshotRow(t); }).map(function (t) {
        return {
          id: (t && t.id) || uid(),
          title: String((t && t.title) || ''),
          owner: (t && PEOPLE[t.owner]) ? t.owner : 'boss',
          done: !!(t && t.done),
          due_date: (t && t.due_date) || '',
          created_at: (t && t.created_at) || new Date().toISOString(),
          updated_at: (t && t.updated_at) || '',
          unsynced: !!(t && t.unsynced)
        };
      }).filter(function (t) { return t.title; });
      state.taskFilter = (s.taskFilter === 'today' || s.taskFilter === 'upcoming') ? s.taskFilter : 'all';
      state.dlCat = DL_CATS.indexOf(s.dlCat) !== -1 ? s.dlCat : 'all';
      state.dlSort = s.dlSort === 'name' ? 'name' : 'new';
      if (s.supabase && typeof s.supabase === 'object') {
        state.supabase.url = s.supabase.url || '';
        state.supabase.key = s.supabase.key || '';
      }
      return true;
    } catch (e) { return false; }
  }

  /* ---------------- one-touch connect (URL hash) ---------------- */
  /* 주소 끝에 #sb_url=...&sb_key=... 를 붙여 열면 서버 설정을 자동으로 저장하고
     바로 연결합니다. 키는 저장소(localStorage)에만 남고 코드에는 남지 않습니다. */
  function parseHashConfig() {
    var raw = (window.location.hash || '').replace(/^#+/, '');
    if (!raw) return null;
    var url = '', key = '';
    raw.split('&').forEach(function (pair) {
      if (!pair) return;
      var i = pair.indexOf('=');
      var k = i === -1 ? pair : pair.slice(0, i);
      var v = i === -1 ? '' : pair.slice(i + 1);
      try {
        k = decodeURIComponent(k.replace(/\+/g, ' '));
        v = decodeURIComponent(v.replace(/\+/g, ' '));
      } catch (e) { /* keep raw */ }
      k = k.trim();
      if (k === 'sb_url') url = v.trim();
      else if (k === 'sb_key') key = v.trim();
    });
    if (!/^https?:\/\//i.test(url) || !key) return null;
    return { url: url, key: key };
  }

  function stripHash() {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (e) { /* ignore */ }
  }

  function applyHashConfig() {
    var cfg = parseHashConfig();
    if (!cfg) return false;
    state.supabase.url = cfg.url;
    state.supabase.key = cfg.key;
    save();
    stripHash();
    return true;
  }

  /* ---------------- seeds ---------------- */
  function seed() {
    if (state.messages.length) return;
    state.messages = [
      { id: 'seed-1', room: 'grand', author: 'director', author_name: '주드 총괄이사', body: '[11/26] 3채널 6편 예약 완료, [10회] 대본도 시트 12행 등록.', created_at: iso(240) },
      { id: 'seed-2', room: 'grand', author: 'jju1', author_name: '하루 팀장', body: '1번 폰 대기 중입니다. 12:31 · 19:21 발행 확인할게요.', created_at: iso(236) },
      { id: 'seed-3', room: 'grand', author: 'jju2', author_name: '다온 과장', body: '2번 대기 중입니다. 11:10 · 21:30 확인하고 링크 올리겠습니다.', created_at: iso(234) },
      { id: 'seed-4', room: 'grand', author: 'jju3', author_name: '로이 대리', body: '3번 대기 중입니다. 11:50 · 18:40이랑 업리카 세션 보겠습니다.', created_at: iso(232) },
      { id: 'seed-5', room: 'command', author: 'director', author_name: '주드 총괄이사', body: '지휘실입니다, 대표님. 오늘 결정하실 것 세 가지(원고 무단 복사 4계정 대응 · 에이블리 77% 페이백 · 데스크탑 보류) 정리해 뒀습니다. 말씀만 주세요.', created_at: iso(230) },
      { id: 'seed-6', room: 'lounge', author: 'director', author_name: '주드 총괄이사', body: '라운지 — 자유 기록. 아이디어나 공지를 남겨두면 회의실 지시로 이어서 처리합니다.', created_at: iso(228) }
    ];
    if (!state.tasks.length) {
      state.tasks = seedTasks();
    }
    save();
  }

  /* ---------------- 🖥️ PC 2단 배치 (v44 → v51 조정) ----------------
     1280px 이상 PC 에서 '회의실'·'오피스 맵'을 볼 때 두 화면을 좌우로 함께 보여 줍니다.
       왼쪽 = 오피스 맵 (+ 아래 현재 위치 스트립) / 오른쪽 = 대회의실 채팅창
     · v51: '오피스 맵' 탭에서도 오른쪽에 채팅창을 붙입니다 — 맵 2/3 : 채팅 1/3
       (대표님 지시 2026-12-01 "좋은데 채팅장을 오른쪽 1/3정도라도 넣어줘").
     · '회의실' 탭은 v44 비율 그대로(대화가 주인공이라 채팅칸이 더 넓습니다).
     · 폭 판정은 window.innerWidth 하나만 봅니다(창을 줄여 1279px 이하가 되면 곧바로 해제).
     · 1279px 이하(폰·태블릿·좁은 창)는 예전처럼 탭 전환 방식 그대로입니다.
     · 클래스(app.pc-split = 2단 켜짐, app.pc-split-map = 맵 탭 2:1 비율)만 켜고 끄고,
       실제 배치는 styles.css 의 @media (min-width:1280px) 가 맡습니다. */
  var PC_SPLIT_MIN = 1280;

  function pcSplitWide() {
    var w = window.innerWidth ||
      (document.documentElement && document.documentElement.clientWidth) || 0;
    return w >= PC_SPLIT_MIN;
  }

  function pcSplitWanted() {
    if (!pcSplitWide()) return false;
    /* v51 — '회의실' 탭과 '오피스 맵' 탭 모두 왼쪽 맵 + 오른쪽 채팅 2단입니다.
       (v50 에서 맵 탭만 2단을 풀었던 것을 되살렸습니다 — v51 대표님 피드백) */
    return state.view === 'office' || state.view === 'map';
  }

  /* 2단 비율 종류 — 'map' 이면 맵 2/3 : 채팅 1/3, 그 밖의 2단은 v44 비율. */
  function pcSplitKind() {
    if (!pcSplitWanted()) return '';
    return state.view === 'map' ? 'map' : 'office';
  }

  /* 지금 2단(맵+회의실 동시)으로 보이는 중인가 — 채팅 관련 동작의 판정에 씁니다. */
  function pcSplitOn() {
    var app = document.getElementById('app');
    return !!(app && app.classList.contains('pc-split'));
  }

  /* 대회의실 채팅이 화면에 보이는 중인가(회의실 탭이거나, PC 2단으로 함께 보일 때). */
  function chatVisible() {
    return state.view === 'office' || pcSplitOn();
  }

  /* 보이는 쪽(맵/회의실)을 1.1초 동안 테두리로 살짝 강조합니다. */
  var PULSE = { timer: 0, el: null };
  function pulseCol(name) {
    if (!pcSplitOn()) return;
    var col = document.getElementById(name === 'office' ? 'view-office' : 'view-map');
    if (!col) return;
    if (PULSE.timer) clearTimeout(PULSE.timer);
    if (PULSE.el) PULSE.el.classList.remove('col-pulse');
    col.classList.remove('col-pulse');
    void col.offsetWidth;          /* 애니메이션을 처음부터 다시 */
    col.classList.add('col-pulse');
    PULSE.el = col;
    PULSE.timer = setTimeout(function () {
      col.classList.remove('col-pulse');
      PULSE.el = null;
      PULSE.timer = 0;
    }, 1200);
  }

  /* 클래스 상태를 지금 화면 폭·탭에 맞춥니다. 바뀌었으면 true.
     v51 — 2단 켜짐(pc-split)과 함께 '맵 탭 2:1 비율'(pc-split-map)도 맞춥니다.
     맵↔회의실 탭을 오가면 2단은 그대로여도 비율이 바뀌므로 둘 다 비교합니다. */
  function syncPcSplit() {
    var app = document.getElementById('app');
    if (!app) return false;
    var kind = pcSplitKind();
    var on = !!kind;
    var was = app.classList.contains('pc-split');
    var wasMap = app.classList.contains('pc-split-map');
    if (on === was && (kind === 'map') === wasMap) return false;
    app.classList.toggle('pc-split', on);
    app.classList.toggle('pc-split-map', kind === 'map');
    if (!on) {
      if (state.view !== 'map') stopMapWalk();
      return true;
    }
    /* 맵이 display:none → 보이는 상태로 바뀌었거나, 단 폭이 바뀌었으니
       크기를 다시 재고 캐릭터를 깨웁니다. */
    window.requestAnimationFrame(function () {
      if (!pcSplitOn()) return;
      if (measureStage()) { WALKERS.forEach(moveFig); layoutBubbles(); }
      startMapWalk();
    });
    return true;
  }

  /* ---------------- view ---------------- */
  function setView(name) {
    var target = document.getElementById('view-' + name);
    if (!target) return;
    closeReadPop();
    var prev = state.view;
    state.view = name;
    document.querySelectorAll('.view').forEach(function (v) {
      v.classList.toggle('active', v.id === 'view-' + name);
    });
    document.querySelectorAll('.menu-item').forEach(function (b) {
      b.classList.toggle('active', b.dataset.view === name);
    });
    document.querySelectorAll('.bn-item').forEach(function (b) {
      b.classList.toggle('active', b.dataset.view === name);
    });
    /* PC 2단 — 맵/회의실을 볼 때만 두 화면을 함께 켭니다. */
    syncPcSplit();
    if (name === 'office') {
      /* v48: 결재함 등 다른 탭에 있다가 회의실로 오면 방을 다시 그립니다 —
         그 사이 받아 둔 읽음 현황(배지)이 화면에 바로 나타납니다. */
      if (prev !== name) renderChat();
      window.requestAnimationFrame(scrollChat);
      if (prev !== name) pulseCol('office');
    } else {
      el.main.scrollTop = 0;
      var v = target;
      v.scrollTop = 0;
      if (name === 'map' && prev !== name) pulseCol('map');
      /* v51 — 맵 탭에서도 오른쪽 채팅창이 함께 보입니다: 최신 글이 보이게 내려 둡니다. */
      if (name === 'map' && pcSplitOn()) window.requestAnimationFrame(scrollChat);
    }
    if (name === 'tasks') {
      renderTasks();
      if (SB.connected) pullTasks().catch(function () {});
    }
    if (name === 'deliverables') {
      renderDeliverables();
      if (!DL.pulled) { DL.pulled = true; pullDeliverables(); }
    }
    if (name === 'youtube') {
      renderYt();
      if (ytCanPull()) pullYtAuto().catch(function () {});
    }
    if (name === 'blog') {
      /* v56 — 블로그 RSS 카드(본부 스냅샷)도 탭을 열 때 새로 받아 옵니다. */
      renderBlogSnap();
      if (SB.connected) pullBlogSnapshot().catch(function () {});
    }
    if (name === 'approval') {
      renderApprovals();
      if (SB.connected) pullTasks().catch(function () {});
    }
    if (name === 'sourcing') {
      /* v58 — 소싱 상태 행(__SOURCING_STATE__)을 서버에서 한 번 맞춥니다.
         v60 — 목록을 그리는 __SOURCING_SNAPSHOT__ 행도 함께 받아 옵니다. */
      srcRender();
      if (SB.connected) {
        srcSnapPull().catch(function () {});
        srcPull().catch(function () {});
      }
    }
    /* 오피스 맵이 화면에 보이면(맵 탭 또는 PC 2단) 캐릭터가 걸어 다닙니다 */
    if (name === 'map' || pcSplitOn()) {
      window.requestAnimationFrame(startMapWalk);
    } else {
      stopMapWalk();
    }
    try {
      var url = new URL(location.href);
      url.searchParams.set('view', name);
      history.replaceState(null, '', url.toString());
    } catch (e) { /* ignore */ }
    save();
  }

  /* ---------------- 💬 읽음 표시 · 안 읽은 인원수 (v41) ----------------
     카카오톡처럼 말풍선 옆에 "안 읽은 사람 수"를 작은 노란 숫자로 붙입니다.
     · 방별 참여 멤버에서 작성자 본인을 뺀 나머지 중, office_reads 의 last_read_at 이
       그 글의 created_at 보다 뒤인 사람은 '읽음'으로 보고 나머지를 셉니다.
     · 읽음 현황은 Supabase public.office_reads 에만 두고, 이 기기에는 방마다 마지막으로
       받아 온 값만 들고 있습니다(기기 저장 X — 폴링 때 갱신).
     · 테이블이 없거나(404) 권한이 없으면(401/403) 조용히 꺼집니다 — 앱 동작은 그대로. */
  var ROOM_MEMBERS = {
    grand:   ['boss', 'director', 'jju1', 'jju2', 'jju3'],
    lounge:  ['boss', 'director', 'jju1', 'jju2', 'jju3'],
    command: ['boss', 'director']
  };
  var MEMBER_IDS = ['boss', 'director', 'jju1', 'jju2', 'jju3'];

  /* 이 기기를 쓰는 사람 — 기본은 대표님(boss). 다른 폰은 주소에 ?member=jju2 처럼 붙이면
     그 브라우저에 기억합니다(읽음 기록의 주인). */
  var ME = { id: 'boss' };

  var READ = {
    byRoom: {},     /* room → { member: last_read_at(ms) } */
    mine: {},       /* room → 이 기기(ME)가 마지막으로 읽은 시각 — 서버 응답이 늦어도 내 배지에서 나를 빼기 위해 */
    fetched: {},    /* room → 마지막 조회 시각 */
    busy: {},       /* room → 조회 중 */
    off: false,     /* 테이블 없음·권한 없음 → 더 시도하지 않음 */
    lastMark: 0,    /* 마지막 읽음 기록(upsert) 시각 */
    lastMarkRoom: ''
  };
  var READ_MS = 20000;   /* 같은 방 읽음 현황을 다시 받는 최소 간격(전송량 절감) */

  function roomMemberList(room) {
    if (ROOM_MEMBERS[room]) return ROOM_MEMBERS[room];
    if (typeof room === 'string' && room.indexOf('dm:') === 0) {
      var who = room.slice(3);
      return who ? ['boss', who] : ['boss'];
    }
    return MEMBER_IDS;
  }

  function stripMemberParam() {
    try {
      var u = new URL(window.location.href);
      if (!u.searchParams.has('member')) return;
      u.searchParams.delete('member');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) { /* ignore */ }
  }

  function initMember() {
    var want = '';
    var saved = '';
    try { want = new URLSearchParams(location.search).get('member') || ''; } catch (e) { want = ''; }
    try { saved = localStorage.getItem('jju-office-member') || ''; } catch (e) { saved = ''; }
    if (want && MEMBER_IDS.indexOf(want) !== -1) {
      ME.id = want;
      try { localStorage.setItem('jju-office-member', want); } catch (e) { /* ignore */ }
      stripMemberParam();
      return;
    }
    if (saved && MEMBER_IDS.indexOf(saved) !== -1) ME.id = saved;
  }

  /* v48: 이 기기를 어느 멤버로 기록할지 바꿉니다.
     본폰·2번·3번 폰은 자기 이름을 골라 두면 office_reads 에 그 사람 행이 생기고,
     결재를 누를 때 '처리한 비서'도 맞게 남습니다. */
  function setMember(id, quiet) {
    if (MEMBER_IDS.indexOf(id) === -1) return false;
    if (id === ME.id) return false;
    ME.id = id;
    try { localStorage.setItem('jju-office-member', id); } catch (e) { /* ignore */ }
    /* 다른 사람 기준으로 다시 세야 하므로 받아 둔 값·기억을 버립니다. */
    READ.byRoom = {};
    READ.mine = {};
    READ.fetched = {};
    READ.lastMark = 0;
    READ.lastMarkRoom = '';
    if (el.meNote) el.meNote.textContent = pnameOf(id);
    if (el.sbMember) el.sbMember.value = id;
    if (!quiet) toast('이 기기는 ' + pnameOf(id) + '(으)로 기록합니다');
    if (!SB.connected) return true;
    pullReads(state.room, true).catch(function () {});
    markRead(state.room, true);
    return true;
  }

  function readMapFor(room) { return READ.byRoom[room] || null; }

  /* ---------------- 💬 v48: 발언 기준 읽음 보정 ----------------
     office_reads 에 jju2·jju3 행이 없으면(그 폰이 이 앱을 열어 읽음을 남긴 적이 없으면)
     그 두 사람은 모든 글에서 '안 읽음'으로 고정되어 숫자가 계속 틀렸습니다.
     그래서 v48 부터는 '그 글 뒤에 같은 방에서 말한 사람'은 그 글을 읽은 것으로 봅니다.
     · 표를 바꾸지 않고 화면 계산만으로 맞춥니다(서버에 새 SQL 없음).
     · 받아 둔 office_reads 기록이 더 늦으면 그쪽을 씨고, 발언 시각이 더 늦으면 발언을 씨씁니다.
     방↔사람별 마지막 발언 시각은 메시지가 바뀔 때만 다시 계산합니다(현재 방 1개만 기억). */
  var SPOKEN = { room: '', map: null };

  function invalidateSpoken() { SPOKEN.room = ''; SPOKEN.map = null; }

  function spokenMap(room) {
    if (SPOKEN.map && SPOKEN.room === room) return SPOKEN.map;
    var map = {};
    for (var i = 0; i < state.messages.length; i++) {
      var m = state.messages[i];
      if (!m || m.room !== room || !m.author) continue;
      var t = Date.parse(m.created_at);
      if (isNaN(t)) continue;
      if (!map[m.author] || t > map[m.author]) map[m.author] = t;
    }
    SPOKEN.room = room;
    SPOKEN.map = map;
    return map;
  }

  /* 이 사람이 이 방을 읽은 것으로 보는 시각 — 서버 읽음 기록과 발언 시각 중 늦은 쪽.
     bySpeak: 발언으로 확인한 읽음(서버 읽음 행이 아직 없는 사람) */
  function readMarkFor(room, member, reads) {
    var map = (reads !== undefined) ? reads : readMapFor(room);
    var t = (map && map[member]) || 0;
    var s = spokenMap(room)[member] || 0;
    if (s > t) return { at: s, bySpeak: true };
    return { at: t, bySpeak: false };
  }

  /* 그 글을 아직 읽지 않은 참여자 수 — 작성자 본인은 빼고 셉니다. */
  function unreadCount(msg, map) {
    if (!msg) return 0;
    var at = Date.parse(msg.created_at);
    if (isNaN(at)) return 0;
    var reads = map || readMapFor(msg.room);
    if (!reads) return 0;        /* 읽음 현황을 아직 못 받았으면 표시하지 않습니다 */
    var members = roomMemberList(msg.room);
    var n = 0;
    for (var i = 0; i < members.length; i++) {
      var who = members[i];
      if (who === msg.author) continue;
      var mark = readMarkFor(msg.room, who, reads);
      if (!mark.at || mark.at < at) n += 1;
    }
    return n;
  }

  function setReadBadge(b, n) {
    if (!b) return;
    if (n > 0) {
      b.hidden = false;
      b.textContent = String(n);
      b.title = '안 읽은 사람 ' + n + '명 · 눌러서 누가 읽었는지 보기';
      b.setAttribute('aria-label', '안 읽은 사람 ' + n + '명 · 읽음 상세 보기');
    } else {
      b.textContent = '';
      b.hidden = true;           /* 0명이면 숨김 */
      b.removeAttribute('title');
      b.removeAttribute('aria-label');
    }
  }

  function readSpan(n, id) {
    var b = document.createElement('span');
    b.className = 'unread-count';
    if (id) b.setAttribute('data-unread', id);
    /* v42: 배지를 눌러 읽음 상세(누가 읽음/안 읽음)를 엽니다 — 키보드로도 열 수 있게 합니다. */
    b.setAttribute('role', 'button');
    b.setAttribute('tabindex', '0');
    b.setAttribute('aria-haspopup', 'dialog');
    b.setAttribute('aria-expanded', 'false');
    setReadBadge(b, n);
    return b;
  }

  /* 이미 그려 둔 배지만 다시 칠합니다 — 방 전체를 다시 그리지 않아 스크롤이 튀지 않습니다. */
  function paintUnread(room) {
    var log = el.chatLog;
    if (!log || !log.querySelectorAll) return;
    var badges = log.querySelectorAll('.unread-count[data-unread]');
    for (var i = 0; i < badges.length; i++) {
      var id = badges[i].getAttribute('data-unread');
      var msg = null;
      for (var j = 0; j < state.messages.length; j++) {
        if (state.messages[j].id === id) { msg = state.messages[j]; break; }
      }
      var n = (msg && msg.room === room) ? unreadCount(msg) : 0;
      setReadBadge(badges[i], n);
      /* 배지가 사라졌는데 팝오버만 떠 있으면 같이 닫습니다 */
      if (!n && READPOP.badge === badges[i]) closeReadPop();
    }
  }

  /* 화면에 그려진 배지 수와 지금 계산값이 어긋나는지 (0이면 그대로 칠해도 됨) */
  function unreadBadgeGap(room) {
    var log = el.chatLog;
    if (!log || !log.querySelectorAll) return 0;
    var nodes = log.querySelectorAll('.unread-count[data-unread]');
    var shown = 0;
    for (var i = 0; i < nodes.length; i++) if (!nodes[i].hidden) shown += 1;
    var want = 0;
    var list = roomMessages(room);
    for (var j = 0; j < list.length; j++) if (unreadCount(list[j]) > 0) want += 1;
    return want - shown;
  }

  /* ---------------- 💬 읽음 상세 팝오버 (v42) ----------------
     말풍선 옆 노란 숫자 배지를 누르면 '누가 읽었고 누가 아직 안 읽었는지'를 작은 팝오버로 보여 줍니다.
     · 이미 받아 둔 office_reads(READ.byRoom)만 씁니다 — 여기서 서버로 새로 묻지 않습니다(추가 전송 0건).
     · 배지는 unreadCount() 와 똑같은 기준(작성자 제외 · last_read_at >= 글 시각)으로 읽음/안 읽음을 가릅니다.
     · 바깥을 누르거나 Esc·스크롤·다시 그리기에서 조용히 닫힙니다. */
  var READPOP = { node: null, badge: null, id: '' };

  /* 한 글의 읽음/안 읽음 명단 — 읽음 현황을 아직 못 받았으면 known=false
     v48: 발언으로 확인된 읽음(bySpeak)을 따로 모아 화면에 표시합니다. */
  function readPeople(msg) {
    var out = { read: [], unread: [], speak: [], at: Date.parse(msg.created_at), known: false };
    var reads = readMapFor(msg.room);
    if (!reads || isNaN(out.at)) return out;
    out.known = true;
    var members = roomMemberList(msg.room);
    for (var i = 0; i < members.length; i++) {
      var who = members[i];
      if (who === msg.author) continue;          /* 작성자는 세지 않습니다 */
      var mark = readMarkFor(msg.room, who, reads);
      if (mark.at && mark.at >= out.at) {
        out.read.push(who);
        if (mark.bySpeak) out.speak.push(who);
      } else {
        out.unread.push(who);
      }
    }
    return out;
  }

  function readPopName(id) {
    var p = PEOPLE[id];
    return p ? p.name : id;
  }

  function closeReadPop() {
    if (!READPOP.node) return;
    var node = READPOP.node;
    if (node.parentNode) node.parentNode.removeChild(node);
    if (READPOP.badge) {
      READPOP.badge.classList.remove('is-open');
      READPOP.badge.setAttribute('aria-expanded', 'false');
    }
    READPOP.node = null;
    READPOP.badge = null;
    READPOP.id = '';
  }

  /* 배지 옆에 붙이되 화면 밖으로 나가지 않게 — 위가 좁으면 아래로 뒤집습니다. */
  function placeReadPop(badge, node) {
    var r = badge && badge.getBoundingClientRect ? badge.getBoundingClientRect() : null;
    var w = node.offsetWidth || 196;
    var h = node.offsetHeight || 104;
    var vw = window.innerWidth || document.documentElement.clientWidth || 360;
    var vh = window.innerHeight || document.documentElement.clientHeight || 640;
    var left = (r && r.width) ? (r.left + r.width / 2 - w / 2) : 12;
    if (left + w > vw - 8) left = vw - w - 8;
    if (left < 8) left = 8;
    var top = (r && r.height) ? (r.top - h - 8) : 64;
    if (top < 8 && r && r.bottom) top = Math.min(r.bottom + 8, vh - h - 8);
    if (top < 8) top = 8;
    node.style.left = Math.round(left) + 'px';
    node.style.top = Math.round(top) + 'px';
  }

  function fillReadPop(node, msg, info) {
    var head = document.createElement('p');
    head.className = 'read-pop-head';
    head.textContent = '읽음 현황';
    node.appendChild(head);

    function row(label, ids, cls) {
      var p = document.createElement('p');
      p.className = 'read-pop-row ' + cls;
      var b = document.createElement('b');
      b.textContent = label;
      var s = document.createElement('span');
      s.className = 'read-pop-names';
      s.textContent = ids.length ? ids.map(readPopName).join(' · ') : '없음';
      p.appendChild(b);
      p.appendChild(s);
      return p;
    }

    if (!info.known) {
      var na = document.createElement('p');
      na.className = 'read-pop-note';
      na.textContent = '읽음 현황을 아직 받지 못했어요';
      node.appendChild(na);
    } else {
      node.appendChild(row('읽음', info.read, 'is-read'));
      node.appendChild(row('안 읽음', info.unread, 'is-unread'));
      if (info.speak && info.speak.length) {
        var note = document.createElement('p');
        note.className = 'read-pop-note';
        note.textContent = info.speak.map(readPopName).join(' · ') +
          ' — 이 글 뒤에 이 방에서 발언해 읽음으로 봅니다';
        node.appendChild(note);
      }
    }

    var foot = document.createElement('p');
    foot.className = 'read-pop-foot';
    foot.textContent = timeLabel(msg.created_at) + ' 글 기준';
    node.appendChild(foot);
  }

  function openReadPop(badge, msg) {
    var node = document.createElement('div');
    node.className = 'read-pop';
    node.setAttribute('role', 'dialog');
    node.setAttribute('aria-label', '읽음 상세');
    fillReadPop(node, msg, readPeople(msg));
    document.body.appendChild(node);
    placeReadPop(badge, node);
    badge.classList.add('is-open');
    badge.setAttribute('aria-expanded', 'true');
    READPOP.node = node;
    READPOP.badge = badge;
    READPOP.id = msg.id || '';
  }

  function toggleReadPop(badge) {
    if (!badge) return;
    var id = badge.getAttribute('data-unread') || '';
    if (READPOP.node && READPOP.id === id) { closeReadPop(); return; }
    closeReadPop();
    var msg = null;
    for (var i = 0; i < state.messages.length; i++) {
      if (state.messages[i].id === id) { msg = state.messages[i]; break; }
    }
    if (!msg) return;
    openReadPop(badge, msg);
  }

  /* 방 읽음 현황 조회 — 숨은 탭에서는 하지 않습니다(전송량 절감). */
  function pullReads(room, force) {
    if (!SB.connected || READ.off) return Promise.resolve(false);
    room = room || state.room;
    if (!room || pageHidden()) return Promise.resolve(false);
    var now = Date.now();
    if (!force && READ.fetched[room] && now - READ.fetched[room] < READ_MS) return Promise.resolve(false);
    if (READ.busy[room]) return Promise.resolve(false);
    READ.busy[room] = true;
    return sbRequest('/rest/v1/office_reads?room=eq.' + encodeURIComponent(room) +
                     '&select=member,last_read_at').then(function (rows) {
      READ.busy[room] = false;
      READ.fetched[room] = Date.now();
      var map = {};
      (Array.isArray(rows) ? rows : []).forEach(function (r) {
        if (!r || !r.member) return;
        var t = Date.parse(r.last_read_at);
        if (!isNaN(t)) map[r.member] = t;
      });
      var mine = READ.mine[room];
      if (mine && (!map[ME.id] || map[ME.id] < mine)) map[ME.id] = mine;
      READ.byRoom[room] = map;
      if (room === state.room && chatVisible()) {
        if (unreadBadgeGap(room) !== 0) renderChat();
        else paintUnread(room);
      }
      return true;
    }).catch(function (e) {
      READ.busy[room] = false;
      /* 테이블 미존재(404)·권한(401/403)이면 더 시도하지 않고 조용히 끕니다. */
      if (e && (e.status === 404 || e.status === 401 || e.status === 403)) READ.off = true;
      return false;
    });
  }

  /* 내가 이 방을 읽었다고 남깁니다(upsert) — 그 방을 보고 있을 때 + 화면이 보일 때만. */
  function markRead(room, force) {
    if (!SB.connected || READ.off) return;
    room = room || state.room;
    if (!room || state.room !== room || !chatVisible()) return;
    if (pageHidden()) return;
    var now = Date.now();
    /* 내가 지금 보고 있으니 내 읽음은 바로 반영합니다(내 배지에서 나를 빼고 셈).
       테이블이 없거나 응답이 없으면 배지 자체가 안 뜨므로 엉뚱한 숫자는 생기지 않습니다. */
    READ.mine[room] = now;
    if (READ.byRoom[room]) {
      READ.byRoom[room][ME.id] = now;
      if (chatVisible()) paintUnread(room);
    }
    /* 같은 방·같은 순간에 여러 경로(입장·새 글·폴링)가 겹쳐도 쓰기는 한 번만 —
       force 도 1.5초 안의 중복은 건너뜁니다(전송량 절감). */
    if (READ.lastMarkRoom === room && now - READ.lastMark < (force ? 1500 : READ_MS)) return;
    READ.lastMark = now;
    READ.lastMarkRoom = room;
    var stamp = new Date(now).toISOString();
    sbRequest('/rest/v1/office_reads?on_conflict=room,member', {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: { room: room, member: ME.id, last_read_at: stamp }
    }).catch(function (e) {
      if (e && (e.status === 404 || e.status === 401 || e.status === 403)) READ.off = true;
      /* 그 밖의 오류는 조용히 무시 — 앱 동작에는 영향 없음 */
    });
  }

  /* ---------------- 💬 v48: 전송 시 작성자 읽음 upsert ----------------
     글을 올린 사람의 office_reads 행도 같이 올립니다. 예전에는 '그 방을 보고 있는 기기'
     (ME) 것만 올라서, 서버로 직접 올린 글이나 다른 기기의 글은 작성자 행이 비어 있었습니다.
     올린 사람은 방금 그 글을 쓴 것이므로 읽음으로 기록해도 맞습니다. */
  function markAuthorRead(room, member, atIso) {
    if (!SB.connected || READ.off || !room || !member) return Promise.resolve(false);
    var stamp = atIso || new Date().toISOString();
    var t = Date.parse(stamp);
    if (!isNaN(t)) {
      if (member === ME.id) READ.mine[room] = Math.max(READ.mine[room] || 0, t);
      if (READ.byRoom[room] && (READ.byRoom[room][member] || 0) < t) READ.byRoom[room][member] = t;
    }
    return sbRequest('/rest/v1/office_reads?on_conflict=room,member', {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: { room: room, member: member, last_read_at: stamp }
    }).catch(function (e) {
      if (e && (e.status === 404 || e.status === 401 || e.status === 403)) READ.off = true;
      return false;
    });
  }

  /* 서버가 돌려준 created_at 이 있으면 그 시각을, 없으면 글의 시각을 씨습니다. */
  function serverStamp(res, msg) {
    var row = Array.isArray(res) ? res[0] : res;
    return (row && row.created_at) || (msg && msg.created_at) || new Date().toISOString();
  }

  /* ---------------- chat ---------------- */
  function roomMessages(room) {
    return state.messages
      .filter(function (m) { return m.room === room; })
      .sort(function (a, b) { return new Date(a.created_at) - new Date(b.created_at); });
  }

  /* ---------------- ↩ 답글 상태 (v59) ---------------- */
  var REPLY = { to: null };

  function msgById(id) {
    for (var i = 0; i < state.messages.length; i++) {
      if (state.messages[i].id === id) return state.messages[i];
    }
    return null;
  }

  /* 답글 대상 잡기 — 말풍선의 ↩ 버튼과 오피스 맵 시트가 부릅니다.
     원문이 다른 방에 있으면 그 방으로 옮겨 놓고 입력창에 포커스를 줍니다. */
  function beginReply(m, opts) {
    if (!m) return;
    REPLY.to = {
      id: m.id,
      who: authorLabel(m),
      at: timeLabel(m.created_at),
      snip: replySnippet(m.body)
    };
    var box = el.chatInput;
    if (m.room && ROOMS[m.room] && m.room !== state.room) selectRoom(m.room);
    paintReplyBar();
    if (opts && opts.focus === false) return;
    if (box) {
      try { box.focus({ preventScroll: false }); } catch (e) { box.focus(); }
    }
  }

  function cancelReply(opts) {
    REPLY.to = null;
    paintReplyBar();
    if (!(opts && opts.quiet) && el.chatInput) el.chatInput.focus();
  }

  function paintReplyBar() {
    var bar = el.replyBar;
    if (!bar) return;
    var to = REPLY.to;
    bar.hidden = !to;
    if (el.chatInput) {
      el.chatInput.placeholder = to
        ? to.who + '에게 답글 · 한 줄로'
        : ((ROOMS[state.room] || {}).placeholder || '지시를 한 줄로');
    }
    if (!to) return;
    if (el.replyWho) el.replyWho.textContent = to.who + '에게 답글';
    if (el.replySnip) el.replySnip.textContent = to.snip || '(사진)';
  }

  /* 답글 본문 만들기 — 인용 줄 + 실제 내용 */
  function replyBody(orig, text) {
    var head = orig
      ? replyHeader(orig)
      : ('↪ ' + clipText(REPLY.to.who, 18) + ' · ' + REPLY.to.at + ' 「' + (REPLY.to.snip || '') + '」\n');
    return head + (text || '📷 사진');
  }

  function renderChat() {
    var log = el.chatLog;
    var list = roomMessages(state.room);
    closeReadPop();          /* 다시 그리면 예전 배지가 사라지므로 팝오버도 닫습니다 */
    log.innerHTML = '';

    if (!list.length) {
      var empty = document.createElement('p');
      empty.className = 'chat-empty';
      empty.textContent = state.room === 'lounge'
        ? '아직 남긴 기록이 없습니다.\n오늘 할 일이나 아이디어를 한 줄 남겨보세요.'
        : '아직 대화가 없습니다. 한 줄 지시로 시작해 보세요.';
      log.appendChild(empty);
      return;
    }

    list.forEach(function (m) {
      var p = PEOPLE[m.author] || { name: m.author_name || m.author, initial: '·', cls: 'p-boss', device: '' };
      var sp = splitReply(m);
      var row = document.createElement('div');
      row.className = 'msg' + (m.author === 'boss' ? ' boss' : '');
      row.setAttribute('data-msg-id', m.id);

      var av = document.createElement('div');
      av.className = 'avatar ' + p.cls;
      /* 4인방은 오피스 맵·AI 한도 탭과 같은 캐릭터 그림을 씁니다.
         대표님(boss)도 v40 부터 같은 캐릭터 그림을 씁니다(쭈대표 캐리커쳐).
         시스템 등 CHAR_ART 에 없는 화자는 기존 원형 글자 배지를 그대로 둡니다. */
      if (CHAR_ART[m.author]) {
        av.className += ' avatar-char';
        av.setAttribute('data-char', m.author);
        paintAvatar(av, m.author);
      } else {
        av.textContent = p.initial;
      }

      var main = document.createElement('div');
      main.className = 'msg-main';

      var head = document.createElement('div');
      head.className = 'msg-head';
      var nm = document.createElement('span');
      nm.className = 'msg-name';
      nm.textContent = PEOPLE[m.author] ? pname(p) : (m.author_name || pname(p));
      head.appendChild(nm);
      if (p.device && m.author !== 'boss') {
        var dv = document.createElement('span');
        dv.className = 'msg-device';
        dv.textContent = p.device;
        head.appendChild(dv);
      }
      var tm = document.createElement('span');
      tm.className = 'msg-time';
      tm.textContent = timeLabel(m.created_at);
      head.appendChild(tm);

      var bub = document.createElement('div');
      bub.className = 'bubble';
      /* v59 — 인용 답글이면 말풍선 맨 위에 원문 한 줄을 먼저 그립니다(카카오톡 인용과 같은 모양). */
      if (sp.quote) {
        var q = document.createElement('div');
        q.className = 'bubble-quote';
        var qh = document.createElement('b');
        qh.textContent = '↪ ' + sp.quote.who + ' · ' + sp.quote.at;
        var qs = document.createElement('span');
        qs.textContent = sp.quote.snip;
        q.appendChild(qh);
        q.appendChild(qs);
        bub.appendChild(q);
      }
      if (sp.text) {
        var tx = document.createElement('div');
        tx.className = 'bubble-text';
        tx.textContent = sp.text;
        bub.appendChild(tx);
      }
      if (m.image_url) {
        bub.classList.add('has-photo');
        bub.appendChild(photoNode(m));
      }
      if (!m.image_url && m.image_lost) {
        var lost = document.createElement('div');
        lost.className = 'bubble-note';
        lost.textContent = '사진은 기기 저장 한도로 정리됐어요';
        bub.appendChild(lost);
      }

      /* 말풍선 옆(보낸 사람 반대쪽)에 안 읽은 인원수 — 카카오톡과 같은 자리·같은 모양 */
      var line = document.createElement('div');
      line.className = 'bubble-line';
      line.appendChild(bub);

      /* v59 — 말풍선 오른쪽 작은 ↩ 로 이 글에 바로 답글 */
      var rbtn = document.createElement('button');
      rbtn.type = 'button';
      rbtn.className = 'msg-reply';
      rbtn.setAttribute('data-reply', m.id);
      rbtn.setAttribute('aria-label', authorLabel(m) + ' 글에 답글');
      rbtn.title = '이 글에 답글';
      rbtn.textContent = '↪';
      line.appendChild(rbtn);

      var uc = unreadCount(m);
      if (uc > 0) line.appendChild(readSpan(uc, m.id));

      main.appendChild(head);
      main.appendChild(line);
      row.appendChild(av);
      row.appendChild(main);
      log.appendChild(row);
    });

    scrollChat();
  }

  function scrollChat() {
    var log = el.chatLog;
    if (!log) return;
    log.scrollTop = log.scrollHeight;
  }

  function addMessage(msg) {
    state.messages.push(msg);
    state.messages.sort(function (a, b) { return new Date(a.created_at) - new Date(b.created_at); });
    invalidateSpoken();          /* 새 발언 → 발언 기준 읽음 보정 다시 계산 */
    save();
    if (msg.room === state.room) renderChat();
    updateMap();
  }

  function sendMessage() {
    var text = (el.chatInput.value || '').trim();
    var photos = PHOTO.pending.slice();        /* v55 — 최대 6장까지 쌓입니다 */
    if (!text && !photos.length) return;
    if (PHOTO.busy) { toast('사진을 준비하고 있어요 · 잠깐만 기다려 주세요'); return; }

    /* v59 — 답글 중이면 본문 첫 줄에 인용 줄을 붙입니다(서버 컬럼 없이 저장). */
    var reply = REPLY.to;
    var orig = reply ? msgById(reply.id) : null;
    var msg = {
      id: uid(),
      room: state.room,
      author: 'boss',
      author_name: '쭈대표',
      body: reply ? replyBody(orig, text) : text,
      created_at: new Date().toISOString()
    };
    if (reply) {
      msg.reply_to = { id: reply.id, who: reply.who, at: reply.at, snip: reply.snip };
    }
    if (photos.length) {
      /* 보내기 전에는 기기 저장용 data URL로 바로 보여 주고, 서버에 올라가면 공개 주소로 바꿉니다.
         v55 — 1장은 지금까지처럼 문자열, 2장 이상은 JSON 배열 문자열로 image_url 한 칸에 담습니다. */
      msg.image_url = photos.length === 1
        ? photos[0].dataUrl
        : JSON.stringify(photos.map(function (p) { return p.dataUrl; }));
      msg.image_size = photos.map(function (p) { return p.w + '×' + p.h; }).join(' · ');
      msg.image_from = photos[0].from;
      msg.image_count = photos.length;
    }
    addMessage(msg);
    el.chatInput.value = '';
    resizeInput();
    hideMentions();
    clearPhoto();
    cancelReply({ quiet: true });   /* v59 — 보냈으면 답글 대상은 풀립니다 */

    /* 글을 보낸 직후 내 읽음을 남기고, 다른 사람의 읽음 현황을 바로 받아 옵니다(보고 있는 중). */
    markRead(msg.room, true);
    pullReads(msg.room, true).catch(function () {});

    if (!SB.connected || !state.supabase.url || !state.supabase.key) {
      toast(photos.length
        ? (photos.length > 1 ? '사진 ' + photos.length + '장과 글을 이 기기에 저장했어요 · AI 서버를 연결하면 4인방에 전달됩니다'
                            : '사진과 글을 이 기기에 저장했어요 · AI 서버를 연결하면 4인방에 전달됩니다')
        : '기기에 저장했어요 · AI 서버를 연결하면 4인방에 전달됩니다', photos.length ? 3600 : 2600);
      return;
    }

    if (!photos.length) {
      insertMessage(msg, false).then(function (res) {
        /* v48: 작성자(대표님) 읽음 행도 함께 upsert — 다른 기기의 배지에서 작성자가 빠집니다 */
        markAuthorRead(msg.room, msg.author, serverStamp(res, msg));
        flashServer('ok');
      }).catch(function () {
        toast('서버 전송 실패 · 기기에는 저장했어요');
      });
      return;
    }

    /* v55 — 고른 사진을 모두(Promise.all) 올린 뒤 한 건으로 보냅니다.
       일부만 실패하면 올라간 것만 담아 보내고, 전부 실패하면 글만 보냅니다(사진은 이 기기에 남습니다). */
    uploadPhotos(photos).then(function (urls) {
      var keep = urls.filter(function (u) { return !!u; });
      if (!keep.length) throw new Error('photo-upload-failed');
      msg.image_url = keep.length === 1 ? keep[0] : JSON.stringify(keep);
      msg.image_count = keep.length;
      if (PHOTO.remote.indexOf(msg.id) === -1) PHOTO.remote.push(msg.id);
      save();
      if (msg.room === state.room) renderChat();
      if (keep.length < photos.length) {
        toast('사진 ' + photos.length + '장 중 ' + keep.length + '장만 올라갔어요 · 나머지는 이 기기에만 있어요', 4200);
      }
      return insertMessage(msg, true);
    }).then(function (res) {
      markAuthorRead(msg.room, msg.author, serverStamp(res, msg));
      flashServer('ok');
    }).catch(function (err) {
      /* 사진이 안 올라가도 글은 반드시 전달합니다(사진은 이 기기에 남습니다). */
      insertMessage(msg, false).then(function (res) {
        markAuthorRead(msg.room, msg.author, serverStamp(res, msg));
        photoFallbackNote(err);
      }).catch(function () {
        toast('서버 전송 실패 · 사진과 글은 기기에 저장했어요', 3600);
      });
    });
  }

  /* ---------------- 📷 사진 · 카메라 (v38 → v55 여러 장) ---------------- */
  /* 갤러리(#photoInput, v55부터 multiple)와 즉시 촬영(#cameraInput capture=environment, 1장)이 같은 길을 씁니다.
     ① 고른 파일을 data URL로 읽고 ② Canvas로 긴 변 1280px까지 줄여 JPEG 0.82로 다시 인코딩
     ③ 전송 전 미리보기(썸네일 여러 장 + 장마다 ✕) ④ 보내면 Storage(office-attachments)에 올리고 주소만 메시지에 남깁니다.
     v55 — 최대 6장. image_url 한 칸에 1장은 문자열, 2장 이상은 JSON 배열 문자열로 담습니다(스키마 변경 없음).
     DB의 image_url 컬럼이나 Storage 버킷이 아직 없어도 글이 실패하지 않게, 실패하면 글로만 보냅니다. */

  var PHOTO_MAX = 6;                 /* v55 — 한 번에 첨부할 수 있는 사진 수 */

  var PHOTO = {
    max: 1280,                       /* 긴 변 최대 px */
    quality: 0.82,                   /* JPEG 압축 품질 */
    maxInput: 15 * 1024 * 1024,      /* 원본 파일 상한 15MB */
    bucket: 'office-attachments',
    maxCount: PHOTO_MAX,
    pending: [],                     /* v55 — { dataUrl, name, from, w, h, bytes, resized } 배열(최대 6장) */
    column: null,                    /* image_url 컬럼: null 모름 · true 있음 · false 없음 */
    bucketOk: null,                  /* Storage 버킷: null 모름 · true/false */
    remote: [],                      /* 서버 주소로 바뀐 메시지 id (기기 저장 배지 판단) */
    busy: false,
    opened: null
  };

  /* 긴 변을 max 이하로 줄이는 비율 계산(작은 사진은 늘리지 않습니다). */
  function photoPlan(w, h, max) {
    w = Number(w) || 0;
    h = Number(h) || 0;
    var longest = Math.max(w, h);
    var limit = Number(max) || PHOTO.max;
    if (!w || !h || longest <= limit) return { w: Math.max(1, Math.round(w)), h: Math.max(1, Math.round(h)), scale: 1 };
    var scale = limit / longest;
    return { w: Math.max(1, Math.round(w * scale)), h: Math.max(1, Math.round(h * scale)), scale: scale };
  }

  function photoBytes(dataUrl) {
    var s = String(dataUrl || '');
    var i = s.indexOf(',');
    if (i < 0) return 0;
    var b64 = s.slice(i + 1);
    var pad = b64.slice(-2) === '==' ? 2 : (b64.slice(-1) === '=' ? 1 : 0);
    return Math.max(0, Math.round(b64.length * 3 / 4) - pad);
  }

  function readImageFile(file) {
    return new Promise(function (resolve, reject) {
      if (typeof FileReader === 'undefined') { reject(new Error('no-file-reader')); return; }
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = function () { reject(new Error('read')); };
      try { reader.readAsDataURL(file); } catch (e) { reject(e); }
    });
  }

  function loadPhotoImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('decode')); };
      img.src = src;
    });
  }

  /* Canvas가 없는 환경(아주 오래된 브라우저·테스트 러너)이면 null을 돌려주고 원본을 그대로 씁니다. */
  function canvasJpeg(img, max, quality) {
    var w = img.naturalWidth || img.width || 0;
    var h = img.naturalHeight || img.height || 0;
    if (!w || !h) return null;
    var plan = photoPlan(w, h, max);
    var canvas = document.createElement('canvas');
    canvas.width = plan.w;
    canvas.height = plan.h;
    var ctx = null;
    try { ctx = canvas.getContext ? canvas.getContext('2d') : null; } catch (e) { ctx = null; }
    if (!ctx) return null;
    try {
      /* PNG·투명 배경이 JPEG에서 검게 나오지 않게 흰 바탕을 깔고 그립니다. */
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, plan.w, plan.h);
      ctx.drawImage(img, 0, 0, plan.w, plan.h);
      var out = canvas.toDataURL('image/jpeg', quality || PHOTO.quality);
      if (!out || out.indexOf('data:image/jpeg') !== 0) return null;
      return { dataUrl: out, w: plan.w, h: plan.h };
    } catch (e) { return null; }
  }

  /* 파일 1장 → 대기 사진 1건(읽기 + 축소). 실패는 그대로 던져 호출부가 세어 둡니다. */
  function preparePhoto(file, from) {
    var name = String(file.name || '') || (from === 'camera' ? '카메라 촬영' : '사진');
    var type = String(file.type || '');
    if (type && type.indexOf('image/') !== 0) return Promise.reject(new Error('not-image'));
    if (file.size && file.size > PHOTO.maxInput) return Promise.reject(new Error('too-big'));
    return readImageFile(file).then(function (dataUrl) {
      if (!dataUrl) throw new Error('empty');
      return loadPhotoImage(dataUrl).then(function (img) {
        var out = canvasJpeg(img, PHOTO.max, PHOTO.quality);
        var finalUrl = (out && out.dataUrl) ? out.dataUrl : dataUrl;
        return {
          dataUrl: finalUrl,
          name: name,
          from: from === 'camera' ? 'camera' : (from === 'clipboard' ? 'clipboard' : 'gallery'),
          w: out ? out.w : (img.naturalWidth || img.width || 0),
          h: out ? out.h : (img.naturalHeight || img.height || 0),
          bytes: photoBytes(finalUrl),
          resized: !!(out && out.dataUrl)
        };
      });
    });
  }

  function resetPhotoInputs() {
    try { if (el.photoInput) el.photoInput.value = ''; } catch (e) { /* ignore */ }
    try { if (el.cameraInput) el.cameraInput.value = ''; } catch (e) { /* ignore */ }
  }

  /* 고른 파일 여러 장 → 대기 목록. 넘치면 6장까지만 담고 알려 줍니다. */
  function pickPhotos(files, from) {
    var list = [];
    for (var i = 0; i < (files ? files.length : 0); i++) if (files[i]) list.push(files[i]);
    if (!list.length) { resetPhotoInputs(); return; }

    var room = PHOTO_MAX - PHOTO.pending.length;
    if (room <= 0) {
      resetPhotoInputs();
      toast('사진은 최대 ' + PHOTO_MAX + '장까지 첨부할 수 있어요 · 한 장을 빼고 다시 골라 주세요', 3400);
      return;
    }
    var dropped = 0;
    if (list.length > room) {
      dropped = list.length - room;
      list = list.slice(0, room);
    }

    PHOTO.busy = true;
    setPhotoBusy(true);
    resetPhotoInputs();
    var added = 0, failed = 0, lastErr = null;
    var chain = Promise.resolve();
    list.forEach(function (file) {
      chain = chain.then(function () {
        return preparePhoto(file, from).then(function (item) {
          if (PHOTO.pending.length >= PHOTO_MAX) { failed += 1; return; }
          PHOTO.pending.push(item);
          added += 1;
        }, function (err) {
          failed += 1;
          lastErr = err;
        });
      });
    });

    chain.then(function () {
      PHOTO.busy = false;
      setPhotoBusy(false);
      renderPhotoStrip();
      if (!added) {
        var why = lastErr && lastErr.message === 'too-big'
          ? '사진이 너무 커요 · 15MB 이하로 골라 주세요'
          : (lastErr && lastErr.message === 'not-image' ? '사진 파일만 첨부할 수 있어요' : '사진을 읽지 못했어요 · 다른 사진으로 다시 시도해 주세요');
        toast(why, 3400);
        return;
      }
      var bits = [];
      var totalKb = Math.max(1, Math.round(PHOTO.pending.reduce(function (n, p) { return n + p.bytes; }, 0) / 1024));
      bits.push((PHOTO.pending.length > 1 ? '사진 ' + PHOTO.pending.length + '장' : '사진 1장') + ' 준비됐어요' + (PHOTO.pending.length > 1 ? ' · 총 ' + totalKb + 'KB' : ''));
      if (failed) bits.push(failed + '장은 담지 못했어요');
      if (dropped) bits.push('최대 ' + PHOTO_MAX + '장까지만 담았어요');
      bits.push('보내기를 누르면 전송됩니다');
      toast(bits.join(' · '), 3000);
    });
  }

  /* 카메라 촬영은 지금처럼 1장 — 같은 길로 담습니다. */
  function pickPhoto(file, from) {
    if (!file) return;
    pickPhotos([file], from);
  }

  /* ---------------- 📋 클립보드 붙여넣기 (v40) ----------------
     채팅 입력창에서 Ctrl+V(또는 폰의 붙여넣기)로 이미지를 넣으면
     갤러리·카메라와 똑같은 길(pickPhoto)로 들어가 미리보기·전송이 됩니다.
     캡처 도구로 찍은 화면을 파일로 저장하지 않고 그대로 지시에 붙일 수 있습니다.
     글(텍스트) 붙여넣기는 브라우저 기본 동작을 그대로 둡니다. */
  function clipboardImageFiles(ev) {
    var out = [];
    var dt = ev && (ev.clipboardData || ev.data);
    if (!dt) return out;
    var items = dt.items || [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!it || it.kind !== 'file') continue;
      if (it.type && it.type.indexOf('image/') !== 0) continue;
      var f = it.getAsFile ? it.getAsFile() : null;
      if (f) out.push({ file: f, type: it.type || f.type || '' });
    }
    if (!out.length && dt.files) {
      for (var j = 0; j < dt.files.length; j++) {
        var fj = dt.files[j];
        if (fj && (!fj.type || fj.type.indexOf('image/') === 0)) out.push({ file: fj, type: fj.type || '' });
      }
    }
    return out;
  }

  function attachClipboardImage(ev) {
    var found = clipboardImageFiles(ev);
    if (!found.length) return false;         /* 이미지가 없으면 기본 붙여넣기(글자)에 맡깁니다 */
    if (ev.preventDefault) ev.preventDefault();
    if (PHOTO.busy) { toast('사진을 준비하고 있어요 · 잠깐만 기다려 주세요'); return true; }
    /* v55 — 붙여넣은 이미지도 여러 장이면 그만큼 담습니다. */
    var files = found.map(function (f, i) {
      var file = f.file;
      if (!file.name) {
        try {
          var ext = (f.type || 'image/png').split('/')[1] || 'png';
          file = new File([file], '붙여넣은-사진-' + (Date.now() + i) + '.' + ext, { type: f.type || file.type || 'image/png' });
        } catch (e) { /* File 생성자를 못 쓰는 브라우저는 원본 그대로 */ }
      }
      return file;
    });
    pickPhotos(files, 'clipboard');
    return true;
  }

  function setPhotoBusy(on) {
    [el.photoBtn, el.cameraBtn].forEach(function (b) {
      if (!b) return;
      b.classList.toggle('is-busy', !!on);
      b.setAttribute('aria-busy', on ? 'true' : 'false');
    });
    if (el.photoStrip) el.photoStrip.classList.toggle('is-loading', !!on);
  }

  /* v55 — 고른 사진들을 가로 썸네일 줄로 보여 주고, 장마다 ✕ 삭제 단추를 붙입니다. */
  function renderPhotoStrip() {
    var list = PHOTO.pending;
    if (!el.photoStrip) return;
    if (!list.length) {
      el.photoStrip.hidden = true;
      if (el.photoThumbs) el.photoThumbs.innerHTML = '';
      if (el.photoCount) el.photoCount.textContent = '';
      if (el.photoMeta) el.photoMeta.textContent = '';
      setPhotoDbNote();
      return;
    }
    el.photoStrip.hidden = false;
    if (el.photoCount) el.photoCount.textContent = list.length + ' / ' + PHOTO_MAX;
    if (el.photoThumbs) {
      el.photoThumbs.innerHTML = '';
      list.forEach(function (p, i) {
        var cell = document.createElement('div');
        cell.className = 'photo-cell';
        var img = document.createElement('img');
        img.className = 'photo-thumb';
        img.src = p.dataUrl;
        img.alt = '첨부 사진 ' + (i + 1);
        img.decoding = 'async';
        var del = document.createElement('button');
        del.type = 'button';
        del.className = 'photo-cell-del';
        del.setAttribute('data-photo-index', String(i));
        del.setAttribute('aria-label', '첨부 사진 ' + (i + 1) + ' 삭제');
        del.setAttribute('title', '이 사진 빼기');
        del.textContent = '✕';
        cell.appendChild(img);
        cell.appendChild(del);
        el.photoThumbs.appendChild(cell);
      });
    }
    if (el.photoMeta) {
      var totalKb = Math.max(1, Math.round(list.reduce(function (n, p) { return n + p.bytes; }, 0) / 1024));
      var srcs = {};
      list.forEach(function (p) { srcs[p.from] = (srcs[p.from] || 0) + 1; });
      var srcBits = [];
      if (srcs.gallery) srcBits.push('🖼️ ' + srcs.gallery);
      if (srcs.camera) srcBits.push('📷 ' + srcs.camera);
      if (srcs.clipboard) srcBits.push('📋 ' + srcs.clipboard);
      el.photoMeta.textContent = list.length + '장' + (srcBits.length ? ' · ' + srcBits.join(' ') : '') + ' · 총 ' + totalKb + 'KB';
    }
    setPhotoDbNote();
  }

  /* 썸네일의 ✕ — 그 자리만 뺀다(나머지는 그대로 둔다). */
  function removePhotoAt(i) {
    var idx = Number(i);
    if (!isFinite(idx) || idx < 0 || idx >= PHOTO.pending.length) return;
    PHOTO.pending.splice(idx, 1);
    renderPhotoStrip();
    toast(PHOTO.pending.length
      ? '사진 ' + (idx + 1) + '번을 뺐어요 · ' + PHOTO.pending.length + '장 남았습니다'
      : '첨부 사진을 모두 뺐어요', 1800);
  }

  function clearPhoto() {
    PHOTO.pending = [];
    PHOTO.busy = false;
    resetPhotoInputs();
    setPhotoBusy(false);
    renderPhotoStrip();
  }

  /* DB·Storage 준비 상태를 미리보기와 AI 서버 창에 한 줄로 알려 줍니다. */
  function setPhotoDbNote() {
    var note = '', warn = false;
    if (PHOTO.column === false) {
      note = 'DB 준비 전 · 지금은 이 기기에만 표시';
      warn = true;
    } else if (PHOTO.column === true && PHOTO.bucketOk === false) {
      note = '사진 저장소 없음 · 글만 전송됩니다';
      warn = true;
    } else if (PHOTO.column === true) {
      note = '서버 준비됨 · 보내면 4인방에 함께 전달';
    }
    if (el.photoNote) {
      el.photoNote.textContent = note;
      el.photoNote.classList.toggle('warn', warn);
      el.photoNote.hidden = !note;
    }
    if (el.photoDbNote) {
      if (PHOTO.column === false) {
        el.photoDbNote.textContent = '📷 사진 첨부: DB에 image_url 컬럼이 없습니다 · 스키마 SQL을 실행해 주세요';
      } else if (PHOTO.column === true && PHOTO.bucketOk === false) {
        el.photoDbNote.textContent = '📷 사진 첨부: Storage 버킷(office-attachments)이 없습니다 · 스키마 SQL의 Storage 블록을 실행해 주세요';
      } else if (PHOTO.column === true) {
        el.photoDbNote.textContent = '📷 사진 첨부: 서버 준비됨 · office-attachments 버킷에 올라갑니다';
      } else if (SB.connected) {
        el.photoDbNote.textContent = '📷 사진 첨부: 서버 확인 중… (확인 전에는 이 기기에만 저장)';
      } else {
        el.photoDbNote.textContent = '📷 사진 첨부: 서버 연결 전 · 사진은 이 기기에만 저장됩니다';
      }
    }
  }

  /* 라이트박스에서 크게 보기 */
  function photoFileName() {
    var d = new Date();
    return 'jju-office-' + isoDate(d).replace(/-/g, '') + '-' + pad2(d.getHours()) + pad2(d.getMinutes()) + '.jpg';
  }

  /* v55 — image_url 한 칸에서 사진 주소 목록을 꺼냅니다.
     1장이면 [url] 그대로, 2장 이상이면 JSON 배열 문자열을 풀어 씁니다. 깨진 값이면 빈 배열. */
  function photoUrls(m) {
    var v = m && typeof m === 'object' ? m.image_url : m;
    if (!v || typeof v !== 'string') return [];
    if (v.charAt(0) === '[') {
      try {
        var a = JSON.parse(v);
        if (Array.isArray(a)) {
          return a.map(function (u) { return String(u || ''); }).filter(function (u) { return !!u; }).slice(0, PHOTO_MAX);
        }
      } catch (e) { /* 배열 문자열이 아니면 한 장으로 봅니다 */ }
    }
    return [v];
  }

  /* 라이트박스 한 장 그리기(좌우로 넘길 때마다 다시 호출). */
  function paintPhoto() {
    var op = PHOTO.opened;
    if (!op || !op.urls.length) return;
    if (op.index < 0) op.index = op.urls.length - 1;
    if (op.index >= op.urls.length) op.index = 0;
    var url = op.urls[op.index];
    op.url = url;
    op.remote = /^https?:/i.test(url);
    if (el.photoBig) {
      el.photoBig.src = url;
      el.photoBig.alt = op.urls.length > 1
        ? '첨부 사진 ' + (op.index + 1) + ' / ' + op.urls.length
        : '첨부 사진 크게 보기';
    }
    if (el.photoMetaLine) {
      var bits = [op.remote ? '서버 저장' : '이 기기 저장'];
      var meta = op.metas[op.index] || (op.urls.length === 1 ? op.meta : '');
      if (meta) bits.push(meta);
      if (op.when) bits.push(timeLabel(op.when));
      el.photoMetaLine.textContent = bits.join(' · ');
    }
    if (el.photoIndex) {
      el.photoIndex.hidden = op.urls.length < 2;
      el.photoIndex.textContent = (op.index + 1) + ' / ' + op.urls.length;
    }
    [el.photoPrev, el.photoNext].forEach(function (b) { if (b) b.hidden = op.urls.length < 2; });
    if (el.photoDl) {
      el.photoDl.href = url;
      el.photoDl.setAttribute('download', photoFileName());
    }
  }

  /* 좌우 넘김 — 끝에서 반대편으로 돌아갑니다(2장일 때 한 번만 눌러도 보이게). */
  function stepPhoto(dir) {
    var op = PHOTO.opened;
    if (!op || op.urls.length < 2) return;
    op.index = (op.index + dir + op.urls.length) % op.urls.length;
    paintPhoto();
  }

  function openPhoto(m, index) {
    var urls = photoUrls(m);
    if (!urls.length) return;
    var metas = [];
    if (m && typeof m === 'object' && m.image_size) {
      metas = String(m.image_size).split('·').map(function (s) { return s.trim(); });
    }
    var start = Number(index);
    if (!isFinite(start) || start < 0 || start >= urls.length) start = 0;
    PHOTO.opened = {
      urls: urls,
      index: start,
      url: urls[start],
      metas: metas,
      meta: (m && typeof m === 'object' && m.image_size) || '',
      when: (m && typeof m === 'object' && m.created_at) || ''
    };
    paintPhoto();
    if (el.photoModal) el.photoModal.hidden = false;
    if (el.photoCloseBtn && el.photoCloseBtn.focus) { try { el.photoCloseBtn.focus(); } catch (e) { /* ignore */ } }
  }

  function closePhoto() {
    if (!el.photoModal || el.photoModal.hidden) return;
    el.photoModal.hidden = true;
    if (el.photoBig) el.photoBig.removeAttribute('src');
    PHOTO.opened = null;
  }

  /* 서버 사진은 download 속성이 무시되므로(다른 출처) 받아서 blob으로 저장합니다. */
  function savePhotoFile(e) {
    if (!PHOTO.opened) return;
    var url = PHOTO.opened.url;
    if (!PHOTO.opened.remote) return;      /* data: URL 은 download 속성이 그대로 동작 */
    if (e && e.preventDefault) e.preventDefault();
    var went = false;
    function openInstead() {
      if (went) return;
      went = true;
      try { window.open(url, '_blank', 'noopener'); } catch (err) { /* ignore */ }
    }
    try {
      fetch(url).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      }).then(function (blob) {
        if (!window.URL || typeof window.URL.createObjectURL !== 'function') { openInstead(); return; }
        var obj = window.URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = obj;
        a.download = photoFileName();
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { try { window.URL.revokeObjectURL(obj); } catch (err) { /* ignore */ } }, 4000);
      }).catch(openInstead);
    } catch (err) { openInstead(); }
  }

  /* 말풍선 사진 — 1장은 지금까지 그대로, 2장 이상은 2열 격자(v55). */
  function photoNode(m) {
    var urls = photoUrls(m);
    var local = isLocalImage(m.image_url) && PHOTO.remote.indexOf(m.id) === -1;

    function tile(url, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bubble-photo';
      btn.setAttribute('aria-label', urls.length > 1
        ? '사진 ' + (i + 1) + ' / ' + urls.length + ' 크게 보기'
        : '사진 크게 보기');
      var img = document.createElement('img');
      img.src = url;
      img.alt = urls.length > 1 ? '첨부 사진 ' + (i + 1) : '첨부 사진';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', function () { btn.classList.add('is-broken'); });
      btn.appendChild(img);
      if (local && i === 0) {
        var tag = document.createElement('span');
        tag.className = 'bubble-photo-tag';
        tag.textContent = '기기 저장';
        btn.appendChild(tag);
      }
      btn.addEventListener('click', function () { openPhoto(m, i); });
      return btn;
    }

    if (urls.length <= 1) return tile(urls[0] || m.image_url, 0);

    var grid = document.createElement('div');
    grid.className = 'bubble-grid' + (urls.length === 2 ? ' cols-2' : (urls.length % 2 ? ' has-odd' : ''));
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', '첨부 사진 ' + urls.length + '장');
    urls.forEach(function (url, i) { grid.appendChild(tile(url, i)); });
    return grid;
  }

  function dataUrlToBlob(dataUrl) {
    var s = String(dataUrl || '');
    var comma = s.indexOf(',');
    if (comma < 0) throw new Error('bad-data-url');
    var meta = s.slice(0, comma);
    var b64 = s.slice(comma + 1);
    var mime = (meta.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
    var bin = atob(b64);
    var len = bin.length;
    var arr = new Uint8Array(len);
    for (var i = 0; i < len; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  function photoPath() {
    var d = new Date();
    return 'office/' + isoDate(d) + '/' + d.getTime().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
  }

  /* Storage 업로드 → 공개 주소 반환. 실패는 그대로 던져 호출부가 글만 보내게 합니다. */
  function uploadPhoto(photo) {
    var dataUrl = photo && photo.dataUrl;
    if (!dataUrl) return Promise.reject(new Error('no-photo'));
    if (!state.supabase.url || !state.supabase.key) return Promise.reject(new Error('no-server'));
    var path = photoPath();
    var blob;
    try { blob = dataUrlToBlob(dataUrl); } catch (e) { return Promise.reject(e); }
    return fetch(sbBase() + '/storage/v1/object/' + PHOTO.bucket + '/' + path, {
      method: 'POST',
      headers: {
        'apikey': state.supabase.key,
        'Authorization': 'Bearer ' + state.supabase.key,
        'Content-Type': 'image/jpeg',
        'x-upsert': 'true',
        'cache-control': 'max-age=31536000'
      },
      body: blob
    }).then(function (res) {
      if (!res.ok) {
        var err = new Error('HTTP ' + res.status);
        err.status = res.status;
        err.detail = 'storage';
        /* 404(버킷 없음)·403(정책 거부)는 준비 안 됨으로 확정하고, 그 밖은 확인 불가로 둡니다. */
        if (res.status === 404 || res.status === 403) PHOTO.bucketOk = false;
        throw err;
      }
      PHOTO.bucketOk = true;
      return sbBase() + '/storage/v1/object/public/' + PHOTO.bucket + '/' + path;
    });
  }

  /* v55 — 여러 장을 한꺼번에 올립니다. 한 장이 실패해도 나머지는 살리고,
     실패한 자리는 빈 문자열로 돌려 줍니다( 호출부가 올라간 것만 담아 보냅니다 ). */
  function uploadPhotos(list) {
    return Promise.all((list || []).map(function (photo) {
      return uploadPhoto(photo).then(function (url) { return url; }, function (err) {
        if (err && !err.status) err.detail = 'upload';
        return '';
      });
    }));
  }

  function isColumnMissing(err) {
    if (!err) return false;
    var d = String(err.detail || '') + ' ' + String(err.message || '');
    return d.indexOf('42703') !== -1 || d.indexOf('image_url') !== -1 || /column .* does not exist/i.test(d);
  }

  /* 메시지 1건 저장. image_url 컬럼이 없으면 같은 id로 컬럼 없이 한 번 더 시도합니다.
     (컬럼 오류로 실패한 INSERT는 행을 만들지 않으므로 재시도가 중복을 남기지 않습니다) */
  function insertMessage(msg, withImage) {
    var row = {
      id: msg.id,
      room: msg.room,
      author: msg.author,
      author_name: msg.author_name,
      body: msg.body || (msg.image_url ? '📷 사진' : '')
    };
    if (withImage && msg.image_url && !isLocalImage(msg.image_url)) row.image_url = msg.image_url;
    return sbInsert('office_messages', row).catch(function (err) {
      if (!row.image_url) throw err;
      if (!(isColumnMissing(err) || err.status === 400)) throw err;
      PHOTO.column = false;
      setPhotoDbNote();
      var textRow = {
        id: msg.id, room: msg.room, author: msg.author, author_name: msg.author_name,
        body: msg.body || '📷 사진'
      };
      return sbInsert('office_messages', textRow).then(function (r) {
        photoFallbackNote(err);
        return r;
      });
    });
  }

  function photoFallbackNote(err) {
    if (PHOTO.column === false) {
      toast('사진은 이 기기에만 있어요 · DB에 image_url 칸을 만들면 4인방에 함께 전송됩니다', 4600);
    } else if (PHOTO.bucketOk === false) {
      toast('사진 저장소가 아직 없어 글만 전달했어요 · 스키마 SQL의 Storage 블록을 실행해 주세요', 4800);
    } else if (err) {
      toast('사진 업로드가 안 돼 글만 전달했어요 · 잠시 후 다시 시도해 주세요', 3800);
    }
  }

  /* 연결 직후 사진 준비 상태 확인 — 컬럼·버킷이 없어도 조용히 안내만 바꿉니다. */
  function probePhotoColumn() {
    if (!SB.connected || !state.supabase.url || !state.supabase.key) {
      PHOTO.column = null;
      setPhotoDbNote();
      return Promise.resolve(null);
    }
    return fetch(sbBase() + '/rest/v1/office_messages?select=id,image_url&limit=1', { headers: sbHeaders() })
      .then(function (res) {
        if (res.ok) PHOTO.column = true;
        else if (res.status === 400 || res.status === 404) PHOTO.column = false;
        else PHOTO.column = null;
        setPhotoDbNote();
        return PHOTO.column;
      })
      .catch(function () {
        PHOTO.column = null;
        setPhotoDbNote();
        return null;
      });
  }

  /* ---------------- mentions ---------------- */
  function showMentions() {
    el.mentionMenu.hidden = false;
    el.plusBtn.setAttribute('aria-expanded', 'true');
  }

  function hideMentions() {
    el.mentionMenu.hidden = true;
    el.plusBtn.setAttribute('aria-expanded', 'false');
  }

  function insertMention(text) {
    var input = el.chatInput;
    var start = input.selectionStart || 0;
    var end = input.selectionEnd || 0;
    var v = input.value || '';
    var insert = text + ' ';
    input.value = v.slice(0, start) + insert + v.slice(end);
    var pos = start + insert.length;
    input.focus();
    try { input.setSelectionRange(pos, pos); } catch (e) { /* ignore */ }
    hideMentions();
  }

  /* ---------------- theme ---------------- */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    el.themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#14100C' : '#F6EDE0');
    save();
  }

  /* ---------------- 📋 할 일 ---------------- */
  /* Supabase office_tasks 실제 컬럼: id · title · owner · done · due_date · created_at · updated_at
     AI 서버가 붙으면 서버 목록이 기준이고, 연결 전에는 이 기기(localStorage)에만 담깁니다. */

  var TASK_OWNERS = [
    { id: 'boss', label: '대표님 결정' },
    { id: 'director', label: '주드 총괄이사' },
    { id: 'jju1', label: '하루 팀장' },
    { id: 'jju2', label: '다온 과장' },
    { id: 'jju3', label: '로이 대리' }
  ];

  var taskSig = '';
  var taskWrites = 0;        /* 지금 서버로 보내고 있는 할 일 쓰기 수 */
  var lastTaskWriteAt = 0;   /* 마지막 쓰기가 끝난 시각 — 그 전에 떠난 조회 결과는 버립니다 */
  var taskGone = {};         /* 지금 지우는 중인 id — 그 전에 떠난 조회가 돌아와도 목록에 다시 올리지 않습니다 */

  function ownerLabel(id) {
    for (var i = 0; i < TASK_OWNERS.length; i++) {
      if (TASK_OWNERS[i].id === id) return TASK_OWNERS[i].label;
    }
    return TASK_OWNERS[0].label;
  }

  /* ---- 날짜(약속) 도우미 ---- */
  var WEEK_KO = ['일', '월', '화', '수', '목', '금', '토'];

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function isoDate(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function todayISO() { return isoDate(new Date()); }

  function shiftISO(days) {
    var d = new Date();
    d.setDate(d.getDate() + (days || 0));
    return isoDate(d);
  }

  /* 'YYYY-MM-DD'를 new Date(str)로 읽으면 UTC 자정이라 하루 밀립니다. 로컬 자정으로 직접 만듭니다. */
  function parseISODate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return null;
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return isNaN(d.getTime()) ? null : d;
  }

  function dayGap(s) {
    var d = parseISODate(s);
    if (!d) return null;
    var t = parseISODate(todayISO());
    return Math.round((d.getTime() - t.getTime()) / 86400000);
  }

  function dueState(s) {
    if (!s) return 'none';
    var g = dayGap(s);
    if (g === null) return 'none';
    if (g < 0) return 'past';
    if (g === 0) return 'today';
    if (g === 1) return 'tomorrow';
    return 'future';
  }

  function dueLabel(s) {
    var d = parseISODate(s);
    if (!d) return '';
    var g = dayGap(s);
    var md = (d.getMonth() + 1) + '/' + d.getDate() + ' (' + WEEK_KO[d.getDay()] + ')';
    if (g === 0) return '오늘';
    if (g === 1) return '내일';
    if (g === -1) return '어제';
    if (g < -1) return md + ' 지남';
    return md;
  }

  /* 날짜 있는 약속을 날짜순으로 먼저, 같은 날짜면 등록순. 날짜 없는 할 일은 그 뒤에. */
  function byDueThenCreated(a, b) {
    var ad = a.due_date ? dayGap(a.due_date) : null;
    var bd = b.due_date ? dayGap(b.due_date) : null;
    if (ad !== null && bd !== null) {
      if (ad !== bd) return ad - bd;
      return byCreated(a, b);
    }
    if (ad !== null) return -1;
    if (bd !== null) return 1;
    return byCreated(a, b);
  }

  function taskMatchesFilter(t, f) {
    if (f === 'today') {
      if (!t.due_date) return true;      /* 날짜 없는 할 일은 늘 오늘 볼 것 */
      var g = dayGap(t.due_date);
      return g !== null && g <= 0;       /* 오늘 + 지난 날짜 */
    }
    if (f === 'upcoming') {
      if (!t.due_date) return false;
      var gu = dayGap(t.due_date);
      return gu !== null && gu > 0;      /* 내일 이후 예정된 약속 */
    }
    return true;
  }

  function taskFromRow(r) {
    return {
      id: r.id,
      title: r.title || '(제목 없음)',
      owner: PEOPLE[r.owner] ? r.owner : 'boss',
      done: !!r.done,
      due_date: r.due_date || '',
      created_at: r.created_at || new Date().toISOString(),
      updated_at: r.updated_at || ''
    };
  }

  function byCreated(a, b) { return new Date(a.created_at) - new Date(b.created_at); }

  function renderDueControl(t) {
    var wrap = document.createElement('span');
    wrap.className = 'todo-due-wrap';

    var btn = document.createElement('button');
    btn.type = 'button';
    var st = dueState(t.due_date);
    btn.className = 'todo-due ' + (t.due_date ? 'st-' + st : 'none');
    btn.textContent = t.due_date ? dueLabel(t.due_date) : '📅 날짜';
    btn.setAttribute('aria-label', t.due_date
      ? '약속 날짜 ' + t.due_date + ' 바꾸기'
      : '약속 날짜 정하기');
    btn.addEventListener('click', function () { openDueEditor(t, wrap); });
    wrap.appendChild(btn);
    return wrap;
  }

  /* 배지를 누르면 그 자리에서 날짜를 고르고 바로 서버에 반영합니다. */
  function openDueEditor(t, wrap) {
    wrap.innerHTML = '';
    var input = document.createElement('input');
    input.type = 'date';
    input.className = 'todo-due-input';
    input.value = t.due_date || '';
    input.setAttribute('aria-label', '약속 날짜 선택');

    var clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'todo-due-clear';
    clear.textContent = '날짜 없음';
    clear.setAttribute('aria-label', '날짜 없애기');

    var settled = false;
    function settle(val) {
      if (settled) return;
      settled = true;
      if ((val || '') === (t.due_date || '')) renderTasks();
      else setTaskDue(t, val || '');
    }

    input.addEventListener('change', function () { settle(input.value); });
    input.addEventListener('blur', function () {
      setTimeout(function () { if (!settled) settle(input.value); }, 150);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') { settled = true; renderTasks(); }
    });
    clear.addEventListener('click', function () { settled = true; setTaskDue(t, ''); });

    wrap.appendChild(input);
    wrap.appendChild(clear);
    try {
      input.focus();
      if (input.showPicker) input.showPicker();
    } catch (e) { /* picker unavailable on this browser */ }
  }

  function renderTaskRow(t) {
    var li = document.createElement('li');
    li.className = 'todo-item' + (t.done ? ' done' : '');

    var cb = document.createElement('button');
    cb.type = 'button';
    cb.className = 'todo-check';
    cb.setAttribute('aria-label', t.done ? '완료 취소' : '완료 표시');
    cb.setAttribute('aria-pressed', t.done ? 'true' : 'false');
    cb.textContent = '✓';
    cb.addEventListener('click', function () { toggleTask(t); });

    var body = document.createElement('div');
    body.className = 'todo-body';

    var tx = document.createElement('span');
    tx.className = 'todo-text';
    tx.textContent = t.title;
    body.appendChild(tx);

    var meta = document.createElement('span');
    meta.className = 'todo-meta';
    var owner = document.createElement('span');
    owner.className = 'todo-owner ow-' + (t.owner || 'boss');
    owner.textContent = ownerLabel(t.owner) + (t.unsynced ? ' · 기기에만' : '');
    meta.appendChild(owner);
    meta.appendChild(renderDueControl(t));
    body.appendChild(meta);

    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'todo-del';
    del.setAttribute('aria-label', '할 일 삭제');
    del.textContent = '✕';
    del.addEventListener('click', function () { removeTask(t); });

    li.appendChild(cb);
    li.appendChild(body);
    li.appendChild(del);
    return li;
  }

  function emptyTaskRow(text) {
    var li = document.createElement('li');
    li.className = 'todo-empty';
    li.textContent = text;
    return li;
  }

  function renderTasks() {
    if (!el.taskOpenList || !el.taskDoneList) return;

    var f = state.taskFilter || 'all';
    /* v48: [결재] 접두어가 붙은 행은 결재함 몫이라 할 일 목록에서 뺍니다.
       v55: 유튜브 스냅샷(__YT_SNAPSHOT__) 행은 채널 분석 카드 몫이라 마찬가지로 뺍니다.
       v56: 블로그 스냅샷(__BLOG_SNAPSHOT__) 행도 블로그 RSS 카드 몫이라 함께 뺍니다. */
    var plain = state.tasks.filter(function (t) { return !apvParse(t.title) && !isSnapshotRow(t); });
    var openAll = plain.filter(function (t) { return !t.done; });
    var doneAll = plain.filter(function (t) { return t.done; });
    var open = openAll.filter(function (t) { return taskMatchesFilter(t, f); }).sort(byDueThenCreated);
    var done = doneAll.filter(function (t) { return taskMatchesFilter(t, f); })
      .sort(function (a, b) { return byCreated(b, a); });

    el.taskOpenList.innerHTML = '';
    if (open.length) {
      open.forEach(function (t) { el.taskOpenList.appendChild(renderTaskRow(t)); });
    } else {
      el.taskOpenList.appendChild(emptyTaskRow(f === 'upcoming'
        ? '예정된 약속이 없습니다. 위에서 날짜를 골라 추가해 보세요.'
        : (f === 'today' ? '오늘·날짜 없는 할 일이 없습니다.' : '진행 중인 할 일이 없습니다. 위에 한 줄 추가해 보세요.')));
    }

    el.taskDoneList.innerHTML = '';
    if (done.length) {
      done.forEach(function (t) { el.taskDoneList.appendChild(renderTaskRow(t)); });
    } else {
      el.taskDoneList.appendChild(emptyTaskRow('완료한 일이 아직 없습니다.'));
    }

    var todayN = 0, soonN = 0, pastN = 0, noneN = 0;
    openAll.forEach(function (t) {
      var st = dueState(t.due_date);
      if (st === 'today') todayN += 1;
      else if (st === 'tomorrow' || st === 'future') soonN += 1;
      else if (st === 'past') pastN += 1;
      else noneN += 1;
    });

    el.taskBadge.textContent = '진행 중 ' + openAll.length + '건';
    el.taskOpenCount.textContent = open.length + '건';
    el.taskDoneCount.textContent = done.length + '건';

    var bits = ['오늘 ' + todayN + '건', '예정 ' + soonN + '건'];
    if (pastN) bits.push('지남 ' + pastN + '건');
    bits.push('날짜 없음 ' + noneN + '건', '완료 ' + doneAll.length + '건');
    el.taskSummary.textContent = bits.join(' · ');

    if (el.taskFilter) {
      el.taskFilter.querySelectorAll('button[data-filter]').forEach(function (b) {
        var k = b.dataset.filter || 'all';
        b.classList.toggle('active', k === f);
        b.setAttribute('aria-pressed', k === f ? 'true' : 'false');
      });
    }
    if (el.tfAll) el.tfAll.textContent = openAll.length;
    if (el.tfToday) el.tfToday.textContent = openAll.filter(function (t) { return taskMatchesFilter(t, 'today'); }).length;
    if (el.tfUp) el.tfUp.textContent = openAll.filter(function (t) { return taskMatchesFilter(t, 'upcoming'); }).length;

    el.taskSyncNote.textContent = SB.connected
      ? 'AI 서버 연결됨 · 4인방과 실시간 공유 중'
      : '이 기기에만 저장 · AI 서버를 연결하면 4인방과 실시간 공유';
    if (el.taskServerChip) el.taskServerChip.textContent = SB.connected ? '서버 연동' : '기기 저장';

    taskSig = state.tasks.map(function (t) {
      return t.id + ':' + (t.done ? 1 : 0) + ':' + (t.unsynced ? 1 : 0) + ':' + t.title + ':' + (t.owner || '') + ':' + (t.due_date || '');
    }).join('|');
    save();
    renderPcSide();
  }

  function taskWrite(promise) {
    taskWrites += 1;
    function done() {
      taskWrites -= 1;
      lastTaskWriteAt = Date.now();
    }
    return promise.then(function (r) { done(); return r; }, function (e) { done(); throw e; });
  }

  function addTask(title, owner, dueDate) {
    var due = /^\d{4}-\d{2}-\d{2}$/.test(String(dueDate || '')) ? dueDate : '';
    var t = {
      id: uid(),
      title: title,
      owner: PEOPLE[owner] ? owner : 'boss',
      done: false,
      due_date: due,
      created_at: new Date().toISOString()
    };
    state.tasks.push(t);
    renderTasks();
    var what = due ? '약속(' + dueLabel(due) + ')으로 담았어요' : '할 일로 담았어요';
    if (!SB.connected) { toast(what + ' · 이 기기에 저장'); return; }
    taskWrite(sbInsert('office_tasks', { id: t.id, title: t.title, owner: t.owner, done: false, due_date: due || null }))
      .then(function () { return pullTasks(); })
      .catch(function () {
        t.unsynced = true;
        renderTasks();
        toast('서버 저장 실패 · 이 기기에만 담아 뒀어요');
      });
  }

  /* 입력줄의 날짜 칸·빠른 칩(오늘·내일·날짜 없음) 동기화 */
  function setDueInput(v) {
    if (el.taskDue) el.taskDue.value = v || '';
    syncDueChips();
  }

  function syncDueChips() {
    var v = el.taskDue ? el.taskDue.value : '';
    var st = v ? dueState(v) : 'none';
    if (el.taskDueBox) el.taskDueBox.classList.toggle('has-date', !!v);
    if (!el.taskDueChips) return;
    el.taskDueChips.querySelectorAll('button[data-due]').forEach(function (b) {
      var k = b.dataset.due;
      var on = (k === 'today' && st === 'today') || (k === 'tomorrow' && st === 'tomorrow') ||
               (k === 'none' && st === 'none');
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* 기존 항목의 날짜만 바꾸기·지우기 */
  function setTaskDue(t, due) {
    var cur = liveTask(t);
    var prev = cur.due_date || '';
    var next = /^\d{4}-\d{2}-\d{2}$/.test(String(due || '')) ? due : '';
    if (next === prev) { renderTasks(); return; }
    cur.due_date = next;
    renderTasks();
    if (cur.unsynced || !SB.connected) {
      toast(next ? dueLabel(next) + ' 약속으로 바꿨어요 · 이 기기에만' : '날짜를 지웠어요 · 이 기기에만');
      return;
    }
    taskWrite(sbPatch('office_tasks', cur.id, { due_date: next || null, updated_at: new Date().toISOString() }))
      .then(function () { return pullTasks().catch(function () {}); })
      .catch(function () {
        cur.due_date = prev;
        renderTasks();
        toast('서버 반영 실패 · AI 서버 연결을 확인해 주세요');
      });
  }

  /* 4.5초 조회가 돌면서 항목 객체가 새로 만들어지면, 화면이 들고 있던 옛 객체 대신
     지금 목록에 있는 같은 id의 항목을 고쳐야 합니다. */
  function liveTask(t) {
    for (var i = 0; i < state.tasks.length; i++) {
      if (state.tasks[i].id === t.id) return state.tasks[i];
    }
    return t;
  }

  function toggleTask(t) {
    var cur = liveTask(t);
    var next = !cur.done;
    cur.done = next;
    renderTasks();
    if (!SB.connected) return;
    taskWrite(sbPatch('office_tasks', t.id, { done: next, updated_at: new Date().toISOString() }))
      .catch(function () {
        cur.done = !next;
        renderTasks();
        toast('서버 반영 실패 · AI 서버 연결을 확인해 주세요');
      });
  }

  function removeTask(t) {
    var cur = liveTask(t);
    var idx = state.tasks.indexOf(cur);
    taskGone[t.id] = Date.now();
    state.tasks = state.tasks.filter(function (x) { return x.id !== t.id; });
    renderTasks();
    if (!SB.connected) return;
    taskWrite(sbDelete('office_tasks', t.id)).then(function () {
      /* 서버에서 지워진 걸 확인한 뒤에 이 id를 풀어 줍니다(그 사이 조회가 와도 부활하지 않게) */
      lastTaskWriteAt = Date.now();
    }).catch(function () {
      delete taskGone[t.id];
      var back = state.tasks.some(function (x) { return x.id === cur.id; });
      if (!back) {
        if (idx >= 0) state.tasks.splice(idx, 0, cur);
        else state.tasks.push(cur);
      }
      renderTasks();
      toast('서버 삭제 실패 · 연결을 확인해 주세요');
    });
  }

  /* 서버 rows -> 화면. 서버에 아직 못 올린 항목(unsynced)은 목록에 남겨 둡니다. */
  function applyServerTasks(rows) {
    var now = Date.now();
    Object.keys(taskGone).forEach(function (id) {
      if (now - taskGone[id] > 20000) delete taskGone[id];
    });
    /* v55~ — 유튜브·블로그 스냅샷 행은 할 일·결재함·대시보드 어디에도 넣지 않고
       각 카드 쪽으로만 넘깁니다(목록·집계 오염 방지). */
    ytIngest(rows);
    blogIngest(rows);
    var list = rows.filter(function (r) { return !taskGone[r.id] && !isSnapshotRow(r); }).map(taskFromRow);
    state.tasks.forEach(function (t) {
      if (!t.unsynced) return;
      var dup = list.some(function (x) { return x.id === t.id; });
      if (!dup) list.push(t);
    });
    list.sort(byCreated);
    var sig = list.map(function (t) {
      return t.id + ':' + (t.done ? 1 : 0) + ':' + (t.unsynced ? 1 : 0) + ':' + t.title + ':' + (t.owner || '') + ':' + (t.due_date || '') + ':' + (t.updated_at || '');
    }).join('|');
    state.tasks = list;
    if (sig === taskSig) { seedApprovals(); return; }
    renderTasks();
    renderApprovals();
    renderAskList();
    seedApprovals();
  }

  function pullTasks() {
    if (!SB.connected) return Promise.resolve(false);
    var askedAt = Date.now();
    var cols = 'id,title,owner,done,due_date,created_at,updated_at';
    var base = '/rest/v1/office_tasks?select=' + cols + '&order=created_at.asc&limit=500';
    /* v55~ — 유튜브·블로그 스냅샷 행은 title 에 JSON 을 담고 있어 6초마다 같이 받으면 통신량이 커집니다.
       서버에서 두 종류를 먼저 걸러 받고, 서버가 이 문법을 모르면(400) 필터 없이 한 번 더 받습니다. */
    var filtered = base + '&title=not.like.' + encodeURIComponent(YT_MARK + '*') +
      '&title=not.like.' + encodeURIComponent(BLOG_MARK + '*') +
      '&title=not.like.' + encodeURIComponent(SRC_MARK + '*');
    return sbRequest(filtered).catch(function () { return sbRequest(base); })
      .then(function (rows) {
        if (!Array.isArray(rows)) return false;
        /* 방금 내가 보낸 쓰기보다 먼저 떠난 조회는 옛 값이므로 화면에 반영하지 않습니다 */
        if (taskWrites > 0 || askedAt < lastTaskWriteAt) return false;
        applyServerTasks(rows);
        return true;
      });
  }

  /* ---------------- 📺 유튜브 채널 분석 (v55) ----------------
     본부가 office_tasks 에 남기는 실측 스냅샷을 읽어 #view-youtube 맨 위에 채널 분석 카드로 그립니다.
     새 테이블·DDL 없이 기존 테이블만 씁니다.
       · 실제 저장 형식(2026-12-02 본부 확정): title = '__YT_SNAPSHOT__:' + JSON.stringify(snapshot)
         — 행 id 344dfd37-d2e2-4b26-a8d1-304c3ee8e5bb, owner 'director', done true
       · 레거시 호환: title 이 정확히 '__YT_SNAPSHOT__' 이고 JSON 이 detail 등 다른 칸에 있는 경우도 읽습니다.
       · 키 이름이 조금 달라도(subscribers/subscriberCount/구독자 …) 받아들이도록 별칭으로 파싱합니다.
       · 스냅샷이 없거나 일부 칸이 비어 있어도 화면이 깨지지 않도록 모두 '—' 폴백을 둡니다.
     이 행은 할 일·결재함·대시보드 집계에서 모두 제외합니다(v56 부터 isSnapshotRow 로 함께 판별). */

  var YT_MARK = '__YT_SNAPSHOT__';
  var BLOG_MARK = '__BLOG_SNAPSHOT__';   /* v56 — 블로그 RSS 스냅샷 행(같은 office_tasks 테이블) */
  var YT_LS = 'jju-office-yt-snapshot-v1';
  var YT = {
    data: null,        /* 정규화된 분석 값 */
    raw: null,         /* 스냅샷 원본 JSON(기기 저장용) */
    stamp: '',         /* 스냅샷 기준 시각 */
    prev: null,        /* 직전 스냅샷 숫자(증감 계산) */
    source: 'none',    /* none | server | cache */
    error: '',
    _sig: ''
  };

  /* title 이 '__YT_SNAPSHOT__' 로 시작하면(또는 그 문자열을 품으면) 스냅샷 행 */
  function isYtRow(row) {
    return String((row && row.title) || '').indexOf(YT_MARK) !== -1;
  }

  /* v56 — 집계 제외 판별은 유튜브·블로그 스냅샷을 한 번에 봅니다(공통 헬퍼).
     이 두 행은 할 일·결재함·대시보드·PC 사이드 어디에도 넣지 않습니다.
     v58 — 소싱 상태 행(__SOURCING_STATE__)도 같은 시스템 행이라 함께 뺍니다.
     v60 — 소싱 시트 스냅샷 행(__SOURCING_SNAPSHOT__)도 소싱탭 몫이라 함께 뺍니다. */
  function isSnapshotRow(row) {
    var t = String((row && row.title) || '');
    return t.indexOf(YT_MARK) !== -1 || t.indexOf(BLOG_MARK) !== -1 ||
      t.indexOf(SRC_MARK) !== -1 || t.indexOf(SRC_SNAP_MARK) !== -1;
  }

  /* 행 어디에 담겨 있어도 JSON 을 찾아냅니다(칸이 늘어나도 그대로 동작). */
  function ytJsonFrom(row) {
    if (!row || typeof row !== 'object') return null;
    var keys = ['detail', 'payload', 'snapshot', 'data', 'meta', 'json', 'value', 'body', 'content', 'note', 'description', 'extra', 'due_date'];
    for (var i = 0; i < keys.length; i++) {
      var v = row[keys[i]];
      if (v === null || v === undefined || v === '') continue;
      if (typeof v === 'object') return v;
      var s = String(v).trim();
      if (s.charAt(0) === '{' || s.charAt(0) === '[') {
        try { return JSON.parse(s); } catch (e) { /* 다음 칸 */ }
      }
    }
    /* title 뒤에 이어 붙인 JSON — '__YT_SNAPSHOT__:{"subscribers":155,…}' */
    var t = String(row.title || '');
    var at = t.indexOf(YT_MARK);
    if (at >= 0) {
      var rest = t.slice(at + YT_MARK.length).replace(/^\s*[:=]?\s*/, '').trim();
      if (rest.charAt(0) === '{' || rest.charAt(0) === '[') {
        try { return JSON.parse(rest); } catch (e) { /* JSON 아님 */ }
      }
    }
    return null;
  }

  /* 키 이름 정규화(대소문자·공백·_·- 무시) 후 첫 번째 값 */
  function ytPick(obj, names) {
    if (!obj || typeof obj !== 'object') return null;
    var map = {};
    Object.keys(obj).forEach(function (k) { map[String(k).toLowerCase().replace(/[\s_-]/g, '')] = obj[k]; });
    for (var i = 0; i < names.length; i++) {
      var key = String(names[i]).toLowerCase().replace(/[\s_-]/g, '');
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        var v = map[key];
        if (v !== null && v !== undefined && v !== '') return v;
      }
    }
    return null;
  }

  /* '155' · '1,234' · '1.3천' · '조회수 2.8천회' · '1.2K' · '2.4M' → 숫자 */
  function ytNum(v) {
    if (typeof v === 'number') return isFinite(v) ? Math.round(v) : null;
    if (v === null || v === undefined) return null;
    var s = String(v).replace(/[,\s]/g, '');
    if (!s) return null;
    var m = s.match(/([0-9]+(?:\.[0-9]+)?)\s*(억|만|천|[kKmM])?/);
    if (!m) return null;
    var n = parseFloat(m[1]);
    if (!isFinite(n)) return null;
    var u = m[2] || '';
    if (u === '억') n *= 100000000;
    else if (u === '만') n *= 10000;
    else if (u === '천' || u === 'k' || u === 'K') n *= 1000;
    else if (u === 'm' || u === 'M') n *= 1000000;
    return Math.round(n);
  }

  /* 평균처럼 소수점이 의미 있는 값 — 반올림하지 않습니다. */
  function ytDec(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = typeof v === 'number' ? v : parseFloat(String(v).replace(/[,\s회]/g, ''));
    return isFinite(n) ? n : null;
  }

  /* ISO·YYYY-MM-DD·'9일 전'·'2주 전'·'3개월 전' → Date */
  function ytDate(v, now) {
    if (v === null || v === undefined || v === '') return null;
    if (typeof v === 'number') {
      var ms = v < 1e12 ? v * 1000 : v;
      var dn = new Date(ms);
      return isNaN(dn.getTime()) ? null : dn;
    }
    var s = String(v).trim();
    var d = new Date(s);
    if (!isNaN(d.getTime())) return d;
    var m = s.match(/([0-9]+)\s*(분|시간|일|주|개월|달|년)\s*전/);
    if (m) {
      var n = parseInt(m[1], 10);
      var unit = m[2];
      var mult = unit === '분' ? 60000 : unit === '시간' ? 3600000 : unit === '일' ? 86400000
        : unit === '주' ? 7 * 86400000 : (unit === '개월' || unit === '달') ? 30 * 86400000 : 365 * 86400000;
      return new Date((now ? now.getTime() : Date.now()) - n * mult);
    }
    return null;
  }

  /* 영상·쇼츠 한 편 정리 */
  function ytItem(v, i, now) {
    if (!v || typeof v !== 'object') return null;
    var title = ytPick(v, ['title', 'name', '제목']) || ('영상 ' + (i + 1));
    var id = ytPick(v, ['videoId', 'video_id', 'id']);
    var url = ytPick(v, ['url', 'link', 'watchUrl', 'watch_url']);
    if (!url && id && /^[\w-]{6,}$/.test(String(id))) url = 'https://www.youtube.com/watch?v=' + encodeURIComponent(String(id));
    var viewsText = ytPick(v, ['viewsText', 'views_text', 'viewsLabel', '조회수표기']);
    var whenRaw = ytPick(v, ['publishedAt', 'published_at', 'publishedText', 'published_text', 'published', 'uploadDate', 'upload_date', 'date', 'uploadedAt', 'relative', 'when', '게시일', '업로드']);
    var views = ytNum(ytPick(v, ['views', 'viewCount', 'view_count', '조회수', '조회']));
    if (views === null && viewsText) views = ytNum(viewsText);
    var date = ytDate(whenRaw, now);
    return {
      id: id ? String(id) : '',
      title: String(title),
      views: views,
      viewsText: viewsText ? String(viewsText) : '',
      whenText: whenRaw ? String(whenRaw) : '',
      date: date,
      type: String(ytPick(v, ['type', 'kind']) || ''),
      url: url ? String(url) : ''
    };
  }

  /* 어떤 모양의 JSON 이 와도 화면이 쓰는 한 모양으로 정리합니다. */
  function ytNormalize(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    var root = raw;
    var now = new Date();

    var subs = ytNum(ytPick(root, ['subscribers', 'subscriberCount', 'subscriber_count', 'subs', 'subCount', '구독자', '구독자수']));
    var prevSubs = ytNum(ytPick(root, ['prevSubscribers', 'prev_subscribers', 'previousSubscribers', 'previous_subscribers', 'lastSubscribers', '직전구독자']));
    var videoCount = ytNum(ytPick(root, ['videoCount', 'video_count', 'videosCount', 'totalVideos', 'total_video_count', 'videoTotal', '동영상수', '영상수']));
    var longCount = ytNum(ytPick(root, ['longCount', 'long_count', 'longFormCount', 'long_form_count', '롱폼수']));
    var shortsCount = ytNum(ytPick(root, ['shortsCount', 'shorts_count', 'shortCount', 'short_count', '쇼츠수']));
    var totalViews = ytNum(ytPick(root, ['sampledTotalViews', 'sampled_total_views', 'totalViews', 'total_views', 'totalViewCount', 'total_view_count', '표본총조회수', '표본조회수']));
    var avgViews = ytDec(ytPick(root, ['avgLongViews', 'avg_long_views', 'averageViews', 'avgViews', 'average_view_count', '롱폼평균', '평균조회수']));

    var vlist = ytPick(root, ['recentVideos', 'recent_videos', 'videos', 'items', 'latestVideos', 'recent', 'list']);
    if (!Array.isArray(vlist)) {
      var wrap = vlist && typeof vlist === 'object' ?ytPick(vlist, ['items', 'list', 'videos']) : null;
      vlist = Array.isArray(wrap) ? wrap : [];
    }
    var slist = ytPick(root, ['recentShorts', 'recent_shorts', 'shorts', 'shortsList']);
    if (!Array.isArray(slist)) slist = [];

    var videos = vlist.map(function (v, i) { return ytItem(v, i, now); }).filter(function (v) { return !!v; });
    var shorts = slist.map(function (v, i) { return ytItem(v, i, now); }).filter(function (v) { return !!v; });

    if (videoCount === null && (videos.length || shorts.length)) videoCount = videos.length + shorts.length;
    if (longCount === null && videos.length) longCount = videos.length;
    if (shortsCount === null && shorts.length) shortsCount = shorts.length;

    var top = ytItem(ytPick(root, ['topVideo', 'top_video', 'bestVideo', '최고편']), 0, now);
    var low = ytItem(ytPick(root, ['lowVideo', 'low_video', 'worstVideo', '최저편']), 0, now);

    /* 최고·최저가 따로 없으면 최근 영상에서 계산 */
    if (!top || !low) {
      var pool = videos.concat(shorts).filter(function (v) { return v.views !== null; });
      var b = null, w = null;
      pool.forEach(function (v) {
        if (!b || v.views > b.views) b = v;
        if (!w || v.views < w.views) w = v;
      });
      if (b && w && b !== w) { top = top || b; low = low || w; }
    }

    /* 최근 영상 평균(조회수가 모두 있으면) */
    var recentAvg = null;
    if (videos.length && videos.every(function (v) { return v.views !== null; })) {
      var sum = 0;
      videos.forEach(function (v) { sum += v.views; });
      recentAvg = Math.round(sum / videos.length);
    }

    /* 최근 영상 평균 업로드 간격(상대시각이 해석되는 앞 몇 편) */
    var intervalDays = null;
    var withDates = videos.filter(function (v) { return !!v.date; });
    if (withDates.length >= 3) {
      var gaps = 0;
      for (var i = 1; i < withDates.length; i++) gaps += (withDates[i - 1].date - withDates[i].date) / 86400000;
      var avgGap = gaps / (withDates.length - 1);
      if (isFinite(avgGap) && avgGap > 0) intervalDays = Math.round(avgGap * 10) / 10;
    }

    var capturedRaw = ytPick(root, ['capturedAt', 'captured_at', 'snapshotAt', 'snapshot_at', 'updatedAt', 'updated_at', 'generatedAt', 'measuredAt', 'timestamp', 'at', 'date']);
    var capturedAt = ytDate(capturedRaw, now);
    var channel = ytPick(root, ['channel', 'channelHandle', 'handle']);
    var channelName = ytPick(root, ['channelName', 'channel_name', 'name', 'title']);

    return {
      channel: channel && typeof channel !== 'object' ? String(channel) : '',
      channelName: channelName && typeof channelName !== 'object' ? String(channelName) : '',
      subs: subs,
      prevSubs: prevSubs,
      videoCount: videoCount,
      longCount: longCount,
      shortsCount: shortsCount,
      totalViews: totalViews,
      avgViews: avgViews,
      recentAvg: recentAvg,
      top: top,
      low: low,
      videos: videos,
      shorts: shorts,
      recent: videos,
      intervalDays: intervalDays,
      capturedAt: capturedAt,
      capturedText: capturedAt ? '' : (capturedRaw ? String(capturedRaw) : ''),
      delta: null
    };
  }

  function ytDelta(data, prev) {
    if (!data) return null;
    function diff(a, b) { return (a === null || a === undefined || b === null || b === undefined) ? null : a - b; }
    var d = {
      subs: diff(data.subs, data.prevSubs !== null && data.prevSubs !== undefined ? data.prevSubs : (prev ? prev.subs : null)),
      videoCount: diff(data.videoCount, prev ? prev.videoCount : null),
      totalViews: diff(data.totalViews, prev ? prev.totalViews : null)
    };
    if (d.subs === null && d.videoCount === null && d.totalViews === null) return null;
    return d;
  }

  function ytLoadCache() {
    try {
      var s = JSON.parse(localStorage.getItem(YT_LS) || 'null');
      return (s && typeof s === 'object') ? s : null;
    } catch (e) { return null; }
  }

  function ytSaveCache(data, raw, stamp) {
    try {
      var old = ytLoadCache() || { history: [] };
      var hist = Array.isArray(old.history) ? old.history : [];
      var key = stamp || (data.capturedAt ? data.capturedAt.toISOString() : '');
      var entry = {
        key: key, subs: data.subs, videoCount: data.videoCount, totalViews: data.totalViews,
        avgViews: data.avgViews, at: data.capturedAt ? data.capturedAt.toISOString() : ''
      };
      if (!hist.length || hist[hist.length - 1].key !== key) hist.push(entry);
      if (hist.length > 30) hist = hist.slice(-30);
      localStorage.setItem(YT_LS, JSON.stringify({
        key: key,
        raw: raw || null,
        savedAt: new Date().toISOString(),
        history: hist
      }));
    } catch (e) { /* 저장 한도·프라이빗 모드 — 화면은 그대로 둡니다 */ }
  }

  /* 서버에서 __YT_SNAPSHOT__ 행을 찾아 분석 값으로 바꿉니다. */
  function ytIngest(rows) {
    var hits = (Array.isArray(rows) ? rows : []).filter(isYtRow);
    if (!hits.length) return false;
    hits.sort(function (a, b) {
      return new Date(b.updated_at || b.created_at || 0) - new Date(a.updated_at || a.created_at || 0);
    });
    var row = hits[0];
    var raw = ytJsonFrom(row);
    if (!raw) { YT.error = 'json'; return false; }
    var data = ytNormalize(raw);
    if (!data) { YT.error = 'shape'; return false; }

    var stamp = data.capturedAt ? data.capturedAt.toISOString() : (row.updated_at || row.created_at || '');
    if (data.capturedAt && row.updated_at) {
      /* 스냅샷 자체에 실측 시각이 있으면 그 값을 씁니다(행 저장 시각과 다를 수 있음). */
      stamp = data.capturedAt.toISOString();
    }

    var cached = ytLoadCache();
    var prev = null;
    if (cached && Array.isArray(cached.history)) {
      for (var i = cached.history.length - 1; i >= 0; i--) {
        if (cached.history[i].key !== stamp) { prev = cached.history[i]; break; }
      }
    }
    data.delta = ytDelta(data, prev);

    var sig = JSON.stringify([data.subs, data.prevSubs, data.videoCount, data.totalViews, data.avgViews, data.capturedAt,
      data.videos.map(function (v) { return [v.title, v.views, v.whenText]; }),
      data.shorts.map(function (v) { return [v.title, v.views, v.whenText]; })]);
    var same = (YT.source === 'server' && YT._sig === sig && YT.stamp === stamp);
    YT.data = data; YT.raw = raw; YT.stamp = stamp; YT.prev = prev; YT.source = 'server'; YT.error = ''; YT._sig = sig;
    ytSaveCache(data, raw, stamp);
    if (!same) renderYt();
    return true;
  }

  function ytFromCache() {
    if (YT.source === 'server' && YT.data) return true;      /* 서버 값이 더 최신 */
    var s = ytLoadCache();
    if (!s) return false;
    var data = s.raw ? ytNormalize(s.raw) : null;
    if (!data) return false;
    var hist = Array.isArray(s.history) ? s.history : [];
    var prev = null;
    for (var i = hist.length - 1; i >= 0; i--) {
      if (hist[i].key !== s.key) { prev = hist[i]; break; }
    }
    data.delta = ytDelta(data, prev);
    YT.data = data; YT.raw = s.raw; YT.stamp = s.key || ''; YT.prev = prev; YT.source = 'cache';
    return true;
  }

  /* 채널 분석 카드만 새로 받기(할 일 조회와 별개, 유튜브 탭을 열 때·새로고침 버튼). */
  function pullYtSnapshot() {
    if (!SB.connected) return Promise.resolve(false);
    var path = '/rest/v1/office_tasks?select=*&order=updated_at.desc&limit=100';
    return sbRequest(path).then(function (rows) {
      if (!Array.isArray(rows)) return false;
      return ytIngest(rows);
    });
  }

  /* ---------------- v57 — 유튜브 Data API 실시간 연동 (모듈 · 폴백 우선) ----------------
     window.JjuYouTubeApi(로이 대리 v57.1.0)가 있으면 실시간 API 를 쓰고, 모듈이 없거나
     키·Edge Function 이 없어 실패하면 v56 스냅샷 경로(__YT_SNAPSHOT__)로 조용히 돌아갑니다.
       · 상태 칩: 'YouTube API 실시간' / '실측 스냅샷' / '지난 스냅샷' / '스냅샷 대기'
       · API 키는 모듈이 이 기기 localStorage 에만 두고, 화면에는 마스킹 값만 그립니다.
       · 비교 채널·검색은 API 가 살아 있을 때만 조회하고, 실패는 토스트 한 줄로 끝냅니다. */

  var YT_HANDLE_DEFAULT = '@JJU_E-Commerce';
  var YT_CH_LS = 'jju-office-yt-channels-v1';
  var YTCH = { list: [YT_HANDLE_DEFAULT], active: YT_HANDLE_DEFAULT, info: {}, busy: '' };

  function ytApi() { return window.JjuYouTubeApi || null; }

  /* 서버가 없어도 이 기기에 키가 있으면 유튜브는 실시간으로 받을 수 있습니다. */
  function ytCanPull() {
    if (SB.connected) return true;
    var mod = ytApi();
    return !!(mod && typeof mod.hasApiKey === 'function' && mod.hasApiKey());
  }

  /* 핸들 · 채널 주소 · 채널 ID 를 하나의 표기로 */
  function ytChannelNorm(v) {
    var s = String(v || '').trim().replace(/\s+/g, '');
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) {
      var m = s.match(/youtube\.com\/(@[A-Za-z0-9._-]+)/i);
      if (m) return m[1].replace(/[.,]+$/, '');
      var c = s.match(/youtube\.com\/channel\/(UC[A-Za-z0-9_-]+)/i);
      if (c) return c[1];
      return '';
    }
    if (/^UC[A-Za-z0-9_-]{20,}$/.test(s)) return s;
    s = s.replace(/[.,;]+$/, '');
    return s.charAt(0) === '@' ? s : '@' + s;
  }

  function ytChannelLoad() {
    try {
      var s = JSON.parse(localStorage.getItem(YT_CH_LS) || 'null');
      if (!s || typeof s !== 'object') return;
      var out = [YT_HANDLE_DEFAULT];
      (Array.isArray(s.list) ? s.list : []).forEach(function (h) {
        var n = ytChannelNorm(h);
        if (n && out.indexOf(n) === -1) out.push(n);
      });
      YTCH.list = out;
      var act = ytChannelNorm(s.active);
      YTCH.active = out.indexOf(act) !== -1 ? act : YT_HANDLE_DEFAULT;
      if (s.info && typeof s.info === 'object') {
        YTCH.info = {};
        out.forEach(function (h) { if (s.info[h] && typeof s.info[h] === 'object') YTCH.info[h] = s.info[h]; });
      }
    } catch (e) { /* 기기 저장을 읽지 못해도 기본 채널로 동작 */ }
  }

  function ytChannelSave() {
    try {
      localStorage.setItem(YT_CH_LS, JSON.stringify({ list: YTCH.list, active: YTCH.active, info: YTCH.info }));
    } catch (e) { /* 저장 한도·프라이빗 모드 — 화면은 그대로 */ }
  }

  function ytShortStamp(v) {
    var d = ytDate(v);
    if (!d) return '';
    return ytDateLabel(d) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  /* 채널 하나의 마지막 조회 결과를 기억합니다(비교 카드용). */
  function ytChannelRemember(handle, r) {
    var info = { source: 'none', error: '' };
    var n = r && r.normalized ? r.normalized : null;
    if (r && !r.isFallback && n) {
      info = { name: n.channelName || '', subs: n.subs, videos: n.videoCount, longs: n.longCount,
        shorts: n.shortsCount, views: n.totalViews, avg: n.avgViews, source: 'live', at: r.fetchedAt || '' };
    } else if (r && r.isFallback && n && handle === YT_HANDLE_DEFAULT) {
      /* 기본 채널은 스냅샷 값도 같은 채널 것이라 그대로 기억합니다. */
      info = { name: n.channelName || '', subs: n.subs, videos: n.videoCount, longs: n.longCount,
        shorts: n.shortsCount, views: n.totalViews, avg: n.avgViews, source: 'snapshot', at: r.fetchedAt || '' };
    } else {
      var old = YTCH.info[handle];
      if (old && old.source === 'live') info = old;      /* 마지막 실시간 값을 지우지 않습니다 */
      else info.error = (r && r.fallbackReason) || 'error';
    }
    YTCH.info[handle] = info;
    ytChannelSave();
  }

  function ytChannelMetrics(h) {
    if (h === YTCH.active && YT.data) {
      var d = YT.data;
      return { name: d.channelName || '', subs: d.subs, videos: d.videoCount, longs: d.longCount,
        shorts: d.shortsCount, views: d.totalViews, avg: d.avgViews, at: YT.stamp || '',
        source: YT.source === 'api' ? 'live' : (YT.source === 'cache' ? 'cache' : 'snapshot') };
    }
    return YTCH.info[h] || { source: 'none' };
  }

  function ytChannelCard(h) {
    var m = ytChannelMetrics(h);
    var box = document.createElement('div');
    box.className = 'yt-ch-card' + (h === YTCH.active ? ' is-active' : '');
    box.setAttribute('data-yt-channel', h);

    var top = document.createElement('div');
    top.className = 'yt-ch-top';
    var nm = document.createElement('b');
    nm.textContent = m.name || h;
    nm.title = h;
    top.appendChild(nm);
    var chip = document.createElement('span');
    chip.className = 'chip yt-ch-src ' + (m.source === 'live' ? 'chip-ok'
      : (m.source === 'none' ? 'chip-soft' : 'chip-warn'));
    chip.textContent = (h === YTCH.active ? '표시 중 · ' : '')
      + (m.source === 'live' ? 'YouTube API 실시간'
        : m.source === 'snapshot' ? '실측 스냅샷'
          : m.source === 'cache' ? '지난 스냅샷' : '미조회');
    top.appendChild(chip);
    box.appendChild(top);

    var nums = document.createElement('p');
    nums.className = 'yt-ch-nums';
    nums.textContent = m.source === 'none'
      ? h + ' · API 키를 연결하면 조회됩니다'
      : ['구독자 ' + ytFmt(m.subs) + '명', '영상 ' + ytFmt(m.videos) + '개',
        '롱폼 ' + ytFmt(m.longs), '쇼츠 ' + ytFmt(m.shorts)].join(' · ');
    box.appendChild(nums);

    if (m.source !== 'none') {
      var sub = document.createElement('p');
      sub.className = 'yt-ch-sub';
      var bits = ['표본 조회 ' + ytFmt(m.views) + '회'];
      if (m.avg !== null && m.avg !== undefined) bits.push('롱폼 평균 ' + ytFmtDec(m.avg) + '회');
      var at = ytShortStamp(m.at);
      if (at) bits.push(at);
      sub.textContent = bits.join(' · ');
      box.appendChild(sub);
    }

    var acts = document.createElement('div');
    acts.className = 'yt-ch-acts';
    var pick = document.createElement('button');
    pick.type = 'button';
    pick.className = 'link-btn';
    pick.textContent = YTCH.busy === h ? '조회 중…' : (h === YTCH.active ? '새로고침' : '조회');
    pick.setAttribute('data-yt-pick', h);
    if (YTCH.busy === h) pick.classList.add('is-busy');
    acts.appendChild(pick);
    if (h !== YT_HANDLE_DEFAULT) {
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'link-btn danger';
      del.textContent = '삭제';
      del.setAttribute('data-yt-del', h);
      acts.appendChild(del);
    }
    box.appendChild(acts);
    return box;
  }

  function ytChannelRender() {
    if (el.ytChannelChips) {
      el.ytChannelChips.innerHTML = '';
      YTCH.list.forEach(function (h) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip yt-ch-chip' + (h === YTCH.active ? ' is-on' : ' chip-soft');
        b.textContent = (h === YTCH.active ? '● ' : '') + (h === YT_HANDLE_DEFAULT ? '기본 ' : '') + h;
        b.title = h;
        b.setAttribute('data-yt-pick', h);
        b.setAttribute('aria-pressed', h === YTCH.active ? 'true' : 'false');
        if (YTCH.busy === h) b.classList.add('is-busy');
        el.ytChannelChips.appendChild(b);
      });
    }
    if (el.ytChannelCards) {
      el.ytChannelCards.innerHTML = '';
      YTCH.list.forEach(function (h) { el.ytChannelCards.appendChild(ytChannelCard(h)); });
      /* 한 곳뿐이면 칩과 같은 내용이 두 번 보이지 않게 접어 둡니다. */
      el.ytChannelCards.hidden = YTCH.list.length < 2;
    }
  }

  /* 채널 전환 조회 — 성공해야 그 채널로 화면을 바꿉니다(실패 때 기존 화면 유지). */
  function ytChannelPick(h) {
    h = ytChannelNorm(h);
    if (!h) return;
    var mod = ytApi();
    if (h === YT_HANDLE_DEFAULT) {
      YTCH.active = YT_HANDLE_DEFAULT;
      ytChannelSave();
      ytChannelRender();
      pullYtAuto(true).then(function () { renderYt(); ytChannelRender(); });
      return;
    }
    if (!mod || typeof mod.fetchChannelData !== 'function') {
      toast('YouTube API 모듈이 없어 비교 채널을 조회할 수 없습니다', 2600);
      return;
    }
    YTCH.busy = h;
    ytChannelRender();
    mod.fetchChannelData({
      handle: h,
      supabaseUrl: state.supabase.url,
      supabaseAnonKey: state.supabase.key,
      force: true
    }).then(function (r) {
      YTCH.busy = '';
      ytChannelRemember(h, r);
      if (!r.isFallback && r.normalized) {
        YTCH.active = h;
        YT.data = r.normalized;
        YT.raw = r.raw;
        YT.stamp = r.fetchedAt || '';
        YT.source = 'api';
        YT.error = '';
        YT._sig = '';
        ytChannelSave();
        ytSaveCache(YT.data, r.raw, YT.stamp);
        renderYt();
      } else {
        toast(r.fallbackReason === 'channel_not_found'
          ? '채널을 찾지 못했습니다 · 핸들을 확인해 주세요'
          : 'API 연결 후 조회할 수 있어요 · 지금은 기본 채널 스냅샷만 표시합니다', 3000);
      }
      ytChannelRender();
    }).catch(function () {
      YTCH.busy = '';
      ytChannelRender();
      toast('채널을 불러오지 못했습니다', 2400);
    });
  }

  function ytChannelAdd(raw) {
    var h = ytChannelNorm(raw);
    if (!h) { toast('핸들(@…) · 채널 주소 · 채널 ID(UC…) 중 하나로 입력해 주세요', 3000); return false; }
    if (!ytApi()) { toast('YouTube API 모듈이 없어 채널을 추가할 수 없습니다', 2600); return false; }
    if (YTCH.list.indexOf(h) !== -1) { toast('이미 추가된 채널입니다', 2000); ytChannelPick(h); return false; }
    YTCH.list.push(h);
    ytChannelSave();
    ytChannelRender();
    ytChannelPick(h);
    return true;
  }

  function ytChannelRemove(h) {
    if (!h || h === YT_HANDLE_DEFAULT) return;
    YTCH.list = YTCH.list.filter(function (x) { return x !== h; });
    delete YTCH.info[h];
    if (YTCH.active === h) {
      YTCH.active = YT_HANDLE_DEFAULT;
      ytChannelSave();
      ytChannelRender();
      ytChannelPick(YT_HANDLE_DEFAULT);
      return;
    }
    ytChannelSave();
    ytChannelRender();
  }

  /* 실시간 API 우선 → 실패하면 v56 스냅샷(모듈이 없거나 기본 채널일 때) */
  function pullYtAuto(force) {
    var mod = ytApi();
    var handle = YTCH.active || YT_HANDLE_DEFAULT;
    if (!mod || typeof mod.fetchChannelData !== 'function') {
      if (handle !== YT_HANDLE_DEFAULT) { renderYt(); return Promise.resolve(false); }
      return pullYtSnapshot();
    }
    return mod.fetchChannelData({
      handle: handle,
      supabaseUrl: state.supabase.url,
      supabaseAnonKey: state.supabase.key,
      force: !!force
    }).then(function (r) {
      ytChannelRemember(handle, r);
      if (!r.isFallback && r.normalized) {
        YT.data = r.normalized;
        YT.raw = r.raw;
        YT.stamp = r.fetchedAt || '';
        YT.source = 'api';
        YT.error = '';
        YT._sig = '';
        ytSaveCache(YT.data, r.raw, YT.stamp);
        renderYt();
        ytChannelRender();
        return true;
      }
      if (handle === YT_HANDLE_DEFAULT) {
        return pullYtSnapshot().then(function (okSign) { ytChannelRender(); return okSign; });
      }
      /* 비교 채널이 실패했는데 보여 줄 값도 없으면 기본 채널 스냅샷으로 돌아갑니다. */
      if (!YT.data) {
        YTCH.active = YT_HANDLE_DEFAULT;
        ytChannelSave();
        return pullYtAuto(force);
      }
      ytChannelRender();
      return false;
    }).catch(function () {
      if (handle === YT_HANDLE_DEFAULT) return pullYtSnapshot();
      return false;
    });
  }

  /* 영상 카드 → 이 자리에서 인라인 재생(모듈이 없으면 새 탭) */
  function ytPlay(v) {
    if (!v) return;
    var mod = ytApi();
    var host = el.ytPlayerHost;
    if (mod && host && v.id && typeof mod.renderInlinePlayer === 'function') {
      var player = null;
      try { player = mod.renderInlinePlayer(host, v.id, v.title); } catch (e) { player = null; }
      if (player) {
        try { host.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e2) { /* ignore */ }
        return;
      }
    }
    if (v.url) { try { window.open(v.url, '_blank', 'noopener'); } catch (e3) { /* ignore */ } }
  }

  /* ---------------- v57 — 키워드 검색 · API 키 패널 ---------------- */
  var YT_SEARCH_CHIPS = ['쿠팡 소싱', '1688', '생활꿀팁', '달리바'];

  function ytSearchSetChip(text, tone) {
    if (!el.ytSearchChip) return;
    el.ytSearchChip.textContent = text;
    el.ytSearchChip.className = 'chip ' + (tone || 'chip-soft');
  }

  function ytSearchChipIdle() {
    var mod = ytApi();
    ytSearchSetChip(!mod ? '모듈 미로드'
      : mod.hasApiKey() ? '내 키 사용 중'
        : (state.supabase.url && state.supabase.key) ? '서버 연결 시 활성'
          : 'API 연결 시 활성');
  }

  function ytRenderSearchChips() {
    if (!el.ytSearchChips) return;
    el.ytSearchChips.innerHTML = '';
    YT_SEARCH_CHIPS.forEach(function (kw) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip chip-soft yt-chip-btn';
      b.textContent = kw;
      b.addEventListener('click', function () {
        if (el.ytSearchInput) el.ytSearchInput.value = kw;
        ytDoSearch();
      });
      el.ytSearchChips.appendChild(b);
    });
  }

  function ytDoSearch() {
    var mod = ytApi();
    if (!el.ytSearchInput || !el.ytSearchResults) return;
    var q = (el.ytSearchInput.value || '').trim();
    if (!mod) { ytSearchSetChip('모듈 미로드', 'chip-warn'); return; }
    if (!q) { ytSearchSetChip('검색어를 입력하세요', 'chip-warn'); return; }
    ytSearchSetChip('검색 중…');
    if (el.ytSearchBtn) el.ytSearchBtn.classList.add('is-busy');
    mod.searchVideos({
      query: q, maxResults: 10,
      supabaseUrl: state.supabase.url, supabaseAnonKey: state.supabase.key
    }).then(function (s) {
      if (el.ytSearchBtn) el.ytSearchBtn.classList.remove('is-busy');
      el.ytSearchResults.innerHTML = '';
      if (s.isFallback) {
        ytSearchSetChip(s.fallbackReason === 'not_configured' ? 'API 키 미연결' : '검색 불가', 'chip-warn');
        var p = document.createElement('p');
        p.className = 'yt-meta';
        p.textContent = s.message || '검색을 사용할 수 없습니다.';
        el.ytSearchResults.appendChild(p);
        return;
      }
      ytSearchSetChip(s.count + '건', s.count ? 'chip-ok' : 'chip-soft');
      s.results.forEach(function (v) {
        var row = document.createElement('button');
        row.type = 'button';
        row.className = 'yt-result';
        row.setAttribute('data-video-id', v.video_id || '');
        if (v.thumbnail) {
          var th = document.createElement('img');
          th.src = v.thumbnail;
          th.alt = '';
          th.loading = 'lazy';
          row.appendChild(th);
        }
        var box = document.createElement('span');
        box.className = 'yt-result-body';
        var tt = document.createElement('b');
        tt.textContent = v.title;
        var mt = document.createElement('span');
        mt.className = 'yt-meta';
        mt.textContent = [v.channel_title, v.views === null || v.views === undefined ? '' : ytFmt(v.views) + '회',
          v.published_text, v.is_shorts ? '쇼츠' : v.duration_text].filter(Boolean).join(' · ');
        box.appendChild(tt);
        box.appendChild(mt);
        row.appendChild(box);
        row.addEventListener('click', function () {
          var m2 = ytApi();
          var player = null;
          if (m2 && m2.renderInlinePlayer) {
            try { player = m2.renderInlinePlayer(el.ytSearchResults, v.video_id, v.title); } catch (e) { player = null; }
          }
          if (!player && v.url) { try { window.open(v.url, '_blank', 'noopener'); } catch (e2) { /* ignore */ } }
        });
        el.ytSearchResults.appendChild(row);
      });
      if (!s.count) {
        var none = document.createElement('p');
        none.className = 'yt-meta';
        none.textContent = s.message || '검색 결과가 없습니다.';
        el.ytSearchResults.appendChild(none);
      }
    }).catch(function () {
      if (el.ytSearchBtn) el.ytSearchBtn.classList.remove('is-busy');
      ytSearchSetChip('검색 실패', 'chip-warn');
    });
  }

  function ytKeyRefresh() {
    var mod = ytApi();
    var has = !!(mod && typeof mod.hasApiKey === 'function' && mod.hasApiKey());
    if (el.ytKeyState) {
      el.ytKeyState.textContent = has ? ('저장됨 · ' + mod.maskKey()) : '저장 안 됨';
      el.ytKeyState.classList.toggle('on', has);
    }
    if (el.ytKeyClear) el.ytKeyClear.disabled = !has;
    if (el.ytKeyNote) {
      el.ytKeyNote.textContent = !mod
        ? '모듈을 불러오지 못했습니다 · 스냅샷으로 동작합니다.'
        : has
          ? '키는 이 기기에만 저장돼 있습니다 · 다른 기기에서는 다시 입력해야 합니다.'
          : '키가 없으면 스냅샷으로 표시됩니다 · 서버(Edge Function)에 키가 있으면 입력 없이도 실시간으로 바뀝니다.';
    }
  }

  function ytKeySave() {
    var mod = ytApi();
    if (!mod || typeof mod.setApiKey !== 'function') {
      toast('YouTube API 모듈을 불러오지 못했습니다', 2400);
      return;
    }
    var k = (el.ytKeyInput && el.ytKeyInput.value || '').trim().replace(/^["']|["']$/g, '').trim();
    if (!k) { toast('API 키를 입력해 주세요', 2000); return; }
    if (!/^AIza[0-9A-Za-z_-]{10,}$/.test(k)) {
      toast('YouTube Data API 키 형식이 아닙니다 (AIza…)', 2600);
      return;
    }
    mod.setApiKey(k);
    if (el.ytKeyInput) el.ytKeyInput.value = '';   /* 평문 키를 화면에 남기지 않습니다 */
    ytKeyRefresh();
    ytSearchChipIdle();
    toast('API 키를 저장했어요 · 실시간으로 바뀝니다', 2400);
    pullYtAuto(true).then(function () { renderYt(); ytChannelRender(); });
  }

  function ytKeyClear() {
    var mod = ytApi();
    if (!mod || typeof mod.clearApiKey !== 'function') return;
    mod.clearApiKey();
    if (el.ytKeyInput) el.ytKeyInput.value = '';
    YTCH.active = YT_HANDLE_DEFAULT;
    ytChannelSave();
    ytKeyRefresh();
    ytSearchChipIdle();
    toast('API 키를 지웠어요 · 스냅샷으로 동작합니다', 2400);
    ytChannelRender();
    pullYtAuto(true).then(function () { renderYt(); ytChannelRender(); });
  }

  function initYtTools() {
    ytChannelLoad();
    ytChannelRender();
    ytKeyRefresh();
    ytRenderSearchChips();
    ytSearchChipIdle();

    if (el.ytChannelChips) el.ytChannelChips.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-yt-pick]') : null;
      if (b) ytChannelPick(b.getAttribute('data-yt-pick'));
    });
    if (el.ytChannelCards) el.ytChannelCards.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      var pick = b.getAttribute('data-yt-pick');
      var del = b.getAttribute('data-yt-del');
      if (pick) ytChannelPick(pick);
      else if (del) ytChannelRemove(del);
    });
    if (el.ytChannelForm) el.ytChannelForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var okAdd = ytChannelAdd(el.ytChannelInput ? el.ytChannelInput.value : '');
      if (okAdd && el.ytChannelInput) el.ytChannelInput.value = '';
    });
    if (el.ytKeySave) el.ytKeySave.addEventListener('click', ytKeySave);
    if (el.ytKeyClear) el.ytKeyClear.addEventListener('click', ytKeyClear);
    if (el.ytKeyInput) el.ytKeyInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); ytKeySave(); }
    });
    if (el.ytSearchBtn) el.ytSearchBtn.addEventListener('click', ytDoSearch);
    if (el.ytSearchInput) el.ytSearchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); ytDoSearch(); }
    });
  }

  function ytFmt(n) {
    if (n === null || n === undefined || n === '') return '—';
    var v = Number(n);
    if (!isFinite(v)) return '—';
    try { return v.toLocaleString('ko-KR'); } catch (e) { return String(v); }
  }

  function ytFmtDec(n) {
    if (n === null || n === undefined || n === '') return '—';
    var v = Number(n);
    if (!isFinite(v)) return '—';
    var out = Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1);
    try { return Number(out).toLocaleString('ko-KR', { maximumFractionDigits: 1 }); } catch (e) { return out; }
  }

  function ytAgo(date) {
    if (!date) return '';
    var diff = Date.now() - date.getTime();
    if (diff < 0) diff = 0;
    var day = Math.round(diff / 86400000);
    if (day >= 365) return Math.floor(day / 365) + '년 전';
    if (day >= 30) return Math.floor(day / 30) + '개월 전';
    if (day >= 7) return Math.floor(day / 7) + '주 전';
    if (day >= 1) return day + '일 전';
    var hour = Math.max(1, Math.round(diff / 3600000));
    return hour + '시간 전';
  }

  function ytWhen(v) {
    if (!v) return '';
    if (v.whenText) return v.whenText;
    return v.date ? ytAgo(v.date) : '';
  }

  function ytDateLabel(date) {
    if (!date) return '';
    return (date.getMonth() + 1) + '/' + pad2(date.getDate());
  }

  function koDateOf(d) {
    try { return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'numeric', day: 'numeric' }); }
    catch (e) { return (d.getMonth() + 1) + '/' + d.getDate(); }
  }

  function ytStampLabel() {
    var row = YT.data;
    var d = row && row.capturedAt;
    if (!d) return (row && row.capturedText) || '';
    return koDateOf(d) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function ytDeltaNode(n, unit) {
    var span = document.createElement('i');
    span.className = 'yt-delta';
    if (n === null || n === undefined) { span.hidden = true; return span; }
    if (n === 0) { span.classList.add('flat'); span.textContent = '변동 없음'; return span; }
    span.classList.add(n > 0 ? 'up' : 'down');
    span.textContent = (n > 0 ? '▲ ' : '▼ ') + ytFmt(Math.abs(n)) + (unit || '');
    return span;
  }

  function ytStatNode(label, value, delta, unit) {
    var box = document.createElement('div');
    box.className = 'yt-stat';
    var b = document.createElement('b');
    b.textContent = value;
    var sp = document.createElement('span');
    sp.textContent = label;
    box.appendChild(b);
    box.appendChild(sp);
    if (delta !== undefined) box.appendChild(ytDeltaNode(delta, unit));
    return box;
  }

  /* 최고·최저 편 카드 */
  function ytHighNode(kind, v) {
    var box = document.createElement('div');
    box.className = 'yt-high ' + kind;
    var tag = document.createElement('span');
    tag.className = 'yt-high-tag';
    tag.textContent = kind === 'top' ? '최고 조회' : '최저 조회';
    var tt = document.createElement('b');
    tt.className = 'yt-high-title';
    tt.textContent = v.title;
    var vw = document.createElement('span');
    vw.className = 'yt-high-views';
    vw.textContent = (v.viewsText || ytFmt(v.views)) + (v.type === 'shorts' ? ' · 쇼츠' : '');
    box.appendChild(tag);
    box.appendChild(tt);
    box.appendChild(vw);
    if (v.url) {
      box.classList.add('is-link');
      box.addEventListener('click', function () { ytPlay(v); });
    }
    return box;
  }

  function ytVideoList(items, label, note) {
    var wrap = document.createElement('div');
    wrap.className = 'yt-list';
    var head = document.createElement('div');
    head.className = 'yt-list-head';
    var hb = document.createElement('b');
    hb.textContent = label;
    var hs = document.createElement('span');
    hs.textContent = note || '';
    head.appendChild(hb);
    head.appendChild(hs);
    wrap.appendChild(head);

    var ul = document.createElement('ol');
    ul.className = 'yt-videos';
    items.forEach(function (v, vi) {
      var li = document.createElement('li');
      var idx = document.createElement('span');
      idx.className = 'yt-v-idx';
      idx.textContent = String(vi + 1);
      var tt = document.createElement('span');
      tt.className = 'yt-v-title';
      tt.textContent = v.title;
      tt.title = v.title;
      var vw = document.createElement('b');
      vw.className = 'yt-v-views';
      vw.textContent = v.views === null ? (v.viewsText || '—') : ytFmt(v.views);
      var wh = document.createElement('span');
      wh.className = 'yt-v-when';
      wh.textContent = ytWhen(v);
      li.appendChild(idx);
      li.appendChild(tt);
      li.appendChild(vw);
      if (wh.textContent) li.appendChild(wh);
      var d = YT.data;
      if (d && d.top && v.id && d.top.id === v.id) { var cb = document.createElement('span'); cb.className = 'yt-v-chip best'; cb.textContent = '최고'; li.appendChild(cb); }
      if (d && d.low && v.id && d.low.id === v.id) { var cw = document.createElement('span'); cw.className = 'yt-v-chip worst'; cw.textContent = '최저'; li.appendChild(cw); }
      if (v.url) {
        li.classList.add('is-link');
        li.addEventListener('click', function () { ytPlay(v); });
      }
      ul.appendChild(li);
    });
    wrap.appendChild(ul);
    return wrap;
  }

  function renderYt() {
    if (!el.ytBody) return;
    var d = YT.data;
    var has = !!(d && (d.subs !== null || d.videoCount !== null || d.totalViews !== null || d.videos.length || d.shorts.length));

    if (el.ytSourceChip) {
      var chipLabel = !has ? '스냅샷 대기'
        : YT.source === 'api' ? 'YouTube API 실시간'
          : YT.source === 'cache' ? '지난 스냅샷'
            : '실측 스냅샷';
      el.ytSourceChip.textContent = chipLabel;
      el.ytSourceChip.className = 'chip ' + (!has ? 'chip-soft' : (YT.source === 'cache' ? 'chip-warn' : 'chip-ok'));
    }
    if (el.ytHandleLine) {
      if (has) {
        var bits = [];
        if (d.channel) bits.push(d.channel);
        if (d.subs !== null) bits.push('구독자 ' + ytFmt(d.subs) + '명');
        if (d.videoCount !== null) bits.push('영상 ' + ytFmt(d.videoCount) + '개');
        if (!bits.length) bits.push('@JJU_E-Commerce');
        el.ytHandleLine.textContent = bits.join(' · ');
      } else {
        el.ytHandleLine.textContent = '@JJU_E-Commerce · 채널 통계는 본부 스냅샷에서 불러옵니다';
      }
    }

    el.ytBody.innerHTML = '';
    if (!has) {
      var empty = document.createElement('div');
      empty.className = 'yt-empty';
      var eb = document.createElement('b');
      eb.textContent = '아직 채널 스냅샷이 없습니다';
      var ep = document.createElement('p');
      ep.textContent = '본부가 office_tasks 에 __YT_SNAPSHOT__ 행을 올리면 이 자리에 구독자·영상·조회수와 최근 편 분석이 자동으로 표시됩니다. 지금은 제작 파이프라인만 보입니다.';
      empty.appendChild(eb);
      empty.appendChild(ep);
      el.ytBody.appendChild(empty);
      if (el.ytNote) el.ytNote.textContent = SB.connected ? '서버 연결됨 · 스냅샷을 기다리는 중입니다.' : 'AI 서버를 연결하면 본부 스냅샷을 받아 옵니다.';
      return;
    }

    /* ① 채널 규모 — 구독자(직전 대비) · 전체 영상 · 롱폼 · 쇼츠 */
    var stats = document.createElement('div');
    stats.className = 'yt-stats';
    stats.appendChild(ytStatNode('구독자', ytFmt(d.subs), d.delta ? d.delta.subs : undefined, '명'));
    stats.appendChild(ytStatNode('전체 영상', ytFmt(d.videoCount), d.delta ? d.delta.videoCount : undefined, '개'));
    stats.appendChild(ytStatNode('롱폼', ytFmt(d.longCount)));
    stats.appendChild(ytStatNode('쇼츠', ytFmt(d.shortsCount)));
    el.ytBody.appendChild(stats);

    /* ② 조회수 — 표본 총 조회 · 롱폼 평균 · 최근 영상 평균 */
    var stats2 = document.createElement('div');
    stats2.className = 'yt-stats yt-stats-sub';
    stats2.appendChild(ytStatNode('표본 총 조회수', ytFmt(d.totalViews), d.delta ? d.delta.totalViews : undefined));
    stats2.appendChild(ytStatNode('롱폼 평균', d.avgViews === null ? '—' : ytFmtDec(d.avgViews) + '회'));
    stats2.appendChild(ytStatNode('최근 영상 평균', d.recentAvg === null ? '—' : ytFmt(d.recentAvg) + '회'));
    el.ytBody.appendChild(stats2);

    var meta = document.createElement('p');
    meta.className = 'yt-meta';
    var mbits = [];
    var stamp = ytStampLabel();
    if (stamp) mbits.push('스냅샷 ' + stamp + ' 기준');
    if (d.channelName) mbits.push(d.channelName);
    if (d.intervalDays) mbits.push('최근 영상 평균 업로드 간격 약 ' + d.intervalDays + '일');
    meta.textContent = mbits.join(' · ') || '본부 실측 스냅샷';
    el.ytBody.appendChild(meta);

    /* ③ 최고·최저 편 */
    if (d.top || d.low) {
      var highs = document.createElement('div');
      highs.className = 'yt-highs';
      if (d.top) highs.appendChild(ytHighNode('top', d.top));
      if (d.low) highs.appendChild(ytHighNode('low', d.low));
      el.ytBody.appendChild(highs);
    }

    /* ④ 최근 영상 / 최근 쇼츠 */
    if (d.videos.length) {
      el.ytBody.appendChild(ytVideoList(d.videos, '최근 영상 ' + d.videos.length + '편', '최신순'));
    } else {
      var noV = document.createElement('p');
      noV.className = 'yt-meta';
      noV.textContent = '최근 영상 목록은 스냅샷에 아직 없습니다.';
      el.ytBody.appendChild(noV);
    }
    if (d.shorts.length) {
      el.ytBody.appendChild(ytVideoList(d.shorts, '최근 쇼츠 ' + d.shorts.length + '편', '최신순'));
    }

    if (el.ytNote) {
      el.ytNote.textContent = YT.source === 'api'
        ? 'YouTube Data API v3 실시간 값입니다 · 새로고침하면 바로 갱신됩니다.'
        : YT.source === 'cache'
          ? '이 기기에 마지막으로 저장된 스냅샷입니다 · 새로고침하거나 서버가 연결되면 최신값으로 바뀝니다.'
          : '본부가 office_tasks 에 올린 실측 스냅샷입니다 · 새로고침을 누르면 바로 다시 받습니다.';
    }
  }

  /* ---------------- ✍️ 블로그 RSS 스냅샷 (v56) ----------------
     본부가 office_tasks 에 남기는 블로그 RSS 수집 결과를 읽어 #view-blog 맨 위에 그립니다.
     새 테이블·DDL 없이 기존 테이블만 씁니다(유튜브 __YT_SNAPSHOT__ 과 같은 패턴).
       · 저장 형식: title = '__BLOG_SNAPSHOT__:' + JSON.stringify(snapshot)
       · 스냅샷: { updated_at, blogs: [ { id, name, platform('naver'|'tistory'|'wordpress'|'etc'),
                    rss_url, blog_url, latest_post_at, days_since_latest('D+0'…), post_count,
                    posts: [ { title, link, pub_date, category, summary } ] } ] }
       · blogs 배열 없이 posts 만 있는 단일 블로그 루트도 그대로 받아들입니다(폴백 파싱).
       · RSS 에는 조회수·방문자가 없으므로 그 값은 표시하지 않습니다.
     이 행은 할 일·결재함·대시보드 집계에서 모두 제외합니다(isSnapshotRow). */

  var BLOG_LS = 'jju-office-blog-snapshot-v1';
  var BLOG = {
    data: null,        /* 정규화된 블로그·글 목록 */
    raw: null,         /* 스냅샷 원본 JSON(기기 저장용) */
    stamp: '',         /* 스냅샷 기준 시각 */
    source: 'none',    /* none | server | cache */
    error: '',
    _sig: ''
  };
  var BLOG_PLATFORM = {
    naver: { key: 'naver', label: '네이버' },
    tistory: { key: 'tistory', label: '티스토리' },
    wordpress: { key: 'wordpress', label: '워드프레스' },
    etc: { key: 'etc', label: '기타' }
  };

  function isBlogRow(row) {
    return String((row && row.title) || '').indexOf(BLOG_MARK) !== -1;
  }

  /* 행 어디에 담겨 있어도 JSON 을 찾아냅니다(칸이 늘어나도 그대로 동작). */
  function blogJsonFrom(row) {
    if (!row || typeof row !== 'object') return null;
    var keys = ['detail', 'payload', 'snapshot', 'data', 'meta', 'json', 'value', 'body', 'content', 'note', 'description', 'extra', 'due_date'];
    for (var i = 0; i < keys.length; i++) {
      var v = row[keys[i]];
      if (v === null || v === undefined || v === '') continue;
      if (typeof v === 'object') return v;
      var s = String(v).trim();
      if (s.charAt(0) === '{' || s.charAt(0) === '[') {
        try { return JSON.parse(s); } catch (e) { /* 다음 칸 */ }
      }
    }
    var t = String(row.title || '');
    var at = t.indexOf(BLOG_MARK);
    if (at >= 0) {
      var rest = t.slice(at + BLOG_MARK.length).replace(/^\s*[:=]?\s*/, '').trim();
      if (rest.charAt(0) === '{' || rest.charAt(0) === '[') {
        try { return JSON.parse(rest); } catch (e) { /* JSON 아님 */ }
      }
    }
    return null;
  }

  /* RSS description 에 섞인 태그·엔티티를 걷어 내고 한 줄로 */
  function blogClean(v) {
    if (v === null || v === undefined) return '';
    var s = String(v);
    s = s.replace(/<[^>]*>/g, ' ');
    s = s.replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&#0?39;/g, "'").replace(/&apos;/gi, "'");
    return s.replace(/\s+/g, ' ').trim();
  }

  /* 플랫폼 배지 — 값이 없거나 낯설면 주소로 판별, 그래도 모르면 '기타' */
  function blogPlatform(v, rssUrl, blogUrl) {
    var hay = (String(v || '') + ' ' + String(rssUrl || '') + ' ' + String(blogUrl || '')).toLowerCase();
    if (/naver|네이버|rss\.blog\.naver/.test(hay)) return BLOG_PLATFORM.naver;
    if (/tistory|티스토리/.test(hay)) return BLOG_PLATFORM.tistory;
    if (/wordpress|워드프레스|wp\.com/.test(hay)) return BLOG_PLATFORM.wordpress;
    return BLOG_PLATFORM.etc;
  }

  /* RSS 주소에서 블로그 홈 주소를 추정합니다(스냅샷에 blog_url 이 없을 때만). */
  function blogUrlFromRss(rss) {
    var s = String(rss || '').trim();
    if (!s) return '';
    var m = s.match(/^https?:\/\/rss\.blog\.naver\.com\/([^\/?#]+)/i);
    if (m) return 'https://blog.naver.com/' + m[1].replace(/\.(xml|rss|json)$/i, '');
    m = s.match(/^https?:\/\/([^\/]+\.tistory\.com)\/(rss|feed)/i);
    if (m) return 'https://' + m[1];
    return s.replace(/\/(rss|feed|atom)(\.xml)?\/?$/i, '').replace(/\/$/, '');
  }

  /* 달력일 기준 며칠 전인지 · 'D+0' 표기 */
  function blogDayDiff(date, now) {
    if (!date || isNaN(date.getTime())) return null;
    now = now || new Date();
    var a = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    var b = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var d = Math.round((b - a) / 86400000);
    return isFinite(d) ? d : null;
  }

  function blogDaysLabel(v, date, now) {
    var s = String(v === null || v === undefined ? '' : v).trim();
    var m = s.match(/^D\s*\+\s*([0-9]+)$/i);
    if (m) return 'D+' + m[1];
    var n = null;
    if (/^[0-9]+$/.test(s)) n = parseInt(s, 10);
    if (n === null) n = blogDayDiff(date, now);
    if (n === null || !isFinite(n)) return '';
    if (n < 0) n = 0;
    return 'D+' + n;
  }

  function blogShortDate(d) {
    if (!d || isNaN(d.getTime())) return '';
    return (d.getMonth() + 1) + '.' + pad2(d.getDate());
  }

  function blogStamp(d) {
    if (!d || isNaN(d.getTime())) return '';
    return (d.getMonth() + 1) + '/' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  /* 글 한 건 — 제목·원문 링크·발행일·카테고리·요약 */
  function blogPostItem(v, i, now) {
    if (!v || typeof v !== 'object') return null;
    var title = blogClean(ytPick(v, ['title', 'name', '제목']));
    var link = ytPick(v, ['link', 'url', 'guid', 'permalink', 'href', '주소']);
    if (link && typeof link === 'object') link = ytPick(link, ['text', 'href', 'url', '#text']);
    var pubRaw = ytPick(v, ['pub_date', 'pubDate', 'pubdate', 'published_at', 'publishedAt', 'published',
      'date', 'updated', 'updated_at', '발행일', '작성일']);
    var date = ytDate(pubRaw, now);
    var cat = ytPick(v, ['category', 'categories', 'cat', 'tags', '분류', '카테고리']);
    if (Array.isArray(cat)) cat = cat.filter(function (c) { return c !== null && c !== undefined && c !== ''; }).join(' · ');
    var summary = blogClean(ytPick(v, ['summary', 'description', 'desc', 'excerpt', 'content', '요약']));
    if (summary.length > 160) summary = summary.slice(0, 160).replace(/\s+\S*$/, '') + '…';
    return {
      title: title || ('글 ' + (i + 1)),
      link: link ? String(link) : '',
      date: date || null,
      pubText: (pubRaw && !date) ? String(pubRaw) : '',
      category: blogClean(cat).slice(0, 40),
      summary: summary
    };
  }

  /* 블로그 한 곳 정리 */
  function blogOne(v, i, now) {
    if (!v || typeof v !== 'object') return null;
    var rawPosts = ytPick(v, ['posts', 'post_list', 'postList', 'latest_posts', 'latestPosts', 'items', 'articles', 'entries']);
    if (!Array.isArray(rawPosts)) {
      var wrap = rawPosts && typeof rawPosts === 'object' ? ytPick(rawPosts, ['items', 'list', 'posts']) : null;
      rawPosts = Array.isArray(wrap) ? wrap : [];
    }
    var posts = rawPosts.map(function (p, j) { return blogPostItem(p, j, now); }).filter(function (p) { return !!p; });
    posts.sort(function (a, b) { return (b.date ? b.date.getTime() : 0) - (a.date ? a.date.getTime() : 0); });

    var name = blogClean(ytPick(v, ['name', 'blog_name', 'blogName', 'blog', '별칭']));
    var rssUrl = ytPick(v, ['rss_url', 'rssUrl', 'rss', 'feed', 'feed_url', 'feedUrl']);
    var blogUrl = ytPick(v, ['blog_url', 'blogUrl', 'home', 'homepage', 'url', 'link', 'site']);
    var id = ytPick(v, ['id', 'blog_id', 'blogId', 'key', 'slug']);
    if (!blogUrl && rssUrl) blogUrl = blogUrlFromRss(rssUrl);

    var latestRaw = ytPick(v, ['latest_post_at', 'latestPostAt', 'latest_post_date', 'latestPostDate',
      'last_post_at', 'lastPostAt', 'latest', '최근발행']);
    var latestDate = ytDate(latestRaw, now);
    if (!latestDate && posts.length) latestDate = posts[0].date;

    var count = ytNum(ytPick(v, ['post_count', 'postCount', 'received_count', 'receivedCount', 'count', 'total', '글수']));
    if (count === null) count = posts.length;

    return {
      id: id ? String(id) : ('blog-' + (i + 1)),
      name: name || ('블로그 ' + (i + 1)),
      platform: blogPlatform(ytPick(v, ['platform', 'type', 'service', 'kind']), rssUrl, blogUrl),
      rssUrl: rssUrl ? String(rssUrl) : '',
      blogUrl: blogUrl ? String(blogUrl) : '',
      latestDate: latestDate || null,
      latestText: (latestRaw && !latestDate) ? String(latestRaw) : '',
      days: blogDaysLabel(ytPick(v, ['days_since_latest', 'daysSinceLatest', 'days', 'gap']), latestDate, now),
      count: count,
      posts: posts
    };
  }

  /* 어떤 모양의 JSON 이 와도 화면이 쓰는 한 모양으로 정리합니다. */
  function blogNormalize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var now = new Date();
    var root = raw;
    var list = null;

    if (Array.isArray(root)) {
      list = root;
    } else {
      var b = ytPick(root, ['blogs', 'sites', 'channels', 'list', 'blog_list']);
      if (Array.isArray(b)) list = b;
      else if (b && typeof b === 'object') {
        /* { id: {…} } 형태도 받아들입니다 */
        list = Object.keys(b).map(function (k) {
          var v = b[k];
          if (!v || typeof v !== 'object') return null;
          var c = {};
          Object.keys(v).forEach(function (kk) { c[kk] = v[kk]; });
          if (!c.id) c.id = k;
          if (!c.name && !c.blog_name) c.name = k;
          return c;
        }).filter(function (x) { return !!x; });
      }
    }

    /* 단일 블로그 루트 폴백 — 루트 자체가 한 블로그(posts 를 바로 들고 있음) */
    if (!Array.isArray(list) || !list.length) {
      var rootPosts = ytPick(root, ['posts', 'post_list', 'postList', 'latest_posts', 'latestPosts', 'items', 'articles', 'entries']);
      if (Array.isArray(rootPosts)) list = [root];
      else list = [];
    }

    var blogs = list.map(function (v, i) { return blogOne(v, i, now); }).filter(function (v) { return !!v; });
    if (!blogs.length) return null;

    /* 글 전체 — 최신순 · 같은 링크는 한 번만 */
    var posts = [];
    blogs.forEach(function (bg) { bg.posts.forEach(function (p) { posts.push(p); }); });
    posts.sort(function (a, b2) { return (b2.date ? b2.date.getTime() : 0) - (a.date ? a.date.getTime() : 0); });
    var seen = {};
    posts = posts.filter(function (p) {
      if (!p.link) return true;
      if (seen[p.link]) return false;
      seen[p.link] = 1;
      return true;
    });

    /* 가장 최근 발행 — 블로그 중 가장 최근 날짜 */
    var latestDate = null;
    blogs.forEach(function (bg) {
      if (bg.latestDate && (!latestDate || bg.latestDate.getTime() > latestDate.getTime())) latestDate = bg.latestDate;
    });
    var latestDays = blogs.reduce(function (acc, bg) {
      if (!bg.days) return acc;
      if (!acc) return bg.days;
      var a = parseInt(acc.replace(/[^0-9]/g, ''), 10);
      var b3 = parseInt(bg.days.replace(/[^0-9]/g, ''), 10);
      return (isFinite(b3) && b3 < a) ? bg.days : acc;
    }, '');

    var capturedRaw = ytPick(root, ['updated_at', 'updatedAt', 'captured_at', 'capturedAt', 'snapshot_at',
      'snapshotAt', 'generated_at', 'generatedAt', 'measured_at', 'measuredAt', 'timestamp', 'at', 'date']);
    var capturedAt = ytDate(capturedRaw, now);

    return {
      blogs: blogs,
      posts: posts,
      postTotal: posts.length,
      latestDate: latestDate,
      latestDays: latestDays,
      capturedAt: capturedAt || null,
      capturedText: (capturedRaw && !capturedAt) ? String(capturedRaw) : ''
    };
  }

  function blogLoadCache() {
    try {
      var s = JSON.parse(localStorage.getItem(BLOG_LS) || 'null');
      return (s && typeof s === 'object') ? s : null;
    } catch (e) { return null; }
  }

  function blogSaveCache(raw, stamp) {
    try {
      localStorage.setItem(BLOG_LS, JSON.stringify({
        key: stamp || '', raw: raw || null, savedAt: new Date().toISOString()
      }));
    } catch (e) { /* 저장 한도·프라이빗 모드 — 화면은 그대로 둡니다 */ }
  }

  /* 서버에서 __BLOG_SNAPSHOT__ 행을 찾아 화면 값으로 바꿉니다. */
  function blogIngest(rows) {
    var hits = (Array.isArray(rows) ? rows : []).filter(isBlogRow);
    if (!hits.length) return false;
    hits.sort(function (a, b) {
      return new Date(b.updated_at || b.created_at || 0) - new Date(a.updated_at || a.created_at || 0);
    });
    var row = hits[0];
    var raw = blogJsonFrom(row);
    if (!raw) { BLOG.error = 'json'; return false; }
    var data = blogNormalize(raw);
    if (!data) { BLOG.error = 'shape'; return false; }

    var stamp = data.capturedAt ? data.capturedAt.toISOString() : (row.updated_at || row.created_at || '');
    var sig = JSON.stringify([stamp, data.blogs.map(function (b) {
      return [b.id, b.name, b.days, b.count, b.blogUrl, b.posts.map(function (p) {
        return [p.title, p.link, p.category, p.date ? p.date.toISOString() : ''];
      })];
    })]);
    var same = (BLOG.source === 'server' && BLOG._sig === sig && BLOG.stamp === stamp);
    BLOG.data = data; BLOG.raw = raw; BLOG.stamp = stamp; BLOG.source = 'server'; BLOG.error = ''; BLOG._sig = sig;
    blogSaveCache(raw, stamp);
    if (!same) renderBlogSnap();
    return true;
  }

  function blogFromCache() {
    if (BLOG.source === 'server' && BLOG.data) return true;   /* 서버 값이 더 최신 */
    var s = blogLoadCache();
    if (!s || !s.raw) return false;
    var data = blogNormalize(s.raw);
    if (!data) return false;
    BLOG.data = data; BLOG.raw = s.raw; BLOG.stamp = s.key || ''; BLOG.source = 'cache';
    return true;
  }

  /* 블로그 RSS 카드만 새로 받기(할 일 조회와 별개, 블로그 탭을 열 때·새로고침 버튼). */
  function pullBlogSnapshot() {
    if (!SB.connected) return Promise.resolve(false);
    var cols = 'id,title,updated_at,created_at';
    var path = '/rest/v1/office_tasks?select=' + cols +
      '&title=like.' + encodeURIComponent(BLOG_MARK + '*') + '&order=updated_at.desc&limit=5';
    return sbRequest(path)
      .catch(function () {
        /* 이 문법을 모르는 서버면 최근 100행을 받아 이 기기에서 걸러 냅니다. */
        return sbRequest('/rest/v1/office_tasks?select=*&order=updated_at.desc&limit=100');
      })
      .then(function (rows) {
        if (!Array.isArray(rows)) return false;
        return blogIngest(rows);
      });
  }

  function blogSummaryLine(d) {
    var bits = [d.blogs.length + '곳 연동'];
    if (d.latestDays) {
      bits.push('가장 최근 발행 ' + d.latestDays + (d.latestDate ? ' (' + blogShortDate(d.latestDate) + ')' : ''));
    }
    bits.push('최신 글 ' + ytFmt(d.postTotal) + '건');
    return bits.join(' · ');
  }

  function blogStatNode(label, value) {
    var box = document.createElement('div');
    box.className = 'blog-stat';
    var b = document.createElement('b');
    b.textContent = value;
    b.title = value;
    var sp = document.createElement('span');
    sp.textContent = label;
    box.appendChild(b);
    box.appendChild(sp);
    return box;
  }

  /* 블로그 한 곳 카드 — 플랫폼 배지 · 이름 · 블로그 링크 · 최근 발행/건수 */
  function blogCardNode(bg) {
    var card = document.createElement('div');
    card.className = 'blog-card';

    var top = document.createElement('div');
    top.className = 'blog-card-top';
    var badge = document.createElement('span');
    badge.className = 'blog-plat ' + bg.platform.key;
    badge.textContent = bg.platform.label;
    var nm = document.createElement('b');
    nm.className = 'blog-name';
    nm.textContent = bg.name;
    nm.title = bg.name;
    top.appendChild(badge);
    top.appendChild(nm);
    if (bg.blogUrl) {
      var go = document.createElement('a');
      go.className = 'blog-go';
      go.href = bg.blogUrl;
      go.target = '_blank';
      go.rel = 'noopener';
      go.textContent = '블로그 ↗';
      top.appendChild(go);
    }
    card.appendChild(top);

    var meta = document.createElement('div');
    meta.className = 'blog-card-meta';
    [
      '최근 발행 ' + (bg.days || '—'),
      '최근 글 ' + (bg.latestDate ? blogStamp(bg.latestDate) : (bg.latestText || '—')),
      '받은 글 ' + ytFmt(bg.count) + '건'
    ].forEach(function (txt) {
      var chip = document.createElement('span');
      chip.className = 'blog-chip';
      chip.textContent = txt;
      meta.appendChild(chip);
    });
    card.appendChild(meta);

    if (bg.rssUrl) {
      var rss = document.createElement('p');
      rss.className = 'blog-rss-url';
      rss.textContent = bg.rssUrl;
      rss.title = bg.rssUrl;
      card.appendChild(rss);
    }
    return card;
  }

  /* 최신 글 목록 — 제목을 누르면 원문이 새 탭으로 열립니다. */
  function blogPostList(posts) {
    var wrap = document.createElement('div');
    wrap.className = 'blog-posts';

    var head = document.createElement('div');
    head.className = 'blog-posts-head';
    var hb = document.createElement('b');
    hb.textContent = '최신 글 ' + ytFmt(posts.length) + '건';
    var hs = document.createElement('span');
    hs.textContent = '최신순 · 제목을 누르면 원문이 열립니다';
    head.appendChild(hb);
    head.appendChild(hs);
    wrap.appendChild(head);

    var ol = document.createElement('ol');
    ol.className = 'blog-post-list';
    posts.forEach(function (p, i) {
      var li = document.createElement('li');

      var idx = document.createElement('span');
      idx.className = 'blog-post-idx';
      idx.textContent = String(i + 1);
      li.appendChild(idx);

      var tt = document.createElement('a');
      tt.className = 'blog-post-title';
      tt.textContent = p.title;
      tt.title = p.title;
      if (p.link) {
        tt.href = p.link;
        tt.target = '_blank';
        tt.rel = 'noopener';
      } else {
        tt.className += ' no-link';
      }
      li.appendChild(tt);

      if (p.category) {
        var cat = document.createElement('span');
        cat.className = 'blog-cat';
        cat.textContent = p.category;
        cat.title = p.category;
        li.appendChild(cat);
      }

      var dt = p.date ? (p.date.getMonth() + 1) + '/' + pad2(p.date.getDate()) : p.pubText;
      if (dt) {
        var when = document.createElement('span');
        when.className = 'blog-date';
        when.textContent = dt;
        if (p.date) when.title = blogStamp(p.date);
        li.appendChild(when);
      }
      ol.appendChild(li);
    });
    wrap.appendChild(ol);
    return wrap;
  }

  function renderBlogSnap() {
    if (!el.blogSnapBody) return;
    var d = BLOG.data;
    var has = !!(d && d.blogs && d.blogs.length);

    if (el.blogSnapChip) {
      el.blogSnapChip.textContent = !has ? '스냅샷 대기' : (BLOG.source === 'cache' ? '지난 스냅샷' : '실측 스냅샷');
      el.blogSnapChip.className = 'chip ' + (!has ? 'chip-soft' : (BLOG.source === 'cache' ? 'chip-warn' : 'chip-ok'));
    }
    if (el.blogSnapLine) {
      el.blogSnapLine.textContent = has
        ? blogSummaryLine(d)
        : '네이버·티스토리·워드프레스 블로그의 RSS 주소를 본부가 모아 두면 이 자리에 최신 글과 마지막 발행일이 자동으로 표시됩니다.';
    }

    el.blogSnapBody.innerHTML = '';
    if (!has) {
      var empty = document.createElement('div');
      empty.className = 'blog-empty';
      var eb = document.createElement('b');
      eb.textContent = '아직 블로그 스냅샷이 없습니다';
      var ep = document.createElement('p');
      ep.textContent = '본부가 office_tasks 에 __BLOG_SNAPSHOT__ 행을 올리면 연결한 블로그의 최신 글·마지막 발행일이 이 자리에 자동으로 표시됩니다. 아래 원고·키워드·도매몰 디렉토리는 그대로 쓸 수 있습니다.';
      empty.appendChild(eb);
      empty.appendChild(ep);
      el.blogSnapBody.appendChild(empty);
      if (el.blogSnapNote) {
        el.blogSnapNote.textContent = SB.connected
          ? '서버 연결됨 · 블로그 스냅샷을 기다리는 중입니다.'
          : 'AI 서버를 연결하면 본부가 모은 블로그 RSS 스냅샷을 받아 옵니다.';
      }
      return;
    }

    /* ① 요약 — 연결 블로그 수 · 최근 발행 경과일 · 수집 최신 글 수 · 기준 시각 */
    var stats = document.createElement('div');
    stats.className = 'blog-stats';
    stats.appendChild(blogStatNode('연결 블로그', ytFmt(d.blogs.length) + '곳'));
    stats.appendChild(blogStatNode('최근 발행', d.latestDays || '—'));
    stats.appendChild(blogStatNode('수집 최신 글', ytFmt(d.postTotal) + '건'));
    stats.appendChild(blogStatNode('기준 시각', d.capturedAt ? blogStamp(d.capturedAt) : (d.capturedText || '—')));
    el.blogSnapBody.appendChild(stats);

    var views = document.createElement('p');
    views.className = 'blog-views-note';
    views.textContent = '조회수·방문자는 RSS에 없어서 표시하지 않아요';
    el.blogSnapBody.appendChild(views);

    /* ② 블로그별 카드 */
    var cards = document.createElement('div');
    cards.className = 'blog-cards';
    d.blogs.forEach(function (bg) { cards.appendChild(blogCardNode(bg)); });
    el.blogSnapBody.appendChild(cards);

    /* ③ 최신 글 목록 */
    if (d.posts.length) {
      el.blogSnapBody.appendChild(blogPostList(d.posts));
    } else {
      var noP = document.createElement('p');
      noP.className = 'yt-meta';
      noP.textContent = '스냅샷에 글 목록이 아직 없습니다 · 블로그에서 직접 확인해 주세요.';
      el.blogSnapBody.appendChild(noP);
    }

    if (el.blogSnapNote) {
      el.blogSnapNote.textContent = BLOG.source === 'cache'
        ? '이 기기에 마지막으로 저장된 블로그 스냅샷입니다 · 새로고침하거나 서버가 연결되면 최신값으로 바뀝니다.'
        : '본부가 office_tasks 에 올린 RSS 수집 스냅샷입니다 · 새로고침을 누르면 바로 다시 받습니다.';
    }
  }

  /* ---------------- ✅ 결재함 (v48) ----------------
     office_tasks 한 테이블만 씁니다(새 SQL 없음).
       · 대기 안건  : title = '[결재] 안건'      · owner = 'boss'  · done = false
       · 승인/보류/반려 : title = '[결재✓|⏸|✕] 안건' · owner = 처리한 비서 · done = true
       · 처리 시각  : updated_at
     할 일 화면은 위 접두어가 붙은 행을 걸러 내므로 일반 할 일과 섞이지 않습니다. */

  function apvParse(title) {
    var m = APV_RE.exec(String(title || ''));
    if (!m) return null;
    return {
      mark: m[1] || '',
      state: APV_MARK_STATE[m[1] || ''] || 'pending',
      title: String(title).slice(m[0].length).replace(/^\s+/, '') || '(제목 없음)'
    };
  }

  function apvStateOf(t) {
    var p = apvParse(t && t.title);
    return p ? APV[p.state] : null;
  }

  function apvPendingList() {
    return state.tasks.filter(function (t) {
      if (isSnapshotRow(t)) return false;    /* v55~ — 유튜브·블로그 스냅샷 행은 결재함 제외 */
      var p = apvParse(t.title);
      return p && p.state === 'pending';
    }).sort(byCreated);
  }

  function apvDoneList() {
    return state.tasks.filter(function (t) {
      if (isSnapshotRow(t)) return false;    /* v55~ — 유튜브·블로그 스냅샷 행은 결재함 제외 */
      var p = apvParse(t.title);
      return p && p.state !== 'pending';
    }).sort(function (a, b) { return byCreated(b, a); });
  }

  /* 12/01 08:20 — 처리 시각·안건 등록 시각 표기 */
  function apvStamp(isoStr) {
    if (!isoStr) return '';
    var d = new Date(isoStr);
    if (isNaN(d.getTime())) return '';
    return (d.getMonth() + 1) + '/' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  /* 처리한 사람 표기 — 할 일의 '대표님 결정' 대신 사람 이름으로 */
  function apvWho(id) {
    if (PEOPLE[id]) return pnameOf(id);
    return ownerLabel(id);
  }

  function apvCountText() {
    var wait = apvPendingList().length;
    var done = apvDoneList();
    var ok = 0;
    var held = 0;
    done.forEach(function (t) {
      var p = apvParse(t.title);
      if (!p) return;
      if (p.state === 'approved') ok += 1;
      else held += 1;
    });
    return { wait: wait, done: done.length, ok: ok, held: held };
  }

  /* 메뉴·대시보드·PC 패널에 같은 숫자를 한 번에 칠합니다. */
  function paintApvCounts() {
    var c = apvCountText();
    if (el.apvMenuBadge) {
      el.apvMenuBadge.textContent = String(c.wait);
      el.apvMenuBadge.title = '대표님 결정 대기 ' + c.wait + '건';
    }
    if (el.apvStatWait) el.apvStatWait.textContent = String(c.wait);
    if (el.apvStatOk) el.apvStatOk.textContent = String(c.ok);
    if (el.apvStatHold) el.apvStatHold.textContent = String(c.held);
    if (el.apvWaitChip) el.apvWaitChip.textContent = c.wait + '건';
    if (el.apvDoneChip) el.apvDoneChip.textContent = c.done + '건';
    if (el.askChip) el.askChip.textContent = c.wait + '건';
    if (el.apvSourceChip) {
      el.apvSourceChip.textContent = SB.connected ? '서버 동기화' : '기기 저장';
      el.apvSourceChip.className = 'chip ' + (SB.connected ? 'chip-ok' : 'chip-soft');
    }
    if (el.apvHeroNote) {
      el.apvHeroNote.textContent = SB.connected
        ? 'office_tasks 에 바로 기록되고 4기기와 맞춰집니다 · 처리한 안건은 [되돌리기]로 다시 열 수 있습니다.'
        : '기기에만 저장 중 · AI 서버를 연결하면 4기기와 함께 쓰고, 같은 office_tasks 를 그대로 씁니다.';
    }
  }

  /* 안건 한 줄 — 대기면 [승인][보류][반려], 처리했으면 결과·시각·담당과 [되돌리기] */
  function apvRow(t, bucket) {
    var p = apvParse(t.title);
    var st = APV[(p && p.state) || 'pending'];
    var li = document.createElement('li');
    li.className = 'apv-item st-' + st.key;
    li.setAttribute('data-apv-id', t.id);

    var top = document.createElement('div');
    top.className = 'apv-top';

    var chip = document.createElement('span');
    chip.className = st.chip + ' apv-chip';
    chip.textContent = st.mark ? st.mark + ' ' + st.label : '⏳ ' + st.label;
    top.appendChild(chip);

    var titleEl = document.createElement('p');
    titleEl.className = 'apv-title';
    titleEl.textContent = p ? p.title : String(t.title || '');
    top.appendChild(titleEl);
    li.appendChild(top);

    var meta = document.createElement('p');
    meta.className = 'apv-meta';
    var bits = [];
    if (st.key === 'pending') {
      bits.push('올린 때 ' + (apvStamp(t.created_at) || '기록 없음'));
    } else {
      bits.push('처리 ' + (apvStamp(t.updated_at) || apvStamp(t.created_at) || '기록 없음'));
      bits.push('담당 ' + apvWho(t.owner));
    }
    if (t.unsynced) bits.push('기기에만');
    meta.textContent = bits.join(' · ');
    li.appendChild(meta);

    var acts = document.createElement('div');
    acts.className = 'apv-actions';
    if (bucket === 'wait') {
      [['approved', '승인', 'ok'], ['hold', '보류', 'hold'], ['rejected', '반려', 'no']].forEach(function (b) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'apv-btn ' + b[2];
        btn.setAttribute('data-apv-decide', b[0]);
        btn.setAttribute('aria-label', (p ? p.title : t.title) + ' ' + b[1]);
        btn.textContent = b[1];
        acts.appendChild(btn);
      });
    } else {
      var undo = document.createElement('button');
      undo.type = 'button';
      undo.className = 'apv-btn undo';
      undo.setAttribute('data-apv-reopen', '1');
      undo.textContent = '되돌리기';
      acts.appendChild(undo);
    }
    /* v53 — 항목별 삭제(두 번 눌러 확인). 대기·처리 완료 둘 다에서 숨길 수 있습니다. */
    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'apv-btn del';
    del.setAttribute('data-apv-del', '1');
    del.setAttribute('aria-label', (p ? p.title : t.title) + ' 삭제');
    del.title = '이 결재 항목을 삭제';
    del.innerHTML = '<span aria-hidden="true">🗑️</span> <span class="apv-del-txt">삭제</span>';
    acts.appendChild(del);
    li.appendChild(acts);
    return li;
  }

  function apvEmptyRow(text) {
    var li = document.createElement('li');
    li.className = 'apv-empty';
    li.textContent = text;
    return li;
  }

  function renderApprovals() {
    if (!el.apvWaitList || !el.apvDoneList) return;
    var wait = apvPendingList();
    var done = apvDoneList();

    el.apvWaitList.innerHTML = '';
    if (wait.length) {
      wait.forEach(function (t) { el.apvWaitList.appendChild(apvRow(t, 'wait')); });
    } else {
      el.apvWaitList.appendChild(apvEmptyRow(apvDoneList().length
        ? '결정을 기다리는 안건이 없습니다. 새 안건을 올리거나 처리 완료에서 되돌릴 수 있어요.'
        : '아직 안건이 없습니다. 위에 한 줄 올리면 대표님 결정 대기로 들어갑니다.'));
    }

    el.apvDoneList.innerHTML = '';
    if (done.length) {
      done.forEach(function (t) { el.apvDoneList.appendChild(apvRow(t, 'done')); });
    } else {
      el.apvDoneList.appendChild(apvEmptyRow('처리한 안건이 아직 없습니다.'));
    }

    paintApvCounts();
    renderAskList();
    renderPcSide();
  }

  /* 대시보드 '대표님 결정 대기' — 결재함의 대기 안건을 그대로 보여 줍니다. */
  function renderAskList() {
    if (!el.askList) return;
    var wait = apvPendingList();
    el.askList.innerHTML = '';
    if (!wait.length) {
      var li = document.createElement('li');
      li.className = 'ask-empty';
      li.textContent = '결정을 기다리는 안건이 없습니다.';
      el.askList.appendChild(li);
    } else {
      wait.slice(0, 4).forEach(function (t) {
        var p = apvParse(t.title);
        var row = document.createElement('li');
        var b = document.createElement('b');
        b.textContent = p ? p.title : t.title;
        var s = document.createElement('span');
        s.textContent = '올린 때 ' + (apvStamp(t.created_at) || '기록 없음') + ' · 결재함에서 승인·보류·반려';
        row.appendChild(b);
        row.appendChild(s);
        row.addEventListener('click', function () { setView('approval'); });
        el.askList.appendChild(row);
      });
    }
    if (el.askNote) {
      el.askNote.textContent = wait.length
        ? '결재함에서 [승인]·[보류]·[반려] 한 번이면 끝납니다.'
        : '새 안건은 결재함에서 올릴 수 있습니다.';
    }
    if (el.askChip) el.askChip.textContent = wait.length + '건';
  }

  /* 결정 한 번 — 화면 먼저, 서버 반영 실패하면 되돌립니다. */
  function decideApproval(t, key) {
    var cur = liveTask(t);
    var p = apvParse(cur.title);
    var st = APV[key];
    if (!p || !st || st.key === 'pending') return;
    var prev = { title: cur.title, owner: cur.owner, done: cur.done, updated_at: cur.updated_at };
    var by = PEOPLE[ME.id] ? ME.id : 'boss';
    cur.title = '[결재' + st.mark + '] ' + p.title;
    cur.owner = by;
    cur.done = true;
    cur.updated_at = new Date().toISOString();
    renderApprovals();
    renderTasks();

    function rollback(why) {
      cur.title = prev.title;
      cur.owner = prev.owner;
      cur.done = prev.done;
      cur.updated_at = prev.updated_at;
      renderApprovals();
      renderTasks();
      toast(why);
    }

    if (cur.unsynced || !SB.connected) {
      toast('[' + st.label + '] 기기에만 기록했어요 · 서버를 연결하면 4인방에 전달됩니다', 3000);
      return;
    }
    taskWrite(sbPatch('office_tasks', cur.id, {
      title: cur.title, owner: cur.owner, done: true, updated_at: cur.updated_at
    })).then(function () {
      toast(p.title + ' → [' + st.label + '] · ' + apvWho(by) + ' 처리로 기록했어요', 3200);
      pullTasks().catch(function () {});
    }).catch(function () {
      rollback('서버 반영 실패 · 연결을 확인해 주세요');
    });
  }

  /* 되돌리기 — 대기 상태로 되돌리고 대표님 결정 대기로 올립니다. */
  function reopenApproval(t) {
    var cur = liveTask(t);
    var p = apvParse(cur.title);
    if (!p || p.state === 'pending') return;
    var prev = { title: cur.title, owner: cur.owner, done: cur.done, updated_at: cur.updated_at };
    cur.title = '[결재] ' + p.title;
    cur.owner = 'boss';
    cur.done = false;
    cur.updated_at = new Date().toISOString();
    renderApprovals();
    renderTasks();
    if (cur.unsynced || !SB.connected) { toast('대기로 되돌렸어요 · 기기에만'); return; }
    taskWrite(sbPatch('office_tasks', cur.id, {
      title: cur.title, owner: cur.owner, done: false, updated_at: cur.updated_at
    })).then(function () {
      toast('대기로 되돌렸어요');
      pullTasks().catch(function () {});
    }).catch(function () {
      cur.title = prev.title;
      cur.owner = prev.owner;
      cur.done = prev.done;
      cur.updated_at = prev.updated_at;
      renderApprovals();
      renderTasks();
      toast('서버 반영 실패 · 연결을 확인해 주세요');
    });
  }

  /* v53 — 결재 항목 삭제 — 화면에서 먼저 빼고 office_tasks 행을 DELETE 합니다.
     실패하면 원래 자리로 되돌리고 알립니다. */
  function deleteApproval(t) {
    var cur = liveTask(t);
    var idx = state.tasks.indexOf(cur);
    taskGone[cur.id] = Date.now();
    state.tasks = state.tasks.filter(function (x) { return x.id !== cur.id; });
    renderApprovals();
    renderTasks();

    function restore(why) {
      delete taskGone[cur.id];
      if (!state.tasks.some(function (x) { return x.id === cur.id; })) {
        if (idx >= 0) state.tasks.splice(idx, 0, cur);
        else state.tasks.push(cur);
      }
      renderApprovals();
      renderTasks();
      toast(why, 3200);
    }

    if (cur.unsynced || !SB.connected) {
      toast('결재 항목을 삭제했어요 · 이 기기에만', 2800);
      return;
    }
    taskWrite(sbDelete('office_tasks', cur.id)).then(function () {
      /* 지운 뒤에 들어온 조회가 되살리지 않도록 시각을 남깁니다(taskGone 과 함께). */
      lastTaskWriteAt = Date.now();
      toast('결재 항목을 삭제했어요', 2600);
      pullTasks().catch(function () {});
    }).catch(function () {
      restore('서버 삭제 실패 · 연결을 확인해 주세요');
    });
  }

  function addApproval(text) {
    var body = String(text || '').replace(/\s+/g, ' ').trim();
    if (!body) return;
    body = body.replace(/^\[결재[✓⏸✕]?\]\s*/, '');      /* 붙여 넣은 접두어는 한 번 벗깁니다 */
    var t = {
      id: uid(),
      title: '[결재] ' + body.slice(0, 300),
      owner: 'boss',
      done: false,
      due_date: '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    state.tasks.push(t);
    renderApprovals();
    renderTasks();
    if (!SB.connected) {
      t.unsynced = true;
      toast('안건을 올렸어요 · 기기에만 저장(서버 연결 시 4인방 공유)');
      return;
    }
    taskWrite(sbInsert('office_tasks', { id: t.id, title: t.title, owner: 'boss', done: false, due_date: null }))
      .then(function () {
        pullTasks().catch(function () {});
        toast('안건을 올렸어요 · 대표님 결정 대기로 들어갔습니다');
      })
      .catch(function () {
        t.unsynced = true;
        renderApprovals();
        toast('서버 저장 실패 · 이 기기에만 담아 뒀어요');
      });
  }

  /* 첫 배포 기기에서 대표님 결정 대기 3건을 한 번만 올립니다(이미 있으면 아무 것도 하지 않음). */
  function seedApprovals() {
    if (!state.tasks.length) return;
    /* 이미 [결재] 안건이 있으면(다른 기기가 먼저 올렸어도) 아무 것도 하지 않습니다. */
    if (state.tasks.some(function (t) { return apvParse(t.title); })) return;
    var done = false;
    try { done = localStorage.getItem(APV_SEED_KEY) === '1'; } catch (e) { done = false; }
    if (done) return;
    try { localStorage.setItem(APV_SEED_KEY, '1'); } catch (e) { /* ignore */ }
    var made = [];
    APV_SEED.forEach(function (text, i) {
      var t = {
        id: uid(),
        title: '[결재] ' + text,
        owner: 'boss',
        done: false,
        due_date: '',
        created_at: new Date(Date.now() + i * 1000).toISOString(),
        updated_at: new Date().toISOString(),
        unsynced: !SB.connected
      };
      state.tasks.push(t);
      made.push(t);
    });
    renderApprovals();
    renderTasks();
    if (!SB.connected) return;
    var pending = made.length;
    made.forEach(function (t) {
      sbInsert('office_tasks', { id: t.id, title: t.title, owner: 'boss', done: false, due_date: null })
        .then(function () { t.unsynced = false; })
        .catch(function () { t.unsynced = true; })
        .then(function () {
          pending -= 1;
          if (pending === 0) { renderApprovals(); pullTasks().catch(function () {}); }
        });
    });
  }

  function renderCrew() {
    var row = el.crewRow;
    row.innerHTML = '';
    CREW.forEach(function (c) {
      var p = PEOPLE[c.id];
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'crew-mini';
      card.setAttribute('data-view', 'assistants');
      card.innerHTML = '<div class="avatar ' + p.cls + '">' + p.initial + '</div>' +
        '<div class="crew-mini-txt"><b>' + pname(p) + '</b><span>' + c.device + ' · ' + c.handle + '</span></div>';
      card.addEventListener('click', function () { setView('assistants'); });
      row.appendChild(card);
    });

    var list = el.crewList;
    list.innerHTML = '';
    CREW.forEach(function (c) {
      var p = PEOPLE[c.id];
      var card = document.createElement('article');
      card.className = 'card crew-card';
      card.innerHTML =
        '<div class="crew-head">' +
          '<div class="avatar ' + p.cls + '">' + p.initial + '</div>' +
          '<div class="crew-head-txt"><h3>' + pname(p) + '</h3><p>' + c.device + ' · ' + c.handle + '</p></div>' +
          '<span class="chip chip-ok">대기</span>' +
        '</div>' +
        '<p class="crew-role">' + c.role + '</p>' +
        '<div class="crew-tags">' + c.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>';
      list.appendChild(card);
    });
  }

  /* ---------------- 🗺️ 오피스 맵 ---------------- */
  /* 캐릭터는 평면도(1402×1122) 위 노드를 그래프로 이어 실제로 걸어 다닙니다.
     노드의 room 값에 따라 말풍선 멘트와 '현재 위치' 카드가 방에 맞춰 바뀝니다. */
  /* v50 — 무대는 실사풍 고층건물 단면(1F 로비·라운지 / 2F 대회의실 / 3F 실무층 /
     4F 지휘실 / PH 대표실). 좌표는 무대 폭·높이의 %이고, 왼쪽 유리 승강기 코어(x 24%)가
     층을 잇는 통로입니다. 캐릭터는 같은 층에서는 바닥을 걷고, 층이 다르면 코어를 탑니다.
     ── y 는 각 층 바닥(밝게 빛나는 슬래브) 상단 실측값입니다(사진 1900×1188 → 41.16 / 55.05 /
        68.77 / 81.06 / 93.77%). 캐릭터는 발끝이 이 선에 닿도록 그려집니다. */
  var MAP_NODES = {
    /* 👑 PH · 대표실 (41.16%) */
    phL:  { x: 35, y: 40.9, room: 'boss' },
    phD:  { x: 46, y: 40.9, room: 'boss' },
    phR:  { x: 56, y: 40.9, room: 'boss' },
    phT:  { x: 67, y: 40.9, room: 'boss' },
    ePH:  { x: 24, y: 40.9, room: 'boss' },
    /* 👑 4F · 지휘실(전략기획) (55.05%) */
    c4a:  { x: 36, y: 54.8, room: 'command' },
    c4b:  { x: 47.5, y: 54.8, room: 'command' },
    c4c:  { x: 59, y: 54.8, room: 'command' },
    c4d:  { x: 70, y: 54.8, room: 'command' },
    e4:   { x: 24, y: 54.8, room: 'command' },
    /* 🛠️ 3F · 소싱·콘텐츠 실무층 (68.77%) */
    k3a:  { x: 34.5, y: 68.5, room: 'desk' },
    k3b:  { x: 45.5, y: 68.5, room: 'desk' },
    k3c:  { x: 56.5, y: 68.5, room: 'desk' },
    k3d:  { x: 67.5, y: 68.5, room: 'desk' },
    k3e:  { x: 76, y: 68.5, room: 'desk' },
    e3:   { x: 24, y: 68.5, room: 'desk' },
    /* 🏛️ 2F · 대회의실 (81.06%) */
    g2a:  { x: 35, y: 80.8, room: 'grand' },
    g2b:  { x: 46.5, y: 80.8, room: 'grand' },
    g2c:  { x: 58, y: 80.8, room: 'grand' },
    g2d:  { x: 69.5, y: 80.8, room: 'grand' },
    e2:   { x: 24, y: 80.8, room: 'grand' },
    /* ☕ 1F · 로비·라운지 (93.77%) */
    l1a:  { x: 33.5, y: 93.5, room: 'lounge' },
    l1b:  { x: 44, y: 93.5, room: 'lounge' },
    l1c:  { x: 54.5, y: 93.5, room: 'lounge' },
    l1d:  { x: 65, y: 93.5, room: 'lounge' },
    l1e:  { x: 75, y: 93.5, room: 'lounge' },
    e1:   { x: 24, y: 93.5, room: 'lounge' }
  };

  /* 왼쪽 승강기 코어(x 24%)가 층을 세로로 잇습니다. 나머지는 층마다 바닥 한 줄. */
  var MAP_EDGES = [
    ['e1', 'e2'], ['e2', 'e3'], ['e3', 'e4'], ['e4', 'ePH'],
    /* PH */
    ['ePH', 'phL'], ['phL', 'phD'], ['phD', 'phR'], ['phR', 'phT'],
    /* 4F */
    ['e4', 'c4a'], ['c4a', 'c4b'], ['c4b', 'c4c'], ['c4c', 'c4d'],
    /* 3F */
    ['e3', 'k3a'], ['k3a', 'k3b'], ['k3b', 'k3c'], ['k3c', 'k3d'], ['k3d', 'k3e'],
    /* 2F */
    ['e2', 'g2a'], ['g2a', 'g2b'], ['g2b', 'g2c'], ['g2c', 'g2d'],
    /* 1F */
    ['e1', 'l1a'], ['l1a', 'l1b'], ['l1b', 'l1c'], ['l1c', 'l1d'], ['l1d', 'l1e']
  ];

  var MAP_LINK = {};
  MAP_EDGES.forEach(function (e) {
    (MAP_LINK[e[0]] = MAP_LINK[e[0]] || []).push(e[1]);
    (MAP_LINK[e[1]] = MAP_LINK[e[1]] || []).push(e[0]);
  });

  /* 노드 그래프 최단 경로(BFS) — 복도와 승강기 코어만 따라 걷게 합니다. */
  function mapPath(from, to) {
    if (!MAP_NODES[from] || !MAP_NODES[to] || from === to) return [];
    var prev = {};
    var seen = {};
    var q = [from];
    seen[from] = true;
    while (q.length) {
      var cur = q.shift();
      var nb = MAP_LINK[cur] || [];
      for (var i = 0; i < nb.length; i++) {
        var n = nb[i];
        if (seen[n]) continue;
        seen[n] = true;
        prev[n] = cur;
        if (n === to) {
          var out = [to];
          var p = to;
          while (p !== from) {
            p = prev[p];
            if (!p) return [];
            out.unshift(p);
          }
          return out.slice(1);
        }
        q.push(n);
      }
    }
    return [];
  }

  var MAP_CAST = [
    {
      /* 대표님은 최상층 대표실에 늘 있습니다 — 층을 옮기지 않고, 자리에서 의사결정만 합니다. */
      id: 'boss', station: 'phD', bubble: 'right',
      place: '👑 대표실 · 최상층', duty: '총괄 의사결정',
      spots: ['phD'], trips: [], speed: 0, tripChance: 0,
      moods: {
        boss: ['결재 검토 중', '전사 방향 정리', '보고 확인 중', '의사결정 대기'],
        command: ['지휘실 점검'], grand: ['대회의실 입장'], lounge: ['라운지 잠깐'],
        walk: ['자리 이동 중']
      }
    },
    {
      id: 'director', station: 'c4a', bubble: 'right',
      place: '👑 지휘실', duty: '지휘실 대기 · 지시 대기',
      spots: ['c4a', 'c4b', 'c4c'],
      trips: ['phR', 'g2b', 'l1c', 'k3c'],
      speed: 4.2, tripChance: 0.16,
      moods: {
        command: ['지시 정리 중', '원고 사실 검수', '발행·시트 확인', '소싱 4종 취합', '4인방 보고 대기'],
        desk: ['실무층 점검', '시트 반영 확인', '진행 상황 취합'],
        boss: ['대표실 보고 중', '결재 안건 정리'],
        grand: ['대회의실 입장', '회의 준비 중', '보고 한 줄 정리'],
        lounge: ['커피 한 잔', '잠깐 환기 중', '라운지에서 정리'],
        walk: ['이동 중…', '자리 비움', '엘리베이터 탑승']
      }
    },
    {
      id: 'jju1', station: 'k3a', bubble: 'up',
      place: '🛠️ 3F 실무층', duty: '1번 채널 대기 중',
      spots: ['k3a', 'k3b', 'k3d'],
      trips: ['g2a', 'l1c', 'c4b', 'phR'],
      speed: 4.8, tripChance: 0.15,
      moods: {
        desk: ['스레드 체크 중', '유튜브 대본 작성', '소싱 확인 중', '1번 원고 다듬기'],
        command: ['지휘실 보고 중', '지시 받는 중'],
        boss: ['대표실 보고 중', '결재 요청'],
        grand: ['대본 공유 중', '주제 3종 정리', '회의실 대기'],
        lounge: ['커피 타는 중', '머리 식히는 중'],
        walk: ['이동 중…', '복도 지나는 중', '엘리베이터 탑승']
      }
    },
    {
      id: 'jju2', station: 'k3b', bubble: 'up',
      place: '🛠️ 3F 실무층', duty: '2번 채널 대기 중',
      spots: ['k3b', 'k3c'],
      trips: ['g2c', 'l1b', 'c4c', 'phR'],
      speed: 4.6, tripChance: 0.15,
      moods: {
        desk: ['1688 신상품 서칭', '2번 채널 체크', '소싱가 비교 중', '원고 발행 확인'],
        command: ['지휘실 보고 중', '소싱 취합 중'],
        boss: ['대표실 보고 중', '결재 요청'],
        grand: ['1688 후보 공유', '신상품 정리 중', '회의실 대기'],
        lounge: ['커피 한 모금', '소파에서 점검'],
        walk: ['이동 중…', '1688 보러 가는 중', '엘리베이터 탑승']
      }
    },
    {
      id: 'jju3', station: 'k3c', bubble: 'up',
      place: '🛠️ 3F 실무층', duty: '3번 채널 대기 중',
      spots: ['k3c', 'k3d', 'k3b'],
      trips: ['g2b', 'l1c', 'c4b'],
      speed: 5, tripChance: 0.15,
      moods: {
        desk: ['3번 채널 체크', '업리카 세션 확인', '오늘 할 일 정리', '소싱 확인 중'],
        command: ['지휘실 보고 중', '일정 조율 중'],
        boss: ['대표실 보고 중'],
        grand: ['발행 결과 공유', '체크리스트 정리', '회의실 대기'],
        lounge: ['잠깐 숨 고르기', '라운지 대기'],
        walk: ['이동 중…', '잠시 자리 비움', '엘리베이터 탑승']
      }
    }
  ];

  /* 층 이름 — 이동 중 말풍선("▲ 대표실로 이동")과 상태 카드에 씁니다. */
  var FLOOR_OF = {
    boss:    { no: 'PH', name: '대표실',   idx: 5 },
    command: { no: '4F', name: '지휘실',   idx: 4 },
    desk:    { no: '3F', name: '실무층',   idx: 3 },
    grand:   { no: '2F', name: '대회의실', idx: 2 },
    lounge:  { no: '1F', name: '로비·라운지', idx: 1 }
  };

  var ROOM_LABEL = {
    grand: '🏛️ 대회의실', command: '👑 지휘실', lounge: '☕ 라운지',
    boss: '👑 대표실', desk: '🛠️ 실무층'
  };

  function latestBy(author) {
    var latest = null;
    state.messages.forEach(function (m) {
      if (m.author !== author) return;
      if (!latest || new Date(m.created_at) > new Date(latest.created_at)) latest = m;
    });
    return latest;
  }

  function clipText(text, max) {
    var plain = String(text || '').replace(/\s+/g, ' ').trim();
    var chars = Array.from(plain);
    if (chars.length <= max) return chars.join('');
    return chars.slice(0, max - 1).join('') + '…';
  }

  function pickPhrase(pool, prev) {
    if (!pool || !pool.length) return '대기 중';
    if (pool.length === 1) return pool[0];
    var pick = pool[Math.floor(Math.random() * pool.length)];
    var guard = 0;
    while (pick === prev && guard++ < 6) pick = pool[Math.floor(Math.random() * pool.length)];
    return pick;
  }

  /* ---------------- 걷기 엔진 ---------------- */
  var WALKERS = [];
  var WALK = { raf: 0, on: false, last: 0, w: 0, h: 0, layoutAt: 0, moodAt: 0 };

  function walkerOf(id) {
    for (var i = 0; i < WALKERS.length; i++) if (WALKERS[i].id === id) return WALKERS[i];
    return null;
  }

  /* v50 — PC(1024px 이상)에서는 무대를 '남은 화면에 들어가는 가장 큰 사진 크기'로 맞춥니다.
     사진 비율(1900×1188)을 절대 깨지 않으므로 층 좌표(%)가 어긋나지 않습니다.
     폰·태블릿은 CSS 너비 100% + 비율 그대로라 여기서는 손대지 않습니다. */
  var STAGE_RATIO = 1900 / 1188;

  function fitMapStage() {
    var st = el.mapStage;
    if (!st) return null;
    var card = st.parentElement;
    var wide = (window.innerWidth || 0) >= 1024;
    if (!wide || !card) {
      st.style.width = '';
      st.style.height = '';
      return null;
    }
    var cs = window.getComputedStyle(card);
    var aw = card.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0);
    var ah = card.clientHeight - parseFloat(cs.paddingTop || 0) - parseFloat(cs.paddingBottom || 0);
    if (!(aw > 0) || !(ah > 0)) return null;
    var w = Math.floor(Math.min(aw, ah * STAGE_RATIO));
    var h = Math.floor(w / STAGE_RATIO);
    if (Math.abs(st.clientWidth - w) > 1 || Math.abs(st.clientHeight - h) > 1) {
      st.style.width = w + 'px';
      st.style.height = h + 'px';
    }
    return { w: w, h: h };
  }

  function measureStage() {
    if (!el.mapStage) return false;
    fitMapStage();
    /* v50 — 좌표 레이어(mapLayer)의 폭을 기준으로 잽니다.
       폰에서는 레이어가 무대보다 넓어(사진 좌우 크롭) 건물이 커 보입니다. */
    var layer = el.mapLayer || el.mapStage;
    WALK.w = layer.clientWidth;
    WALK.h = el.mapStage.clientHeight;
    var cardEl = el.mapStage.parentElement;
    WALK.cardH = cardEl ? cardEl.clientHeight : 0;
    /* 사진 폭에 비례하는 글자·캐릭터 크기를 CSS 가 쓸 수 있게 --sw 를 넘깁니다. */
    if (WALK.w && el.mapStage.dataset.sw !== String(WALK.w)) {
      el.mapStage.dataset.sw = String(WALK.w);
      el.mapStage.style.setProperty('--sw', WALK.w + 'px');
    }
    /* 무대 폭에 따라 층 이름표·말풍선을 줄입니다(컨테이너 질의 대신 클래스).
       PC 2단의 좁은 단(약 420px)과 폰이 같은 '좁은 무대'입니다. */
    if (WALK.w) {
      el.mapStage.classList.toggle('is-tight', WALK.w < 540);
      el.mapStage.classList.toggle('is-mid', WALK.w >= 540 && WALK.w < 720);
      el.mapStage.classList.toggle('is-wide', WALK.w >= 760);
    }
    return !!(WALK.w && WALK.h);
  }

  function moveFig(w) {
    if (!w.el) return;
    var px = (WALK.w || 0) * w.x / 100;
    var py = (WALK.h || 0) * w.y / 100;
    /* v50 — 2등신 전신 캐릭터는 '발끝'이 층 바닥 좌표에 닿아야 합니다(-100%). */
    w.el.style.transform = 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px) translate(-50%,-100%)';
    w.el.style.zIndex = String(10 + Math.round(w.y));
  }

  function setWalkState(w, walking) {
    var body = w.el && w.el.querySelector('.map-fig-body');
    if (!body) return;
    if (w.landTimer) { clearTimeout(w.landTimer); w.landTimer = 0; }
    body.classList.remove('is-land');
    body.classList.toggle('is-walk', walking);
    body.classList.toggle('is-idle', !walking);
  }

  /* 걷는 방향 — 그림만 좌우로 뒤집고 이름표 글자는 그대로 둡니다. */
  function setFacing(w, dir) {
    if (w.dir === dir) return;
    w.dir = dir;
    if (w.el) w.el.dataset.dir = dir;
  }

  function planWalker(w, now) {
    var cfg = w.cfg;
    var trip = Math.random() < (cfg.tripChance || 0.18);
    var pool = (trip ? cfg.trips : cfg.spots) || [cfg.station];
    /* 대표님처럼 한 자리에만 있는 사람은 목적지가 비어 있습니다 — 그냥 자리를 지킵니다. */
    if (!pool || !pool.length) {
      w.idleUntil = now + 6000;
      return;
    }
    var goal = pool[Math.floor(Math.random() * pool.length)];
    if (goal === w.node && pool.length > 1) {
      goal = pool[(pool.indexOf(goal) + 1) % pool.length];
    }
    var path = mapPath(w.node, goal);
    if (!path.length) {
      w.idleUntil = now + 2400;
      return;
    }
    w.trip = trip;
    w.path = path;
    w.target = w.path.shift();
    w.showLatest = false;

    var goalRoom = (MAP_NODES[goal] || {}).room;
    var curRoom = (MAP_NODES[w.node] || {}).room;
    if (goalRoom !== curRoom) {
      /* 층이 다르면 승강기 코어를 탑니다 — ▲(위층으로) / ▼(아래층으로) */
      var gf = FLOOR_OF[goalRoom] || {};
      var cf = FLOOR_OF[curRoom] || {};
      w.moveLabel = ((gf.idx || 0) > (cf.idx || 0) ? '▲ ' : '▼ ') + (gf.name || '이동') + '로 이동';
    } else {
      w.moveLabel = '';
    }
    w.mood = w.moveLabel || pickPhrase(cfg.moods.walk, w.mood);
    w.moodUntil = now + 3400 + Math.random() * 1600;
    paintBubble(w);
    setWalkState(w, true);
  }

  function arrive(w, now) {
    setWalkState(w, false);
    w.moveLabel = '';
    var room = (MAP_NODES[w.node] || {}).room || 'command';
    var pool = (w.cfg.moods && w.cfg.moods[room]) || w.cfg.moods.command || ['대기 중'];
    var last = latestBy(w.id);
    w.showLatest = !!(last && Math.random() < 0.45);
    if (!w.showLatest) w.mood = pickPhrase(pool, w.mood);
    w.idleUntil = now + 4200 + Math.random() * 5200;
    w.moodUntil = now + 3400 + Math.random() * 3200;
    paintBubble(w);

    var body = w.el && w.el.querySelector('.map-fig-body');
    if (body) {
      body.classList.remove('is-walk', 'is-idle');
      body.classList.add('is-land');
      w.landTimer = setTimeout(function () {
        w.landTimer = 0;
        body.classList.remove('is-land');
        body.classList.add('is-idle');
      }, 520);
    }
    updateMap(false);
  }

  function stepWalker(w, dt, now) {
    if (!w.target) {
      if (now < w.idleUntil) return;
      planWalker(w, now);
      return;
    }
    var t = MAP_NODES[w.target];
    if (!t) { w.target = null; return; }
    var dx = t.x - w.x;
    var dy = t.y - w.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    /* 걷는 방향으로 얼굴을 돌립니다(이름표 글자는 그대로 — 그림만 좌우 반전). */
    if (Math.abs(dx) > 0.3) setFacing(w, dx < 0 ? 'l' : 'r');
    var step = (w.cfg.speed || 4.6) * dt;
    if (dist <= step) {
      w.x = t.x;
      w.y = t.y;
      w.node = w.target;
      w.target = null;
      if (w.path.length) { w.target = w.path.shift(); return; }
      arrive(w, now);
      return;
    }
    w.x += (dx / dist) * step;
    w.y += (dy / dist) * step;
  }

  function narrowScreen() {
    return (window.innerWidth || document.documentElement.clientWidth || 0) < 480;
  }

  function bubbleClip() {
    var sw = WALK.w || (el.mapStage ? el.mapStage.clientWidth : 0);
    if (sw && sw < 540) return 9;
    if (sw && sw < 720) return 14;
    return narrowScreen() ? 12 : 18;
  }

  function paintBubble(w) {
    if (!w.bubble) return;
    var txtEl = w.bubble.querySelector('.bub-txt');
    if (!txtEl) return;
    var txt = w.mood || w.cfg.duty;
    var hasReport = false;
    if (w.showLatest) {
      var last = latestBy(w.id);
      var plain = last ? msgText(last) : '';
      if (last && (plain || last.image_url)) {
        txt = clipText(plain || '📷 사진', bubbleClip());
        hasReport = true;
      }
    }
    /* v59 — 지금 말풍선에 뜬 글이 최근 보고면 금테로 표시(누르면 그 보고에 바로 답글) */
    w.bubble.classList.toggle('has-report', hasReport);
    if (hasReport) w.bubble.setAttribute('title', '이 보고에 답글');
    else w.bubble.removeAttribute('title');
    if (txtEl.textContent === txt) return;
    txtEl.textContent = txt;
    txtEl.classList.remove('is-pop');
    void txtEl.offsetWidth;
    txtEl.classList.add('is-pop');
    WALK.layoutAt = 0;
  }

  function rollMoods(now) {
    WALKERS.forEach(function (w) {
      if (now < w.moodUntil) return;
      w.moodUntil = now + 3800 + Math.random() * 3600;
      if (w.target) {
        w.showLatest = false;
        w.mood = (w.moveLabel && Math.random() < 0.7) ? w.moveLabel : pickPhrase(w.cfg.moods.walk, w.mood);
      } else {
        var room = (MAP_NODES[w.node] || {}).room || 'command';
        var pool = (w.cfg.moods && w.cfg.moods[room]) || w.cfg.moods.command || ['대기 중'];
        var last = latestBy(w.id);
        w.showLatest = !!(last && Math.random() < 0.4);
        if (!w.showLatest) w.mood = pickPhrase(pool, w.mood);
      }
      paintBubble(w);
      if (!w.target && Math.random() < 0.22) hop(w);
    });
  }

  /* 가끔 한 번 살짝 들썩 — 가만히 서 있어도 살아 있게 */
  function hop(w) {
    var body = w.el && w.el.querySelector('.map-fig-body');
    if (!body || body.classList.contains('is-walk')) return;
    body.classList.remove('is-idle');
    body.classList.add('is-land');
    setTimeout(function () {
      body.classList.remove('is-land');
      if (!w.target) body.classList.add('is-idle');
    }, 500);
  }

  /* ---------------- 말풍선 겹침 정리 ---------------- */
  /* 말풍선은 캐릭터(.map-fig)와 분리된 레이어에 절대 좌표로 그립니다.
     그래야 다른 캐릭터 머리 뒤로 말풍선이 숨지 않습니다. */
  var BUB_GAP = 6;
  var BUB_GAP2 = 26;

  function overlapArea(a, b) {
    var w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    var h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    return (w > 0 && h > 0) ? w * h : 0;
  }

  function bubRect(pos, cx, cy, fx, fy, fw, fh, bw, bh) {
    var gap = (pos === 'up2' || pos === 'down2') ? BUB_GAP2 : BUB_GAP;
    if (pos === 'up' || pos === 'up2') return { x: cx - bw / 2, y: fy - gap - bh, w: bw, h: bh };
    if (pos === 'down' || pos === 'down2') return { x: cx - bw / 2, y: fy + fh + gap, w: bw, h: bh };
    if (pos === 'left') return { x: fx - gap - bw, y: cy - bh / 2, w: bw, h: bh };
    return { x: fx + fw + gap, y: cy - bh / 2, w: bw, h: bh };
  }

  function bubScore(r, placed, blockers, sw, sh, owner) {
    var out = 0;
    if (r.x < 2) out += 2 - r.x;
    if (r.y < 2) out += 2 - r.y;
    if (r.x + r.w > sw - 2) out += r.x + r.w - (sw - 2);
    if (r.y + r.h > sh - 2) out += r.y + r.h - (sh - 2);
    var over = 0;
    for (var i = 0; i < placed.length; i++) over += overlapArea(r, placed[i]);
    var blocked = 0;
    for (var j = 0; j < blockers.length; j++) blocked += overlapArea(r, blockers[j].r) * blockers[j].w;
    /* 주인에게서 너무 멀어지지 않게 — 빈 층으로 말풍선이 떠내려가지 않도록 가볍게 당깁니다. */
    var far = 0;
    if (owner) {
      far = Math.abs((r.x + r.w / 2) - owner.x) * 0.55 + Math.abs((r.y + r.h / 2) - owner.y) * 1.1;
    }
    return over + blocked + out * 120 + far;
  }

  /* 이름표가 이웃 캐릭터 얼굴·다른 이름표에 가리지 않도록 좌우로 조금 비켜 놓습니다.
     가만히 있는데도 자리가 계속 바뀌면 깜박이므로, 지금 자리에 보너스 점수를 줘서 유지합니다. */
  var NAME_SHIFT = {};
  var NAME_CANDS = [0, -0.45, 0.45, -0.85, 0.85, -1.3, 1.3];

  function declutterNames(sw, sh, order, stageRect) {
    var avatars = [];
    var placedNames = [];

    order.forEach(function (w) {
      if (!w.el) return;
      var av = w.el.querySelector('.map-avatar');
      if (!av) return;
      var ar = av.getBoundingClientRect();
      avatars.push({ x: ar.x - stageRect.x, y: ar.y - stageRect.y, w: ar.width, h: ar.height });
    });

    /* 방 이름표(대회의실·지휘실·라운지)도 피합니다 */
    var zoneRects = [].map.call(el.mapStage.querySelectorAll('.zone-tag'), function (tag) {
      var tr = tag.getBoundingClientRect();
      return { x: tr.x - stageRect.x, y: tr.y - stageRect.y, w: tr.width, h: tr.height };
    });

    order.forEach(function (w) {
      if (!w.el) return;
      var nm = w.el.querySelector('.map-name');
      if (!nm || !nm.offsetWidth) return;
      var nr = nm.getBoundingClientRect();
      var nw = nr.width;
      var nh = nr.height;
      var cx = sw * w.x / 100;
      var top = nr.y - stageRect.y;
      var cur = NAME_SHIFT[w.id] || 0;
      var best = null;

      for (var i = 0; i < NAME_CANDS.length; i++) {
        var off = Math.round(NAME_CANDS[i] * nw);
        var r = { x: cx - nw / 2 + off, y: top, w: nw, h: nh };
        var score = Math.abs(off) * 0.08;
        if (r.x < 2) score += (2 - r.x) * 40;
        if (r.x + r.w > sw - 2) score += (r.x + r.w - sw + 2) * 40;
        for (var a = 0; a < avatars.length; a++) score += overlapArea(r, avatars[a]) * 1.4;
        for (var z = 0; z < zoneRects.length; z++) score += overlapArea(r, zoneRects[z]) * 0.9;
        for (var b = 0; b < placedNames.length; b++) score += overlapArea(r, placedNames[b]);
        if (off === cur) score -= 14;
        if (!best || score < best.score) best = { score: score, r: r, off: off };
      }

      NAME_SHIFT[w.id] = best.off;
      nm.style.transform = best.off ? 'translateX(' + best.off + 'px)' : '';
      placedNames.push(best.r);
    });

    return placedNames;
  }

  /* 좁은 무대에서는 말풍선을 한꺼번에 다 띄우지 않고 우선순위 3~4개만 보여 줍니다.
     (대표님 자리 > 새 보고 > 이동 중 > 그 외) — 겹침이 크게 줄고, 순서는 무드가 바뀔 때 돌아갑니다. */
  function bubbleBudget(sw) {
    if (!sw) return 0;
    if (sw < 640) return 3;   /* 폰(크롭 레이어 531px) — 3개만 */
    if (sw < 780) return 4;
    return 0;
  }


  function bubbleRank(w) {
    var s = 0;
    if (w.cfg && w.cfg.id === 'boss') s += 8;
    if (w.showLatest) s += 4;
    if (w.target) s += 2;
    return s;
  }

  function layoutBubbles() {
    if (!el.mapStage) return;
    var sw = WALK.w || (el.mapLayer || el.mapStage).clientWidth;
    var sh = WALK.h || el.mapStage.clientHeight;
    if (!sw || !sh) return;

    var placed = [];
    var blockers = [];
    var order = WALKERS.slice().sort(function (a, b) { return b.y - a.y; });

    var budget = bubbleBudget(sw);
    var allowed = null;
    if (budget && WALKERS.length > budget) {
      allowed = {};
      WALKERS.slice().sort(function (a, b) { return bubbleRank(b) - bubbleRank(a); })
        .slice(0, budget)
        .forEach(function (w) { allowed[w.id] = true; });
    }
    var stageRect = (el.mapLayer || el.mapStage).getBoundingClientRect();
    var nameRects = declutterNames(sw, sh, order, stageRect);

    /* 캐릭터 몸(이름표+전신)도 장애물로 넣어 말풍선이 얼굴을 가리지 않게 합니다.
       v50 — 발끝 기준으로 그려지므로 offsetWidth 로 가운데를 잡으면 어긋나서,
       실제 화면 사각형을 재어 씁니다. */
    order.forEach(function (w) {
      if (!w.el) return;
      var fr = w.el.getBoundingClientRect();
      var box = { x: fr.x - stageRect.x, y: fr.y - stageRect.y, w: fr.width, h: fr.height };
      w.figBox = box;
      blockers.push({ r: { x: box.x - 2, y: box.y - 2, w: box.w + 4, h: box.h + 4 }, w: 0.35 });
    });

    /* 이름표(직함 포함)는 글자가 읽혀야 하므로 더 강한 장애물로 둡니다 */
    nameRects.forEach(function (r) {
      blockers.push({ r: { x: r.x - 3, y: r.y - 3, w: r.w + 6, h: r.h + 6 }, w: 1.1 });
    });

    /* 방 이름표(존 태그)도 살짝 피해 갑니다 */
    [].forEach.call(el.mapStage.querySelectorAll('.zone-tag'), function (tag) {
      var tr = tag.getBoundingClientRect();
      blockers.push({ r: { x: tr.x - stageRect.x, y: tr.y - stageRect.y, w: tr.width, h: tr.height }, w: 0.6 });
    });

    /* v50 — 건물 바깥(왼쪽·오른쪽 도시), 옥상 간판, 맨 위 하늘에는 말풍선을 두지 않습니다. */
    blockers.push({ r: { x: 0, y: 0, w: sw * 0.186, h: sh }, w: 0.6 });
    blockers.push({ r: { x: sw * 0.815, y: 0, w: sw * 0.185, h: sh }, w: 0.6 });
    blockers.push({ r: { x: sw * 0.29, y: 0, w: sw * 0.42, h: sh * 0.215 }, w: 0.9 });
    blockers.push({ r: { x: 0, y: 0, w: sw, h: sh * 0.03 }, w: 0.4 });

    order.forEach(function (w) {
      var bub = w.bubble;
      if (!bub || !w.figBox) return;
      if (allowed && !allowed[w.id]) { bub.style.display = 'none'; return; }
      if (bub.style.display === 'none') bub.style.display = '';
      var bw = bub.offsetWidth;
      var bh = bub.offsetHeight;
      if (!bw || !bh) return;

      var box = w.figBox;
      var cx = box.x + box.w / 2;
      var cy = box.y + box.h / 2;

      var pref = w.cfg.bubble === 'right'
        ? ['right', 'up', 'up2', 'down', 'left', 'down2']
        : ['up', 'up2', 'down', 'right', 'down2', 'left'];
      var best = null;
      for (var i = 0; i < pref.length; i++) {
        var r = bubRect(pref[i], cx, cy, box.x, box.y, box.w, box.h, bw, bh);
        var score = bubScore(r, placed, blockers, sw, sh, { x: cx, y: cy }) + i * 40;
        if (!best || score < best.score) best = { pos: pref[i], r: r, score: score };
        if (score < 40) break;
      }

      /* 자리가 자주 바뀌면 깜빡이므로, 지금 자리가 조금 나빠도 유지합니다. */
      var cur = bub.dataset.pos;
      if (cur && cur !== best.pos) {
        var cr = bubRect(cur, cx, cy, box.x, box.y, box.w, box.h, bw, bh);
        var cs = bubScore(cr, placed, blockers, sw, sh, { x: cx, y: cy }) + Math.max(0, pref.indexOf(cur)) * 40;
        if (cs <= best.score + 200) best = { pos: cur, r: cr, score: cs };
      }

      if (bub.dataset.pos !== best.pos) bub.dataset.pos = best.pos;
      bub.classList.toggle('no-tail', best.pos === 'up2' || best.pos === 'down2');
      bub.style.left = best.r.x.toFixed(1) + 'px';
      bub.style.top = best.r.y.toFixed(1) + 'px';
      placed.push(best.r);
    });
  }

  /* ---------------- 프레임 루프 ---------------- */
  function walkFrame(ts) {
    if (!WALK.on) return;
    var now = ts || performance.now();
    var dt = WALK.last ? Math.min(0.1, (now - WALK.last) / 1000) : 0.016;
    WALK.last = now;

    if (!WALK.w || !WALK.h) {
      if (!measureStage()) { WALK.raf = requestAnimationFrame(walkFrame); return; }
      WALKERS.forEach(moveFig);
    }

    /* 창 폭·2단 전환으로 무대 폭이 바뀌면 0.5초마다 다시 재서 이름표 크기를 맞춥니다. */
    if (now - (WALK.measureAt || 0) > 500) {
      WALK.measureAt = now;
      /* v50 — 무대 폭뿐 아니라 '무대를 담은 카드 높이'가 바뀌었 때도 다시 맞춥니다.
         (PC 첫 렌더에서 카드 높이가 늦게 잡히면 무대가 작게 굳어 버리는 것을 막습니다.) */
      var cardH = el.mapStage && el.mapStage.parentElement ? el.mapStage.parentElement.clientHeight : 0;
      if (el.mapStage && el.mapStage.clientWidth &&
          (el.mapStage.clientWidth !== WALK.w || cardH !== WALK.cardH)) {
        measureStage();
        WALKERS.forEach(moveFig);
        WALKERS.forEach(paintBubble);
        layoutBubbles();
        updateMap(false);
      }
    }

    for (var i = 0; i < WALKERS.length; i++) stepWalker(WALKERS[i], dt, now);
    for (i = 0; i < WALKERS.length; i++) moveFig(WALKERS[i]);

    if (now - WALK.layoutAt > 300) { WALK.layoutAt = now; layoutBubbles(); }
    if (now - WALK.moodAt > 700) { WALK.moodAt = now; rollMoods(now); }

    WALK.raf = requestAnimationFrame(walkFrame);
  }

  var WALK_RETRY = 0;
  function startMapWalk() {
    if (WALK.on) return;
    if (state.view !== 'map' && !pcSplitOn()) return;
    if (document.visibilityState === 'hidden') return;
    if (!measureStage()) {
      /* 첫 프레임에 아직 맵 크기가 안 잡혔으면(2단으로 막 켠 순간) 한두 번만 다시 시도합니다. */
      if (WALK_RETRY < 2) {
        WALK_RETRY += 1;
        window.requestAnimationFrame(startMapWalk);
      }
      return;
    }
    WALK_RETRY = 0;
    WALK.on = true;
    WALK.last = 0;
    WALK.layoutAt = 0;
    WALKERS.forEach(moveFig);
    layoutBubbles();
    WALK.raf = requestAnimationFrame(walkFrame);
  }

  function stopMapWalk() {
    WALK.on = false;
    WALK_RETRY = 0;
    if (WALK.raf) cancelAnimationFrame(WALK.raf);
    WALK.raf = 0;
    WALK.last = 0;
  }

  /* ---------------- 그리기 ---------------- */
  function renderMapFigures() {
    var box = el.mapFigs;
    if (!box) return;
    box.innerHTML = '';
    var bubbleLayer = el.mapBubbles;
    if (bubbleLayer) bubbleLayer.innerHTML = '';
    WALKERS = [];

    MAP_CAST.forEach(function (c) {
      var p = PEOPLE[c.id];
      var st = MAP_NODES[c.station] || { x: 50, y: 50 };
      var isBoss = c.id === 'boss';
      var w = {
        id: c.id, cfg: c, node: c.station,
        x: st.x, y: st.y,
        path: [], target: null, trip: false, dir: 'r',
        idleUntil: 0, moodUntil: 0, mood: '', moveLabel: '', showLatest: false,
        landTimer: 0, el: null
      };

      var fig = document.createElement('button');
      fig.type = 'button';
      fig.className = 'map-fig fig-' + c.id;
      fig.dataset.person = c.id;
      fig.dataset.dir = 'r';
      fig.setAttribute('aria-label', pname(p) + (isBoss ? ' · 총괄 의사결정, 최상층 대표실 — 자세히 보기' : ' 최근 보고 보기'));

      var bub = document.createElement('span');
      bub.className = 'map-bubble';
      bub.dataset.pos = 'up';
      bub.style.left = '-9999px';   /* 첫 배치 전까지 화면 밖에 둡니다 */
      var bubTxt = document.createElement('span');
      bubTxt.className = 'bub-txt';
      bubTxt.textContent = c.duty;
      bub.appendChild(bubTxt);
      /* v59 — 말풍선을 누르면 그 보고에 바로 답글(시트의 답글 칸으로), 캐릭터를 누르면 상세.
         지금 말풍선에 떠 있는 글(최근 보고)일 때만 답글로 열고, 이동·잡답 말풍선이면 상세를 엽니다. */
      bub.addEventListener('click', function () {
        openSheet(c.id, (w.showLatest && latestBy(c.id)) ? 'reply' : '');
      });
      if (bubbleLayer) bubbleLayer.appendChild(bub);

      var body = document.createElement('span');
      body.className = 'map-fig-body is-idle';
      var av = document.createElement('span');
      av.className = 'map-avatar ' + p.cls;
      paintAvatar(av, c.id, true);
      if (isBoss) {
        /* 대표님 자리 — 금테 위에 왕관 배지를 얹습니다 */
        var crown = document.createElement('span');
        crown.className = 'boss-crown';
        crown.textContent = '👑';
        crown.setAttribute('aria-hidden', 'true');
        av.appendChild(crown);
      }
      var nm = document.createElement('span');
      nm.className = 'map-name';
      var nmName = document.createElement('b');
      nmName.textContent = p.name;
      nm.appendChild(nmName);
      var nmTitleText = isBoss ? '대표' : p.title;
      if (nmTitleText) {
        var nmTitle = document.createElement('i');
        nmTitle.textContent = nmTitleText;
        nm.appendChild(nmTitle);
      }
      /* v50 — 전신 캐릭터라 이름표는 머리 위에 두고, 발끝이 좌표에 닿게 아래에 그림을 붙입니다. */
      body.appendChild(nm);
      body.appendChild(av);

      fig.appendChild(body);
      fig.addEventListener('click', function () { openSheet(c.id); });

      w.el = fig;
      w.bubble = bub;
      w.idleUntil = performance.now() + WALKERS.length * 1100 + Math.random() * 900;
      WALKERS.push(w);
      box.appendChild(fig);
      moveFig(w);
    });

    updateMap(true);
    startMapWalk();
  }

  var mapSig = '';
  var mapCards = [];

  /* 층별 근무 인원 — 지금 각 층에 캐릭터가 몇 명 있는지 (층 핫스팟 오른쪽 위 표시) */
  function floorCounts() {
    var counts = {};
    WALKERS.forEach(function (w) {
      var room = (MAP_NODES[w.node] || {}).room;
      if (room) counts[room] = (counts[room] || 0) + 1;
    });
    return counts;
  }

  function updateFloorLive(counts) {
    var list = document.querySelectorAll('[data-floor-live]');
    var sw = WALK.w || (el.mapStage ? el.mapStage.clientWidth : 0);
    var tight = !!(sw && sw < 540);
    [].forEach.call(list, function (tag) {
      var room = tag.getAttribute('data-floor-live');
      var n = counts[room] || 0;
      var txt;
      if (room === 'boss') txt = tight ? '대표님' : '대표님 근무';
      else txt = n ? n + (tight ? '명' : '명 근무') : '비어 있음';
      if (tag.textContent !== txt) tag.textContent = txt;
      tag.classList.toggle('on', n > 0);
    });
  }

  function apvWaitCount() {
    try { return apvPendingList().length; } catch (e) { return 0; }
  }

  function updateMap(force) {
    if (!el.mapFigs) return;
    var connected = !!SB.connected;

    if (el.mapSyncChip) {
      el.mapSyncChip.textContent = connected ? '실시간 연결' : '로컬 모드';
      el.mapSyncChip.classList.toggle('chip-ok', connected);
      el.mapSyncChip.classList.toggle('chip-soft', !connected);
    }
    if (el.mapLiveDot) el.mapLiveDot.classList.toggle('off', !connected);

    var counts = floorCounts();
    updateFloorLive(counts);

    var apvN = apvWaitCount();

    /* v50 — 하단은 얇은 '현재 위치 스트립'입니다. 층 코드(PH/4F/3F/2F/1F)와 방 이름만
       한 줄로 보여 주고, 자세한 내용은 칩을 눌러 여는 기존 시트가 맡습니다. */
    function floorShort(roomKey, fallback) {
      var f = FLOOR_OF[roomKey];
      if (f) return f.no + ' ' + f.name;
      return String(fallback || '').replace(/^[^\s]+\s/, '');
    }

    var rows = MAP_CAST.map(function (c) {
      var last = latestBy(c.id);
      var w = walkerOf(c.id);
      var roomKey = (w && MAP_NODES[w.node]) ? MAP_NODES[w.node].room
        : (last && ROOM_LABEL[last.room] ? last.room : '');
      var here = roomKey ? ROOM_LABEL[roomKey] : '';
      var place = here || (last && ROOM_LABEL[last.room] ? ROOM_LABEL[last.room] : c.place);

      if (w && last && (!w.lastSeen || w.lastSeen.id !== last.id)) {
        w.lastSeen = last;
        w.showLatest = true;
        w.moodUntil = performance.now() + 6000;
        paintBubble(w);
      }

      if (c.id === 'boss') {
        /* 대표님 카드는 '최근 보고' 대신 역할과 결재 대기 건수를 늘 보여 줍니다. */
        return {
          c: c, p: PEOPLE[c.id], last: last,
          place: place || '👑 대표실',
          short: floorShort('boss', 'PH 대표실'),
          status: apvN ? '결재 ' + apvN + '건 대기' : '결재 대기 없음'
        };
      }

      return {
        c: c,
        p: PEOPLE[c.id],
        last: last,
        place: place,
        short: floorShort(roomKey, c.place),
        status: last ? clipText(msgText(last) || '📷 사진', 22) : c.duty
      };
    });

    if (!el.mapStatus) return;

    var sig = (connected ? '1' : '0') + '|' + apvN + '|' + rows.map(function (r) {
      return r.c.id + '·' + r.short + '·' + r.status;
    }).join('|');
    if (!force && sig === mapSig) return;
    mapSig = sig;

    /* 카드는 한 번만 만들고 글자만 바꿉니다 — 폴링 중에 누르던 탭이 끊기지 않게. */
    if (mapCards.length !== rows.length) {
      el.mapStatus.innerHTML = '';
      mapCards = rows.map(function (row) {
        var isBoss = row.c.id === 'boss';
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'map-stat' + (isBoss ? ' is-boss' : '');
        card.setAttribute('aria-label', pname(row.p) + (isBoss ? ' · 대표실 상세 보기' : ' 빠른 시트 열기'));
        card.addEventListener('click', function () { openSheet(row.c.id); });

        var av = document.createElement('span');
        av.className = 'map-avatar sm ' + row.p.cls;
        paintAvatar(av, row.c.id, true);

        var txt = document.createElement('span');
        txt.className = 'map-stat-txt';

        var top = document.createElement('span');
        top.className = 'map-stat-top';
        var nm = document.createElement('b');
        nm.textContent = isBoss ? '쭈대표' : row.p.name;
        /* 좁은 칩에서 층 이름이 잘리지 않게 배지는 두지 않습니다(금색 칩이 이미 구분). */
        var pl = document.createElement('i');
        pl.className = 'map-stat-place';
        top.appendChild(nm);
        top.appendChild(pl);

        var st = document.createElement('span');
        st.className = 'map-stat-status';

        txt.appendChild(top);
        txt.appendChild(st);
        card.appendChild(av);
        card.appendChild(txt);
        el.mapStatus.appendChild(card);
        return { card: card, place: pl, status: st };
      });
    }

    rows.forEach(function (row, i) {
      var refs = mapCards[i];
      if (!refs) return;
      if (refs.place.textContent !== row.short) refs.place.textContent = row.short;
      if (refs.status.textContent !== row.status) refs.status.textContent = row.status;
    });
  }

  /* 오피스 맵 시트에서 바로 답장하는 대상 — v59 */
  var SHEET = { id: '', last: null };

  function openSheet(id, mode) {
    var c = MAP_CAST.filter(function (x) { return x.id === id; })[0];
    if (!c || !el.mapSheet) return;
    var p = PEOPLE[id];
    var last = latestBy(id);
    var w = walkerOf(id);
    var here = w && MAP_NODES[w.node] ? ROOM_LABEL[MAP_NODES[w.node].room] : '';
    var isBoss = id === 'boss';

    el.sheetAvatar.className = 'map-avatar sheet-avatar ' + p.cls;
    paintAvatar(el.sheetAvatar, id, true);
    el.sheetName.textContent = pname(p);

    if (isBoss) {
      /* 대표님 — 역할과 상태(결재 대기)를 맨 위에 또렷하게 */
      var apvN = apvWaitCount();
      el.sheetMeta.textContent = '최상층 대표실 · 총괄 의사결정';
      el.sheetRole.hidden = false;
      el.sheetRole.textContent = '👑 대표' + (apvN ? ' · 결재 ' + apvN + '건 대기' : ' · 결재 대기 없음');
      el.sheetBody.textContent = last
        ? clipText(msgText(last) || '📷 사진', 220)
        : '최상층 대표실에서 전사 의사결정을 총괄합니다. 결재함에서 [승인]·[보류]·[반려] 한 번이면 지시가 담당 비서에게 내려갑니다.';
    } else {
      el.sheetMeta.textContent = p.device + ' · ' + (here || (last && ROOM_LABEL[last.room] ? ROOM_LABEL[last.room] : c.place));
      el.sheetRole.hidden = true;
      el.sheetBody.textContent = last
        ? clipText(msgText(last) || '📷 사진', 220)
        : '아직 올린 보고가 없습니다. 회의실에서 ' + pname(p) + '에게 지시하면 최근 보고가 여기에 뜹니다.';
    }

    el.sheetTime.textContent = last ? timeLabel(last.created_at) + ' · ' + (ROOM_LABEL[last.room] || '') : '';

    el.sheetRooms.querySelectorAll('[data-map-room]').forEach(function (b) {
      var hereRoom = !!(last && last.room === b.dataset.mapRoom);
      b.classList.toggle('here', hereRoom);
      b.setAttribute('aria-current', hereRoom ? 'true' : 'false');
    });

    /* v59 — 최근 보고가 있으면 그 자리에서 바로 답글을 쓰는 칸을 내려 줍니다. */
    SHEET.id = id;
    SHEET.last = last || null;
    if (el.sheetReply) {
      el.sheetReply.hidden = !last;
      el.sheetReply.classList.remove('is-done');
      if (el.sheetReplyHint) {
        el.sheetReplyHint.textContent = last
          ? (ROOM_LABEL[last.room] || '회의실') + '에 인용 답글로 올라갑니다'
          : '';
      }
    }
    if (el.sheetReplyInput) {
      el.sheetReplyInput.value = '';
      el.sheetReplyInput.placeholder = last
        ? authorLabel(last) + ' 보고에 한 줄 답글'
        : '최근 보고가 없어 답글을 달 수 없어요';
    }

    el.mapSheet.hidden = false;
    el.mapSheet.classList.toggle('sheet-reply-focus', mode === 'reply' && !!last);

    /* 말풍선을 눌러 연 경우(답글 모드)에는 답글 칸에 바로 커서를 둡니다. */
    if (mode === 'reply' && last && el.sheetReplyInput) {
      setTimeout(function () {
        try { el.sheetReplyInput.focus({ preventScroll: true }); } catch (e) { el.sheetReplyInput.focus(); }
        try { el.sheetReplyInput.scrollIntoView({ block: 'nearest' }); } catch (e2) { /* scrollIntoView 없는 브라우저는 그냥 둡니다 */ }
      }, 140);
    }
  }

  function closeSheet() {
    if (el.mapSheet) {
      el.mapSheet.hidden = true;
      el.mapSheet.classList.remove('sheet-reply-focus');
    }
    SHEET.id = '';
    SHEET.last = null;
    if (el.sheetReplyInput) el.sheetReplyInput.blur();
  }

  /* 오피스 맵 시트의 답글 보내기 (v59) — 대회의실·라운지 등 원문이 있던 방으로 인용 답글을 올립니다. */
  function sendSheetReply() {
    var last = SHEET.last;
    if (!last) { toast('최근 보고가 없어 답글을 달 수 없어요'); return; }
    var box = el.sheetReplyInput;
    var text = box ? String(box.value || '').trim() : '';
    if (!text) { toast('답글 내용을 한 줄 적어 주세요'); if (box) box.focus(); return; }

    var room = ROOMS[last.room] ? last.room : state.room;
    var msg = {
      id: uid(),
      room: room,
      author: 'boss',
      author_name: '쭈대표',
      body: replyHeader(last) + text,
      created_at: new Date().toISOString(),
      reply_to: { id: last.id, who: authorLabel(last), at: timeLabel(last.created_at), snip: replySnippet(last.body) }
    };
    var who = authorLabel(last);
    if (box) box.value = '';
    addMessage(msg);
    goRoom(room);
    deliverText(msg, who + ' 보고에 답글을 남겼어요');
  }

  /* 글 하나를 서버로 보내고 읽음을 남깁니다(글 전용 — 오피스 맵 답글이 씁니다). */
  function deliverText(msg, okText) {
    var ok = okText || '보냈어요';
    markRead(msg.room, true);
    pullReads(msg.room, true).catch(function () {});
    if (!SB.connected || !state.supabase.url || !state.supabase.key) {
      toast(ok + ' · 기기에 저장했어요(AI 서버 연결 전)', 3200);
      return;
    }
    insertMessage(msg, false).then(function (res) {
      markAuthorRead(msg.room, msg.author, serverStamp(res, msg));
      flashServer('ok');
      toast(ok);
    }).catch(function () {
      toast('서버 전송 실패 · 기기에는 저장했어요');
    });
  }


  function selectRoom(room) {
    if (!ROOMS[room]) return;
    state.room = room;
    document.querySelectorAll('.room-tab').forEach(function (b) {
      var on = b.dataset.room === room;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    el.roomMeta.textContent = ROOMS[room].meta;
    el.chatInput.placeholder = ROOMS[room].placeholder;
    el.chatInput.blur();
    /* 방에 들어왔으니 이 방을 읽음으로 남기고, 다른 사람의 읽음 현황을 바로 받아 옵니다. */
    markRead(room, true);
    pullReads(room, true).catch(function () {});
    renderChat();
    save();
  }

  function goRoom(room) {
    if (!ROOMS[room]) return;
    selectRoom(room);
    closeSheet();
    setView('office');
    pulseCol('office');
  }

  /* ---------------- ✍️ 블로그 ---------------- */
  /* 원고·키워드·디렉토리는 2026-11-25 정리본 기준입니다.
     발행 상태와 디렉토리 진행은 이 브라우저(localStorage)에만 저장됩니다. */
  var BLOG_KEY = 'jju-office-blog-v1';

  var BLOG_KEYWORDS = [
    { kw: '생활용품 도매 사이트', kind: '핵심' },
    { kw: '소량 사입 도매몰', kind: '핵심' },
    { kw: '문구 위탁판매 도매처', kind: '핵심' },
    { kw: '여행용품 B2B 도매', kind: '핵심' },
    { kw: '생활잡화 도매', kind: '확장' },
    { kw: '스마트스토어 소싱처', kind: '확장' },
    { kw: '쿠팡 위탁 도매', kind: '확장' },
    { kw: '사업자 전용 도매몰', kind: '확장' }
  ];

  var BLOG_DIRS = [
    {
      id: 'naseller', name: '나셀러',
      note: '무료 · 고객센터 운영자 문의 게시판에 사이트 정보를 적어 신청',
      url: 'https://naseller.com/mall_list/1436', linkText: '나셀러'
    },
    {
      id: 'sellerwiki', name: '셀러위키',
      note: 'B2B 도매리스트 300곳 · 입점 페이지 톡상담 또는 메일 seller-wiki@daum.net',
      url: 'https://sellerwiki.co.kr/appy-to-sell', linkText: '입점 안내'
    },
    {
      id: 'domaelist', name: '도매리스트닷컴',
      note: '랭킹·신상품 노출 · 제휴 메일 mousy008@cscommerce.co.kr 로 연동 문의',
      url: 'https://domaelist.com/', linkText: '도매리스트'
    }
  ];

  var BLOG_POST = {
    title: '생활잡화·문구 소량 사입 도매사이트 | 도매에빠지다(제이엔티인터내셔날) 이용 안내',
    hashtags: '#도매사이트 #도매몰 #소량사입 #생활용품도매 #문구도매 #여행용품도매 #위탁판매 #스마트스토어소싱 #쿠팡소싱 #도매에빠지다 #제이엔티인터내셔날',
    body: [
      "스마트스토어나 쿠팡, 오픈마켓을 운영하다 보면 결국 가장 고민되는 부분이 '실제로 회전되는 상품'과 '안정적인 출고'입니다.",
      '',
      '대형 도매 플랫폼에서 흔한 상품을 똑같이 소싱하면 가격 경쟁에 치이기 쉽고, 그렇다고 처음부터 해외 직수입으로 대량 사입을 하기엔 재고 부담이 큽니다. 오늘은 생활잡화부터 문구, 여행, 디지털 소품까지 실전 셀러 관점에서 선별한 상품을 공급하는 B2B 사업자 전용 도매몰, 도매에빠지다(fallindomae.co.kr)를 소개합니다.',
      '',
      '1. 도매에빠지다는 어떤 곳인가요?',
      '',
      '도매에빠지다는 인천 남동구에 물류 거점을 둔 제이엔티인터내셔날이 운영하는 B2B 도매 쇼핑몰입니다. 오랜 기간 도매꾹·도매매 공급사로 활동하며 쌓아온 소싱 데이터와 실판매 경험을 바탕으로, 시장에서 실제 수요가 검증된 생활 밀착형 상품을 중심으로 공급하고 있습니다.',
      '',
      '· 운영사: 제이엔티인터내셔날',
      '· 공식 도매몰: https://fallindomae.co.kr',
      '· 출고 및 택배: 인천 남동구 출고 / 한진택배',
      '· 고객센터: 1566-0902 (평일 10:00~16:00, 주말·공휴일 제외)',
      '',
      '2. 주요 취급 카테고리 및 인기 상품',
      '',
      '특정 계절에만 반짝하는 상품보다 사계절 꾸준히 수요가 있는 실용 잡화와 틈새 아이디어 소품 비중이 높습니다.',
      '',
      '· 생활·주방·청소: 층간소음 방지 퍼즐 매트, 극세사 청소 덧신(신발커버), 일본 휴대용 미니드라이버 세트',
      '· 여행·야외·스포츠: RFID 차단 여권가방, 캐리어 바퀴 보호커버(8개입), 냉감 스포츠타월',
      '· 디지털·문구·오피스: 다용도 매직 보자기(테크랩), 탁상용 각도조절 스마트폰 거치대, A4 5칸 아코디언 파일 폴더, 스탠드형 클립보드, 마그네틱 북마크',
      '· 아웃도어·수납: 밀리터리 전술 스마트폰 벨트 파우치, 감성 파스텔 2단 필통 파우치',
      '',
      '이 외에도 매주 신상품이 꾸준히 입고되고 있어 스토어 구색을 넓히거나 테스트 사입 품목을 찾기에 좋습니다.',
      '',
      '3. 이런 셀러분들께 추천합니다',
      '',
      '· 생활잡화·문구·여행용품 카테고리로 신규 소싱처를 찾고 계신 분',
      '· 대형 플랫폼 외에 직거래 기반의 안정적인 공급처를 확보하고 싶은 분',
      '· 실사용 수요가 확인된 가성비 위주의 틈새 소품을 테스트해 보고 싶은 분',
      '',
      '4. 회원가입 및 이용 방법',
      '',
      '도매에빠지다는 사업자 회원 전용 폐쇄몰로 운영되며, 모든 상품의 공급 단가는 회원가입 및 승인 후 확인하실 수 있습니다.',
      '',
      '1) 공식 사이트(https://fallindomae.co.kr) 접속 후 회원가입',
      '2) 사업자 회원 인증 완료',
      '3) 로그인 후 품목별 공급 단가 및 주문 조건 확인',
      '',
      '(※ 최소 주문 수량, 합배송, 당일 출고 마감 시간 등 세부 거래 조건은 사이트 내 공지사항 또는 고객센터 1566-0902를 통해 확인하실 수 있습니다.)',
      '',
      '안정적인 공급처 한 곳을 확보해 두면 상품 소싱에 드는 시간과 시행착오를 크게 줄일 수 있습니다. 생활·문구·잡화류 사입처를 찾고 계셨다면 도매에빠지다에서 신상품과 인기 품목을 먼저 살펴보시기 바랍니다.'
    ].join('\n')
  };

  var BLOG_DIR_STATES = [
    { id: 'idle', label: '미신청' },
    { id: 'applied', label: '신청함' },
    { id: 'done', label: '등록됨' }
  ];

  var blogState = { dirs: {}, status: 'draft' };

  function loadBlog() {
    blogState = { dirs: {}, status: 'draft' };
    var raw = null;
    try { raw = localStorage.getItem(BLOG_KEY); } catch (e) { raw = null; }
    if (!raw) return;
    try {
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return;
      if (s.status === 'published') blogState.status = 'published';
      if (s.dirs && typeof s.dirs === 'object') {
        BLOG_DIRS.forEach(function (d) {
          var v = s.dirs[d.id];
          if (v === 'applied' || v === 'done') blogState.dirs[d.id] = v;
        });
      }
    } catch (e) { /* ignore */ }
  }

  function saveBlog() {
    try { localStorage.setItem(BLOG_KEY, JSON.stringify(blogState)); } catch (e) { /* ignore */ }
  }

  function postMetaText() {
    var tags = BLOG_POST.hashtags.split(' ').filter(Boolean);
    return '제목 ' + BLOG_POST.title.length + '자 · 본문 ' + BLOG_POST.body.length.toLocaleString('ko-KR') +
      '자 · 해시태그 ' + tags.length + '개';
  }

  function renderBlogKeywords() {
    var list = el.kwList;
    if (!list) return;
    list.innerHTML = '';
    BLOG_KEYWORDS.forEach(function (k) {
      var li = document.createElement('li');
      li.className = 'kw-item';

      var name = document.createElement('b');
      name.textContent = k.kw;

      var kind = document.createElement('span');
      kind.className = 'kw-kind ' + (k.kind === '핵심' ? 'kw-core' : 'kw-sub');
      kind.textContent = k.kind;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kw-copy';
      btn.setAttribute('aria-label', k.kw + ' 복사');
      btn.textContent = '복사';
      btn.addEventListener('click', function () {
        writeClipboard(k.kw).then(function (ok) {
          toast(ok ? '키워드를 복사했어요 — ' + k.kw : '복사가 안 됐어요 · 길게 눌러 선택해 주세요');
        });
      });

      li.appendChild(name);
      li.appendChild(kind);
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function renderBlogDirs() {
    var box = el.dirRows;
    if (!box) return;
    box.innerHTML = '';

    var done = 0;

    BLOG_DIRS.forEach(function (d) {
      var cur = blogState.dirs[d.id] || 'idle';
      if (cur === 'done') done += 1;

      var row = document.createElement('div');
      row.className = 'dir-row';

      var top = document.createElement('div');
      top.className = 'dir-top';
      var nm = document.createElement('b');
      nm.textContent = d.name;
      var link = document.createElement('a');
      link.className = 'dir-link';
      link.href = d.url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = d.linkText;
      top.appendChild(nm);
      top.appendChild(link);

      var note = document.createElement('p');
      note.className = 'dir-note';
      note.textContent = d.note;

      var seg = document.createElement('div');
      seg.className = 'seg dir-seg';
      seg.setAttribute('role', 'group');
      seg.setAttribute('aria-label', d.name + ' 진행 상태');

      BLOG_DIR_STATES.forEach(function (s) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'ds-' + s.id;
        b.textContent = s.label;
        var on = cur === s.id;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.setAttribute('aria-label', d.name + ' ' + s.label + (on ? ' · 누르면 미신청으로' : ''));
        b.addEventListener('click', function () { setBlogDir(d.id, s.id); });
        seg.appendChild(b);
      });

      row.appendChild(top);
      row.appendChild(note);
      row.appendChild(seg);
      box.appendChild(row);
    });

    if (el.dirProgress) el.dirProgress.textContent = '등록 ' + done + '/' + BLOG_DIRS.length;
    if (el.dirStat) el.dirStat.textContent = done + '/' + BLOG_DIRS.length;
  }

  function setBlogDir(id, status) {
    var cur = blogState.dirs[id] || 'idle';
    if (cur === status || status === 'idle') delete blogState.dirs[id];
    else blogState.dirs[id] = status;
    saveBlog();
    renderBlogDirs();
  }

  function renderBlogPost() {
    if (!el.postTitle) return;
    el.postTitle.textContent = BLOG_POST.title;
    el.postMeta.textContent = postMetaText();

    el.postTags.innerHTML = '';
    BLOG_POST.hashtags.split(' ').filter(Boolean).forEach(function (t) {
      var sp = document.createElement('span');
      sp.textContent = t;
      el.postTags.appendChild(sp);
    });

    el.postBody.textContent = BLOG_POST.body;
    if (el.postSummary) el.postSummary.textContent = '본문 전체 보기 · ' + BLOG_POST.body.length.toLocaleString('ko-KR') + '자';

    var published = blogState.status === 'published';
    el.postChip.textContent = published ? '발행완료' : '초안';
    el.postChip.classList.toggle('chip-ok', published);
    el.postChip.classList.toggle('chip-warn', !published);

    if (el.postSeg) {
      el.postSeg.querySelectorAll('button[data-status]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.status === blogState.status ? 'true' : 'false');
      });
    }
  }

  function setBlogStatus(status) {
    blogState.status = status === 'published' ? 'published' : 'draft';
    saveBlog();
    renderBlogPost();
    toast(blogState.status === 'published' ? '발행완료로 기록했어요' : '초안으로 되돌렸어요');
  }

  function blogCopyText(kind) {
    if (kind === 'title') return BLOG_POST.title;
    if (kind === 'body') return BLOG_POST.body;
    if (kind === 'tags') return BLOG_POST.hashtags;
    return BLOG_POST.title + '\n\n' + BLOG_POST.body + '\n\n' + BLOG_POST.hashtags;
  }

  var COPY_LABEL = { all: '원고 전체를', title: '제목을', body: '본문을', tags: '해시태그를' };

  function copyBlog(kind) {
    var text = blogCopyText(kind);
    writeClipboard(text).then(function (ok) {
      if (ok) {
        toast(COPY_LABEL[kind] + ' 복사했어요 · ' + text.length.toLocaleString('ko-KR') + '자');
      } else {
        toast('복사가 안 됐어요 · 본문을 길게 눌러 선택해 주세요');
      }
    });
  }

  function writeClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    var ok = false;
    try {
      ta.select();
      ok = document.execCommand('copy');
    } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function renderBlog() {
    renderBlogKeywords();
    renderBlogDirs();
    renderBlogPost();
    renderBlogSnap();
  }

  /* ============================================================
     v58 — 🛒 소싱 체크 · 🧮 1688 마진 계산기
     v60 — 소싱 목록을 마스터 시트 스냅샷에서 받아 그립니다
     ------------------------------------------------------------
     · 목록(품목·단가·판매가·마진·체크포인트·사진)은 office_tasks 의 시스템 행
       하나를 읽어 그립니다.
         title = '__SOURCING_SNAPSHOT__:' + JSON.stringify({ v, at, source, items:[…] })
       — 마스터 시트(`1-LRGzoWqtzTeOxkBg0l5F4CoRGdBN_eiECJ73a5_Tuk` / `시트1`)가 바뀌면
         이 행만 갱신하면 됩니다. 앱을 다시 배포하지 않아도 소싱탭이 최신으로 바뀝니다.
         (갱신 스크립트: tools/sync_office_sourcing.py)
       — 스냅샷 행이 없거나 비었을 때만 아래 기본 목록(SRC_FALLBACK_ITEMS)을 씁니다.
     · 카드의 ✅ 승인 / ⏸️ 보류 / ❌ 패스, 한 줄 메모, 📷 내 사진은 이 기기(localStorage)에
       먼저 저장하고, AI 서버가 연결되어 있으면 office_tasks 의 __SOURCING_STATE__ 행에 모아
       4기기(본폰·PC·서브폰)와 맞춥니다. 결정은 1688 오퍼 ID 로 남깁니다
       — 시트 행 번호는 매일 밀리지만 오퍼 ID 는 그대로라, 새 라운드에도 결정이 따라갑니다.
     · 항목마다 at(마지막으로 손댄 시각)이 더 새로운 쪽을 씁니다.
     · 내 사진은 office-attachments 버킷에 올리고 주소만 싣습니다(올리지 못하면 이 기기에만).
     · 마진 계산기는 1688 단가·환율·판매가·로켓그로스 규격·배대지·수수료·기타비용을 받아
       도착원가 / 판매가 포함 부가세 / 쿠팡 수수료 / 보수 순이익·순마진율 / 손익분기 판매가를
       실시간으로 계산합니다.
  ============================================================ */
  var SRC_MARK = '__SOURCING_STATE__';
  /* 상태 행 id — 모든 기기가 같은 값을 써서 행이 두 개 생기지 않게 합니다. */
  var SRC_ROW_ID = '5a0c1e58-0000-4000-8000-000000000058';
  /* v60 — 마스터 시트를 옮겨 담는 스냅샷 행(같은 office_tasks). 본부·서브에이전트가 갱신합니다. */
  var SRC_SNAP_MARK = '__SOURCING_SNAPSHOT__';
  var SRC_SNAP_ROW_ID = '5a0c1e58-0000-4000-8000-000000000060';
  /* v61 — 승인 상품만 모으는 구글 시트(본부가 tools/sync_office_sourcing.py 로 채웁니다). */
  var SRC_APPROVE_SHEET_ID = '1YGvt6-55tSSPYZSh0bn87t7FGs05XUnl6UpXCimeP-M';
  var SRC_APPROVE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/' + SRC_APPROVE_SHEET_ID + '/edit';
  var SRC_LS = 'jju-office-sourcing-v1';
  var SRC_ROW_LS = 'jju-office-sourcing-row-v1';
  var SRC_CALC_LS = 'jju-office-sourcing-calc-v1';
  var SRC_SNAP_LS = 'jju-office-sourcing-snapshot-v1';

  /* 스냅샷을 못 받았을 때만 쓰는 기본 목록 — 2026-12-10 기준 마스터 시트 2~17행 16종.
     서버 스냅샷이 오면 언제나 그쪽이 이깁니다. */
  var SRC_FALLBACK_ITEMS = [
    {"id": "980999548481", "row": 2, "date": "2026-12-07", "owner": "director", "who": "주드 총괄이사", "cat": "홈인테리어·데스크소품", "title": "항공 알루미늄 접이식 높이조절 독서대 (3색)", "cny": "¥21.90 起", "cost": "6,570원 (배대지 포함 9,070원)", "price": "23,900원 (권장 진입)", "margin": "36.7% · 광고 5% 반영 31.7%", "check": "전체 금속 730g·3색·무설치 / 1위 코믈리 24,750원(리뷰 7,920)보다 3% 낮게 진입 · ⚠'어린이·학생용' 표기 금지 · 名卓 무라벨 출고 서면 · 포장 3변 샘플 실측", "url": "https://detail.1688.com/offer/980999548481.html", "img": "img/sourcing/980999548481.jpg"},
    {"id": "581746299846", "row": 3, "date": "2026-12-07", "owner": "jju1", "who": "하루 팀장", "cat": "생활·원예·베란다", "title": "철제 베란다 난간 걸이형 화분대 60×20×12cm 1단", "cny": "¥27.13 (60×20 실단가)", "cost": "8,139원 (배대지 포함 10,639원)", "price": "22,900원 (권장 진입)", "margin": "43.0% · 보수 32.1%", "check": "노출가 ¥15.92는 30×20 기준 — 60×20 실단가 ¥27.13 · 고리 내경 실측 후 '난간 두께 ○cm 이하' 표기 · 悠花 무라벨 출고 서면 · 1~10개 소량 사입 시 운임 4,200원", "url": "https://detail.1688.com/offer/581746299846.html", "img": "img/sourcing/581746299846.jpg"},
    {"id": "739464663500", "row": 4, "date": "2026-12-07", "owner": "jju2", "who": "다온 과장", "cat": "패션잡화·모자", "title": "무지 5패널 하드 볼캡 21색 (아크릴 100%)", "cny": "¥4.80 (30件混批)", "cost": "1,440원 (배대지 포함 3,940원)", "price": "11,900원 (한정 진입) → 12,900원 (주력)", "margin": "33.2% · 보수 31.6% (12,900원 37.4%)", "check": "오퍼 제목이 '定制logo' — 무인쇄·우븐택 미부착 서면 확정 · 아크릴 100%(순면·UV차단 표기 금지) · 5,000원 미만 라인과 정면 가격 경쟁 회피", "url": "https://detail.1688.com/offer/739464663500.html", "img": "img/sourcing/739464663500.jpg"},
    {"id": "726087830942", "row": 5, "date": "2026-12-07", "owner": "jju3", "who": "로이 대리", "cat": "생활·세탁·건조(벽부착)", "title": "달리바 무타공 접이식 벽걸이 건조대 80cm×5단 + 후크 5개", "cny": "¥42 起 (80cm 5단 ¥46 추정)", "cost": "13,800원 (¥46 추정)", "price": "33,900원 (권장)", "margin": "34.1% · 보수 31.2%", "check": "80·100cm 실단가 미확정 — ¥46·¥52는 추정, 旺旺 확인 필수 · 포장 3변·후크 5개 동봉·하중 확인 · 흡착 실패 반품 대비 벽 재질별 설치 안내", "url": "https://detail.1688.com/offer/726087830942.html", "img": "img/sourcing/726087830942.jpg"},
    {"id": "824552831693", "row": 6, "date": "2026-12-08", "owner": "director", "who": "주드 총괄이사", "cat": "홈인테리어·욕실수납", "title": "무타공 기둥식 욕실 코너 수납선반 4단 (120~260cm)", "cny": "¥18.50 起", "cost": "5,550원 (로켓·배대지 포함 12,350원)", "price": "27,900원 (권장 진입) → 29,900원 (안착)", "margin": "35.9% · 안착 38.8%", "check": "스테인리스 304 표기 없음 → '304' 금지 · 백색 1색 · 무라벨 출고 서면 · 봉 결합·천장 지지 샘플 2세트 조립 테스트", "url": "https://detail.1688.com/offer/824552831693.html", "img": "img/sourcing/824552831693.jpg"},
    {"id": "850933990207", "row": 7, "date": "2026-12-08", "owner": "jju1", "who": "하루 팀장", "cat": "스포츠·자전거 보관", "title": "철제 3in1 실내 자전거 거치대 (보관·주차·정비)", "cny": "¥32.80 (三合一+스펀지)", "cost": "9,840원", "price": "26,900~27,900원 (권장 진입)", "margin": "45.0% · 보수 36.0%", "check": "노출 ¥19.80은 普通款 — 판매 SKU는 ¥32.80 · L형 입식(¥48) 제외 · '20~29인치 호환' 표기는 샘플 실측 후", "url": "https://detail.1688.com/offer/850933990207.html", "img": "img/sourcing/850933990207.jpg"},
    {"id": "978624755041", "row": 8, "date": "2026-12-08", "owner": "jju2", "who": "다온 과장", "cat": "아웃도어·등산잡화", "title": "무지(무라벨) 등산·작업용 롱 스패츠 47cm", "cny": "¥9.24", "cost": "2,772원 (배대지 포함 5,272원)", "price": "14,900원 (권장 진입)", "margin": "35.3% · 보수 32.8%", "check": "1켤레·4색 무지 · 代发 대안 ¥10.50 · 11,900원 이하 금지(부가세 반영 30% 미달) · 할인가 종료 시 단가 확인", "url": "https://detail.1688.com/offer/978624755041.html", "img": "img/sourcing/978624755041.jpg"},
    {"id": "1014319327618", "row": 9, "date": "2026-12-08", "owner": "jju3", "who": "로이 대리", "cat": "홈카페·주방수납", "title": "달리바 철제+원목 2단 풀아웃 캡슐 커피 스테이션", "cny": "¥38 (MOQ 2 · 배송 ¥9.5)", "cost": "11,400원", "price": "29,900원 (권장) · 진입 27,900원", "margin": "38.3% · 보수 34.9%", "check": "MOQ 2개·배송비 ¥9.5 별도 · 상세 구성·하중 로그인 벽 → 旺旺 확인 · 흑색 2층 단일 규격", "url": "https://detail.1688.com/offer/1014319327618.html", "img": "img/sourcing/1014319327618.jpg"},
    {"id": "656338528845", "row": 10, "date": "2026-12-09", "owner": "director", "who": "주드 총괄이사", "cat": "차량수납·정리", "title": "달리바 가죽 스티치 접이식 트렁크 정리함 (중 40cm)", "cny": "¥13 起 (중 40cm ¥16·특대 ¥18 보수 가정)", "cost": "중 40cm 7,200원 (보수 가정)", "price": "중 40cm 19,900원 · 특대 65cm 24,900원", "margin": "30.1% (표시가 기준 34.2%)", "check": "규격별 단가 로그인 벽 — ¥16·¥18은 보수 가정, 실단가 확인 필요 · 15,000원 이하 진입 금지(어반카 12,400) · 9색×4규격", "url": "https://detail.1688.com/offer/656338528845.html", "img": "img/sourcing/656338528845.jpg"},
    {"id": "808430565944", "row": 11, "date": "2026-12-09", "owner": "jju1", "who": "하루 팀장", "cat": "스포츠·골프 보관", "title": "원목 2단 골프채 진열 거치대", "cny": "¥45.00 (단일 SKU)", "cost": "13,500원 (+국내배송 2,400원/건)", "price": "34,900원 (권장)", "margin": "38.9~43.1% · 보수 31.7~36.0%", "check": "포장 3변·중량 미기재 — 로켓그로스 소형/중형 판정 후 진입가 확정(32,900원은 소형일 때만) · 25일 발송", "url": "https://detail.1688.com/offer/808430565944.html", "img": "img/sourcing/808430565944.jpg"},
    {"id": "735452774734", "row": 12, "date": "2026-12-09", "owner": "jju2", "who": "다온 과장", "cat": "아웃도어·우비", "title": "무지(단색) 3in1 멀티 판초우의 22색", "cny": "¥16.90 (≥2件)", "cost": "5,070원 (배대지 포함 7,570원)", "price": "19,900원 (권장 진입)", "margin": "37.0% · 보수 31.3%", "check": "1件 代发 ¥20.70 · 22색·270g(毛重 260g과 차이 → 실측) · 17,900원 미만은 30% 미달", "url": "https://detail.1688.com/offer/735452774734.html", "img": "img/sourcing/735452774734.jpg"},
    {"id": "616023592520", "row": 13, "date": "2026-12-09", "owner": "jju3", "who": "로이 대리", "cat": "레저·피크닉 잡화", "title": "달리바 3~4인용 대형 라탄 피크닉 바스켓 (대형 38cm)", "cny": "¥28 起 (대형 38cm ¥35~38 추정)", "cost": "8,400원 (대형 ¥35 추정 10,500원)", "price": "29,900원 (권장)", "margin": "38.0% (기본 48.3%)", "check": "대형 38cm 실단가 旺旺 확정 필수 · 박스 부피로 로켓그로스 중형(3,500~4,500원) · 16색", "url": "https://detail.1688.com/offer/616023592520.html", "img": "img/sourcing/616023592520.jpg"},
    {"id": "1013119795846", "row": 14, "date": "2026-12-10", "owner": "director", "who": "주드 총괄이사", "cat": "반려동물·펫스텝", "title": "무지 논슬립 펫스텝 4단 (높이 40cm·길이 72cm)", "cny": "¥9.90 起 (4阶 실단가 ¥9.90~21.90 가정)", "cost": "4阶 ¥9.90 가정 도착 11,970원", "price": "29,900원 (권장) → 27,900원 (진입)", "margin": "32.0~40.1% (4阶 실단가에 따라)", "check": "4阶 실단가 로그인 벽 — ¥9.90~21.90 가정 병기 · 폭·포장 3변 미표기 · 百品布棉 무라벨 출고 서면 · '아기·유아' 표기 금지", "url": "https://detail.1688.com/offer/1013119795846.html", "img": "img/sourcing/1013119795846.jpg"},
    {"id": "891493831402", "row": 15, "date": "2026-12-10", "owner": "jju1", "who": "하루 팀장", "cat": "음악·레코드 수납", "title": "철제+우드그레인 12인치 LP 레코드 수납 크레이트", "cny": "¥35.00 (2색 동일가)", "cost": "10,500원", "price": "29,900원 (권장)", "margin": "45.6% · 보수 37.3%", "check": "1~10개 소량 사입 시 운임 ¥8 건당 → 보수 29.3% · 30~50개 묶음 사입 전제 · 로켓그로스 소형 2,200원", "url": "https://detail.1688.com/offer/891493831402.html", "img": "img/sourcing/891493831402.jpg"},
    {"id": "633994053641", "row": 16, "date": "2026-12-10", "owner": "jju2", "who": "다온 과장", "cat": "문구·사무 수납", "title": "무지 철제 메쉬 4단 A4 서류함 (9204B·13색)", "cny": "¥16.90 (유색 +¥1)", "cost": "5,070원 (배대지 포함 7,570원)", "price": "21,900원 (권장 주력)", "margin": "38.5% (배송 3,300원) · 부가세 33.9%", "check": "19,900원 이하 진입 금지(부가세 30% 미달) · 13색(흑·은 동일가·유색 +¥1) · 평면 포장 1.9kg", "url": "https://detail.1688.com/offer/633994053641.html", "img": "img/sourcing/633994053641.jpg"},
    {"id": "1083970006422", "row": 17, "date": "2026-12-10", "owner": "jju3", "who": "로이 대리", "cat": "홈인테리어·현관 수납", "title": "달리바 상판 일체형 대나무 3단 신발 정리대 (폭 50~90cm)", "cny": "¥29.90 (MOQ 3)", "cost": "8,970원 (배대지·포장 포함)", "price": "25,900원 (진입) → 27,900원 (정상)", "margin": "38.0% → 41.6% · 보수 32.9%", "check": "MOQ 3개 · 폭 50~90cm 규격별 단가 旺旺 확정 · 30일 내 발송 · 상판 하중 실측", "url": "https://detail.1688.com/offer/1083970006422.html", "img": "img/sourcing/1083970006422.jpg"}
  ];

  var SRC_DEC_LABEL = { approved: '✅ 승인됨 · 시트 등록 대기', hold: '⏸️ 보류', pass: '❌ 패스' };
  var SRC_DEC_TOAST = {
    approved: '✅ 승인 기록 · 승인 시트 등록이 확인되면 목록에서 빠집니다',
    hold: '⏸️ 보류로 기록했어요',
    pass: '❌ 패스로 기록했어요'
  };
  var SRC_FILTERS = ['all', 'wait', 'approved', 'hold', 'pass'];

  var SRC = {
    items: {},        /* 오퍼 ID → { dec, memo, img, at } */
    list: [],         /* 화면에 그릴 목록(서버 스냅샷 → 기기 캐시 → 기본 목록) */
    filter: 'all',    /* all | wait | approved | hold | pass */
    view: 'check',    /* check | calc */
    rowId: '',        /* office_tasks 의 __SOURCING_STATE__ 행 id */
    snapAt: '',       /* 스냅샷 기준 시각 */
    snapSource: '',   /* 스냅샷 출처(시트 이름·행 범위) */
    snapEmpty: false, /* v66 — 마스터 시트가 비어 0종을 받았는지(이때는 기본 목록을 쓰지 않습니다) */
    snapFetchAt: 0,
    pulled: false,
    busy: false,
    pushing: false,
    lastChange: 0,
    timer: 0
  };

  var SRC_CALC_DEFAULT = { cny: '8.49', rate: '300', price: '13900', ship: '2500', forward: '2500', fee: '11.88', etc: '0' };

  function srcEsc(v) {
    return String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function srcById(id) { return document.getElementById(id); }

  /* 12/10 (목) 처럼 날짜를 짧게 */
  function srcDateLabel(d) {
    var s = String(d || '');
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return s;
    var wd = ['일', '월', '화', '수', '목', '금', '토'][new Date(s + 'T00:00:00').getDay()];
    return Number(m[2]) + '/' + Number(m[3]) + ' (' + wd + ')';
  }
  function srcWhen(iso) {
    var t = Date.parse(String(iso || ''));
    if (!isFinite(t)) return '';
    var d = new Date(t);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  /* 목록 정리 — 날짜 최신순, 같은 날은 행 번호순 */
  function srcNormItems(list) {
    var out = [];
    (Array.isArray(list) ? list : []).forEach(function (it) {
      if (!it) return;
      var id = String(it.id || '');
      if (!id) {
        var m = /\/offer\/(\d+)\.html/.exec(String(it.url || ''));
        id = m ? m[1] : '';
      }
      if (!id || !it.title) return;
      out.push({
        id: id,
        row: it.row === 0 ? 0 : (it.row || ''),
        date: String(it.date || '').slice(0, 10),
        owner: it.owner || 'director',
        who: it.who || '본부',
        cat: it.cat || '',
        title: String(it.title || ''),
        cny: it.cny || '-',
        cost: it.cost || '-',
        price: it.price || '검토 대기',
        margin: it.margin || '-',
        check: it.check || '',
        url: it.url || ('https://detail.1688.com/offer/' + id + '.html'),
        img: it.img || ''
      });
    });
    out.sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return (Number(a.row) || 0) - (Number(b.row) || 0);
    });
    return out;
  }

  function srcItems() { return (SRC.list.length || SRC.snapEmpty) ? SRC.list : SRC_FALLBACK_ITEMS; }

  function srcSt(id) {
    return SRC.items[String(id)] || {};
  }
  function srcWon(n) {
    var v = Math.round(Number(n) || 0);
    try { return v.toLocaleString('ko-KR') + '원'; } catch (e) { return String(v) + '원'; }
  }
  function srcPct(n) {
    var v = Number(n);
    if (!isFinite(v)) return '0.0%';
    return (v > 0 ? '+' : '') + v.toFixed(1) + '%';
  }

  /* ---------------- 저장 · 불러오기 (이 기기) ---------------- */
  function srcLoad() {
    var raw = null;
    try { raw = localStorage.getItem(SRC_LS); } catch (e) { raw = null; }
    if (raw) {
      try {
        var o = JSON.parse(raw);
        if (o && o.items && typeof o.items === 'object') SRC.items = o.items;
        if (o && (o.view === 'calc' || o.view === 'check')) SRC.view = o.view;
        if (o && SRC_FILTERS.indexOf(o.filter) >= 0) SRC.filter = o.filter;
      } catch (e) { /* 깨진 값은 무시하고 빈 상태로 시작합니다 */ }
    }
    try { SRC.rowId = localStorage.getItem(SRC_ROW_LS) || ''; } catch (e) { SRC.rowId = ''; }
  }

  function srcSave() {
    try {
      localStorage.setItem(SRC_LS, JSON.stringify({ v: 2, view: SRC.view, filter: SRC.filter, items: SRC.items }));
    } catch (e) { /* 저장 공간이 모자라면 조용히 넘어갑니다 */ }
    try {
      if (SRC.rowId) localStorage.setItem(SRC_ROW_LS, SRC.rowId);
      else localStorage.removeItem(SRC_ROW_LS);
    } catch (e) { /* ignore */ }
  }

  /* ---------------- 화면 ---------------- */
  function srcCounts() {
    var w = 0, ok = 0, hold = 0, pass = 0;
    srcItems().forEach(function (it) {
      var dec = srcSt(it.id).dec || '';
      if (dec === 'approved') ok += 1;
      else if (dec === 'hold') hold += 1;
      else if (dec === 'pass') pass += 1;
      else w += 1;
    });
    /* v61 — 패스한 품목은 목록에서 사라지므로 '전체'에도 세지 않습니다. */
    return { wait: w, ok: ok, hold: hold, pass: pass, total: w + ok + hold };
  }

  function srcCardHtml(it) {
    var st = srcSt(it.id);
    var dec = st.dec || '';
    var h = [];
    h.push('<article class="src-card' + (dec ? ' is-' + dec : '') + '" data-src-id="' + srcEsc(it.id) + '">');
    h.push('<div class="src-card-top">');
    h.push('<span class="owner owner-' + srcEsc(it.owner) + '">' + srcEsc(it.who) + '</span>');
    if (it.row) h.push('<span class="chip chip-soft">' + srcEsc(it.row) + '행</span>');
    if (it.date) h.push('<span class="chip chip-soft">' + srcEsc(srcDateLabel(it.date)) + '</span>');
    if (dec) {
      h.push('<span class="src-dec-group"><span class="src-dec-badge ' + dec + '">' + SRC_DEC_LABEL[dec] + '</span></span>');
    }
    h.push('</div>');
    if (it.cat) h.push('<p class="src-cat">' + srcEsc(it.cat) + '</p>');
    h.push('<h3 class="src-card-name">' + srcEsc(it.title) + '</h3>');

    if (it.img) {
      h.push('<button class="src-photo" type="button" data-zoom="' + srcEsc(it.img) + '"' +
        ' data-zoom-cap="' + srcEsc(it.title) + ' · 1688 상품 사진"' +
        ' aria-label="' + srcEsc(it.title) + ' 사진 크게 보기">');
      h.push('<img src="' + srcEsc(it.img) + '" alt="' + srcEsc(it.title) + ' 1688 상품 사진" loading="lazy" decoding="async">');
      h.push('<span class="src-photo-badge">🔍 눌러서 크게</span>');
      h.push('</button>');
    } else {
      h.push('<p class="src-nophoto">1688 사진 준비 중 · 아래 직링크에서 확인</p>');
    }

    h.push('<dl class="src-grid">');
    var cnyHit = /¥\s?([\d.]+)/.exec(String(it.cny || ''));
    var cnyWon = cnyHit ? Math.round((parseFloat(cnyHit[1]) || 0) * 300) : 0;
    h.push('<div><dt>1688 단가</dt><dd>' + srcEsc(it.cny) +
      (cnyWon ? '<small>1위안 300원 ≈ ' + srcWon(cnyWon) + '</small>' : '') + '</dd></div>');
    h.push('<div><dt>도착원가</dt><dd>' + srcEsc(it.cost) + '</dd></div>');
    h.push('<div><dt>기획 판매가</dt><dd>' + srcEsc(it.price) + '</dd></div>');
    h.push('<div><dt>순마진</dt><dd>' + srcEsc(it.margin) + '</dd></div>');
    h.push('</dl>');

    if (it.check) h.push('<p class="src-note"><b>체크</b> ' + srcEsc(it.check) + '</p>');

    h.push('<div class="src-linkrow"><span>1688 오퍼 <b>' + srcEsc(it.id) + '</b></span>');
    h.push('<a href="' + srcEsc(it.url) + '" target="_blank" rel="noopener">1688 직링크 ↗</a></div>');

    h.push('<div class="src-dec">');
    [['approved', '✅ 승인'], ['hold', '⏸️ 보류'], ['pass', '❌ 패스']].forEach(function (pair) {
      var on = dec === pair[0];
      h.push('<button type="button" class="src-dec-btn ' + pair[0] + (on ? ' on' : '') + '"' +
        ' data-dec="' + pair[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + pair[1] + '</button>');
    });
    h.push('</div>');

    h.push('<div class="src-photo-row">');
    h.push('<label class="src-upload"><span>📷 내 사진 넣기</span>' +
      '<input type="file" accept="image/*" hidden data-src-upload="' + srcEsc(it.id) + '"></label>');
    if (st.img) {
      h.push('<span class="src-mine">' +
        '<img src="' + srcEsc(st.img) + '" alt="내가 넣은 사진" data-zoom="' + srcEsc(st.img) + '"' +
        ' data-zoom-cap="' + srcEsc(it.title) + ' · 내 사진">' +
        '<button type="button" class="src-mine-del" data-del-img="' + srcEsc(it.id) + '" aria-label="내 사진 삭제">✕</button>' +
        '</span>');
    }
    h.push('</div>');

    h.push('<input class="src-memo" type="text" maxlength="120" data-src-memo="' + srcEsc(it.id) + '"' +
      ' placeholder="한 줄 메모 (예: 샘플 1개 발주 · 12/4 확인)" value="' + srcEsc(st.memo || '') + '">');
    h.push('</article>');
    return h.join('');
  }

  function srcSyncText() {
    var parts = [];
    if (SRC.list.length) {
      parts.push('마스터 시트 ' + (SRC.snapAt ? srcWhen(SRC.snapAt) + ' 기준 · ' : '') + SRC.list.length + '종');
    } else if (SRC.snapEmpty) {
      parts.push('마스터 시트 ' + (SRC.snapAt ? srcWhen(SRC.snapAt) + ' 기준 · ' : '') + '0종 · 결정 끝');
    } else {
      parts.push('기본 목록 ' + srcItems().length + '종 · 서버 스냅샷 기다리는 중');
    }
    parts.push(SB.connected ? 'AI 서버 연결됨 · 4기기와 함께' : '이 기기에 저장 중');
    return parts.join(' · ');
  }

  function srcFilterMatch(it) {
    var dec = srcSt(it.id).dec || '';
    /* v61 — ❌ 패스를 누르면 기본 목록에서는 바로 사라집니다(되돌리기는 4초 안에).
       지난 패스 기록을 보고 싶을 때만 '패스' 필터로 모아 봅니다. */
    if (SRC.filter === 'pass') return dec === 'pass';
    if (dec === 'pass') return false;
    if (SRC.filter === 'all') return true;
    if (SRC.filter === 'wait') return !dec;
    return dec === SRC.filter;
  }

  function srcRender() {
    var box = srcById('srcCards');
    var c = srcCounts();
    if (box) {
      var all = srcItems();
      var list = all.filter(srcFilterMatch);
      if (!list.length) {
        var emptyMsg;
        if (SRC.filter !== 'all') emptyMsg = '이 상태의 품목이 없습니다.';
        else if (all.length || SRC.snapEmpty) emptyMsg = '지금은 검토할 품목이 없습니다 · 새 소싱이 올라오면 여기에 뜹니다.';
        else emptyMsg = '소싱 목록을 받는 중입니다 · 잠시 뒤 다시 열어 주세요.';
        box.innerHTML = '<p class="src-empty">' + emptyMsg + '</p>';
      } else {
        var html = [];
        var cur = '';
        var dayCount = {};
        list.forEach(function (it) { dayCount[it.date] = (dayCount[it.date] || 0) + 1; });
        list.forEach(function (it) {
          if (it.date !== cur) {
            if (cur) html.push('</div>');
            cur = it.date;
            var rows = list.filter(function (x) { return x.date === cur; }).map(function (x) { return Number(x.row) || 0; }).filter(Boolean);
            var range = rows.length ? ' · ' + Math.min.apply(null, rows) + '~' + Math.max.apply(null, rows) + '행' : '';
            html.push('<div class="src-day"><b>' + srcEsc(srcDateLabel(it.date)) + '</b><span>' + dayCount[cur] + '종' + range + '</span></div>');
            html.push('<div class="src-day-cards">');
          }
          html.push(srcCardHtml(it));
        });
        if (cur) html.push('</div>');
        box.innerHTML = html.join('');
      }
    }
    var elW = srcById('srcCntWait'), elO = srcById('srcCntOk'), elH = srcById('srcCntHold'), elT = srcById('srcTabWait');
    if (elW) elW.textContent = c.wait;
    if (elO) elO.textContent = c.ok;
    if (elH) elH.textContent = c.hold + c.pass;
    if (elT) { elT.textContent = c.wait; elT.classList.toggle('zero', c.wait === 0); }
    var fAll = srcById('srcFAll'), fW = srcById('srcFWait'), fO = srcById('srcFOk'), fH = srcById('srcFHold'), fP = srcById('srcFPass');
    if (fAll) fAll.textContent = c.total;
    if (fW) fW.textContent = c.wait;
    if (fO) fO.textContent = c.ok;
    if (fH) fH.textContent = c.hold;
    if (fP) fP.textContent = c.pass;
    var note = srcById('srcSyncNote');
    if (note) note.textContent = srcSyncText();
    document.querySelectorAll('[data-src-filter]').forEach(function (b) {
      var on = b.getAttribute('data-src-filter') === SRC.filter;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    /* 대시보드 첫 카드의 '소싱 검토 대기' 숫자도 같이 맞춥니다. */
    var dash = srcById('dashSrcWait');
    if (dash) dash.textContent = c.wait;
    var dash2 = srcById('dashSrcWait2');
    if (dash2) dash2.textContent = c.wait;
  }

  function srcSetFilter(v) {
    SRC.filter = SRC_FILTERS.indexOf(v) >= 0 ? v : 'all';
    srcRender();
    srcSave();
  }

  function srcSetView(v) {
    SRC.view = v === 'calc' ? 'calc' : 'check';
    var check = srcById('srcCheck');
    var calc = srcById('srcCalc');
    if (check) check.hidden = SRC.view !== 'check';
    if (calc) calc.hidden = SRC.view !== 'calc';
    document.querySelectorAll('.src-tab').forEach(function (b) {
      var on = b.getAttribute('data-src-view') === SRC.view;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (SRC.view === 'calc') srcCalcUpdate();
    srcSave();
  }

  /* ---------------- 사진 크게 보기 ---------------- */
  function srcOpenPhoto(url, cap) {
    if (!url) return;
    var box = srcById('srcModal');
    var img = srcById('srcModalImg');
    var label = srcById('srcModalCap');
    if (!box || !img) return;
    img.src = url;
    img.alt = cap || '상품 사진';
    if (label) label.textContent = cap || '';
    box.hidden = false;
    document.body.classList.add('src-modal-open');
  }
  function srcClosePhoto() {
    var box = srcById('srcModal');
    var img = srcById('srcModalImg');
    if (!box) return;
    box.hidden = true;
    if (img) img.src = '';
    document.body.classList.remove('src-modal-open');
  }

  /* ---------------- 결정 · 메모 · 사진 ---------------- */
  function srcTouch(id, patch) {
    var cur = srcSt(id);
    var next = {
      dec: patch.dec !== undefined ? patch.dec : (cur.dec || ''),
      memo: patch.memo !== undefined ? patch.memo : (cur.memo || ''),
      img: patch.img !== undefined ? patch.img : (cur.img || ''),
      at: Date.now()
    };
    SRC.items[String(id)] = next;
    SRC.lastChange = next.at;
    srcSave();
    srcSyncSoon();
    return next;
  }

  function srcDecide(id, val) {
    var cur = srcSt(id);
    var prev = cur.dec || '';
    var next = prev === val ? '' : val;
    srcTouch(id, { dec: next });
    srcRender();
    if (next === 'pass') {
      /* v61 — 목록에서 사라지므로 실수 대비 되돌리기를 4초 띄웁니다. */
      srcUndoShow(id, prev);
    } else {
      srcUndoHide();
      toast(next ? SRC_DEC_TOAST[next] : '결정을 지웠어요 · 미결정으로 돌아갔습니다');
    }
  }

  /* ---------------- 되돌리기 바 (v61) ---------------- */
  var SRC_UNDO = { id: '', prev: '', timer: 0 };

  function srcUndoShow(id, prev) {
    var bar = srcById('srcUndo');
    if (!bar) { toast(SRC_DEC_TOAST.pass); return; }
    SRC_UNDO.id = String(id);
    SRC_UNDO.prev = prev || '';
    var txt = srcById('srcUndoText');
    if (txt) txt.textContent = '❌ 패스로 보냈어요 · 목록에서 숨겼습니다';
    bar.hidden = false;
    if (SRC_UNDO.timer) clearTimeout(SRC_UNDO.timer);
    SRC_UNDO.timer = setTimeout(function () {
      SRC_UNDO.timer = 0;
      bar.hidden = true;
      toast('패스로 정리했어요 · 승인 시트에는 들어가지 않습니다');
    }, 4200);
  }

  function srcUndoHide() {
    var bar = srcById('srcUndo');
    if (bar) bar.hidden = true;
    if (SRC_UNDO.timer) { clearTimeout(SRC_UNDO.timer); SRC_UNDO.timer = 0; }
    SRC_UNDO.id = '';
  }

  function srcUndoRun() {
    var id = SRC_UNDO.id;
    if (!id) return;
    var prev = SRC_UNDO.prev;
    srcUndoHide();
    srcTouch(id, { dec: prev || '' });
    srcRender();
    toast(prev ? '되돌렸어요' : '패스를 취소했어요 · 다시 검토 목록에 넣었습니다');
  }

  function srcMemo(id, val) {
    var cur = srcSt(id);
    var v = String(val || '').trim().slice(0, 120);
    if (v === (cur.memo || '')) return;
    srcTouch(id, { memo: v });
  }

  function srcResizePhoto(file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var maxW = 600;
        var scale = Math.min(1, maxW / (img.width || maxW));
        var canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round((img.width || maxW) * scale));
        canvas.height = Math.max(1, Math.round((img.height || maxW) * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        var out = '';
        try { out = canvas.toDataURL('image/jpeg', 0.72); } catch (e) { out = ''; }
        cb(out);
      };
      img.onerror = function () { cb(''); };
      img.src = reader.result;
    };
    reader.onerror = function () { cb(''); };
    reader.readAsDataURL(file);
  }

  function srcPhotoHandle(id, file) {
    if (!file) return;
    if (!/^image\//i.test(file.type || '')) { toast('사진 파일만 넣을 수 있어요'); return; }
    srcResizePhoto(file, function (dataUrl) {
      if (!dataUrl) { toast('사진을 읽지 못했어요 · 다른 사진으로 다시 시도해 주세요'); return; }
      srcTouch(id, { img: dataUrl });
      srcRender();
      if (!SB.connected) { toast('내 사진을 넣었어요 · 이 기기에만 저장'); return; }
      toast('사진을 올리는 중…', 1600);
      uploadPhoto({ dataUrl: dataUrl }).then(function (url) {
        /* 그 사이 사진을 지우거나 바꿨으면 올린 주소로 덮어쓰지 않습니다. */
        if (srcSt(id).img !== dataUrl) return;
        srcTouch(id, { img: url });
        srcRender();
        toast('사진을 올렸어요 · 4기기에서도 보입니다', 2200);
      }).catch(function () {
        toast('사진은 이 기기에만 저장됐어요 · 서버 저장 실패', 3000);
      });
    });
  }

  function srcPhotoDel(id) {
    srcTouch(id, { img: '' });
    srcRender();
    toast('내 사진을 지웠어요');
  }

  /* ---------------- 마스터 시트 스냅샷 (v60) ----------------
     본부가 tools/sync_office_sourcing.py 로 마스터 시트 2행~끝을 옮겨 담습니다.
     앱은 탭을 열 때 · 5분마다 이 행을 다시 읽어 목록을 갱신합니다. */
  function srcSnapParse(title) {
    var t = String(title || '');
    var at = t.indexOf(SRC_SNAP_MARK);
    if (at < 0) return null;
    var rest = t.slice(at + SRC_SNAP_MARK.length).replace(/^\s*[:=]?\s*/, '').trim();
    if (rest.charAt(0) !== '{') return null;
    try { return JSON.parse(rest); } catch (e) { return null; }
  }

  function srcSnapApply(data, meta) {
    if (!data) return false;
    var items = data.items || data.list;
    var norm = srcNormItems(Array.isArray(items) ? items : []);
    /* v66 — 마스터 시트가 비었을 때는 본부 스크립트가 empty:true 로 0종을 내려 보냅니다.
       그 표시가 없는 빈 스냅샷은 '아직 못 받음'으로 보고 기존 목록을 그대로 둡니다. */
    if (!norm.length && !data.empty) return false;
    SRC.list = norm;
    SRC.snapEmpty = !norm.length;
    SRC.snapAt = data.at || (meta && meta.updated_at) || '';
    SRC.snapSource = data.source || '';
    return true;
  }

  function srcSnapCacheSave() {
    try {
      localStorage.setItem(SRC_SNAP_LS, JSON.stringify({ at: SRC.snapAt, source: SRC.snapSource, empty: SRC.snapEmpty, items: SRC.list }));
    } catch (e) { /* ignore */ }
  }
  function srcSnapCacheLoad() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(SRC_SNAP_LS) || 'null'); } catch (e) { o = null; }
    if (o && Array.isArray(o.items) && (o.items.length || o.empty)) {
      SRC.list = srcNormItems(o.items);
      SRC.snapEmpty = !SRC.list.length;
      SRC.snapAt = o.at || '';
      SRC.snapSource = o.source || '';
    }
  }

  function srcSnapPull() {
    if (!SB.connected) return Promise.resolve(false);
    var now = Date.now();
    if (SRC.snapFetchAt && now - SRC.snapFetchAt < 45000) {
      /* 방금 받았으면 조회는 건너뛰고, 연결 상태가 바뀌었을 수 있으니 안내 줄만 맞춥니다. */
      var note = srcById('srcSyncNote');
      if (note) note.textContent = srcSyncText();
      return Promise.resolve(false);
    }
    SRC.snapFetchAt = now;
    var path = '/rest/v1/office_tasks?select=id,title,updated_at&title=like.' +
      encodeURIComponent(SRC_SNAP_MARK + '*') + '&order=updated_at.desc&limit=1';
    return sbRequest(path).then(function (rows) {
      var row = Array.isArray(rows) ? rows[0] : null;
      if (!row) return false;
      var changed = srcSnapApply(srcSnapParse(row.title), row);
      if (changed) {
        srcSnapCacheSave();
        /* 메모를 입력 중이면 화면을 다시 그리지 않습니다(커서·미저장 글 보존). */
        var box = srcById('srcCards');
        var typing = box && document.activeElement && box.contains(document.activeElement);
        if (!typing) srcRender();
        else srcSave();
      }
      return changed;
    }).catch(function () { return false; });
  }

  /* ---------------- 서버 동기화 (office_tasks __SOURCING_STATE__) ---------------- */
  function srcPayload() {
    var items = {};
    Object.keys(SRC.items).forEach(function (id) {
      var s = SRC.items[id];
      if (!s) return;
      var o = { dec: s.dec || '', memo: s.memo || '', at: s.at || 0 };
      /* data: 는 이 기기에만 있는 사진입니다 — 서버 행에는 올린 주소만 싣습니다. */
      if (s.img && !/^data:/i.test(s.img)) o.img = s.img;
      if (o.dec || o.memo || o.img) items[id] = o;
    });
    return { v: 1, at: new Date().toISOString(), by: pnameOf(ME.id), items: items };
  }

  function srcParseTitle(title) {
    var t = String(title || '');
    var at = t.indexOf(SRC_MARK);
    if (at < 0) return null;
    var rest = t.slice(at + SRC_MARK.length).replace(/^\s*[:=]?\s*/, '').trim();
    if (rest.charAt(0) !== '{') return null;
    try { return JSON.parse(rest); } catch (e) { return null; }
  }

  /* 서버 값이 더 새 항목만 이 기기 것으로 바꿉니다. */
  function srcMerge(data) {
    if (!data || !data.items || typeof data.items !== 'object') return false;
    var changed = false;
    var localNewer = false;
    Object.keys(data.items).forEach(function (id) {
      var r = data.items[id] || {};
      var l = SRC.items[id] || {};
      var rat = Number(r.at) || 0;
      var lat = Number(l.at) || 0;
      if (rat > lat) {
        SRC.items[id] = {
          dec: r.dec || '', memo: r.memo || '',
          img: r.img || (l.img && /^data:/i.test(l.img) ? l.img : ''),
          at: rat
        };
        changed = true;
      } else if (lat > rat) {
        localNewer = true;
      }
    });
    if (localNewer) srcSyncSoon();
    return changed;
  }

  function srcPull() {
    if (!SB.connected) return Promise.resolve(false);
    if (SRC.busy) return Promise.resolve(false);
    SRC.busy = true;
    var path = '/rest/v1/office_tasks?select=id,title,updated_at&title=like.' +
      encodeURIComponent(SRC_MARK + '*') + '&order=updated_at.desc&limit=1';
    return sbRequest(path).then(function (rows) {
      SRC.busy = false;
      SRC.pulled = true;
      var row = Array.isArray(rows) ? rows[0] : null;
      if (!row) {
        SRC.rowId = '';
        srcSave();
        srcRender();
        return false;
      }
      SRC.rowId = row.id || '';
      srcSave();
      var data = srcParseTitle(row.title);
      var changed = !!(data && srcMerge(data));
      /* 메모를 입력 중이면 화면을 다시 그리지 않습니다(커서·미저장 글 보존). */
      var box = srcById('srcCards');
      var typing = box && document.activeElement && box.contains(document.activeElement);
      if (!typing) srcRender();
      else if (changed) srcSave();
      return true;
    }).catch(function () {
      SRC.busy = false;
      return false;
    });
  }

  function srcSyncSoon() {
    if (SRC.timer) clearTimeout(SRC.timer);
    SRC.timer = setTimeout(function () { SRC.timer = 0; srcPush(); }, 900);
  }

  function srcPush() {
    if (!SB.connected) return Promise.resolve(false);
    if (SRC.pushing) return Promise.resolve(false);
    SRC.pushing = true;
    var sentAt = Date.now();
    var title = SRC_MARK + ':' + JSON.stringify(srcPayload());

    function finish(ok) {
      SRC.pushing = false;
      if (SRC.lastChange > sentAt) srcSyncSoon();
      if (!ok) toast('서버 저장 실패 · 이 기기에는 저장됐어요', 3000);
      return ok;
    }

    if (SRC.rowId) {
      return sbPatch('office_tasks', SRC.rowId, { title: title, updated_at: new Date().toISOString() })
        .then(function () { return finish(true); }, function (e) {
          /* 행이 다른 곳에서 지워졌으면(404) 새로 만듭니다. */
          if (e && e.status === 404) { SRC.rowId = ''; srcSave(); SRC.pushing = false; return srcPush(); }
          return finish(false);
        });
    }

    /* 아직 행이 없으면 한 번 찾아보고, 없을 때만 만듭니다.
       만들 때는 항상 같은 id(SRC_ROW_ID)를 씁니다 — 두 기기가 동시에 처음 눌러도
       기본키 충돌(409)로 하나만 남고, 진 쪽은 PATCH 로 이어집니다. */
    var find = '/rest/v1/office_tasks?select=id&title=like.' +
      encodeURIComponent(SRC_MARK + '*') + '&limit=1';
    return sbRequest(find).then(function (rows) {
      var hit = Array.isArray(rows) ? rows[0] : null;
      if (hit && hit.id) {
        SRC.rowId = hit.id;
        srcSave();
        return sbPatch('office_tasks', hit.id, { title: title, updated_at: new Date().toISOString() });
      }
      return sbInsert('office_tasks', {
        id: SRC_ROW_ID, title: title, owner: 'director', done: true,
        due_date: null, created_at: new Date().toISOString()
      }).then(function (res) {
        var row = Array.isArray(res) ? res[0] : res;
        SRC.rowId = (row && row.id) || SRC_ROW_ID;
        srcSave();
      }, function (e) {
        if (e && e.status === 409) {
          SRC.rowId = SRC_ROW_ID;
          srcSave();
          return sbPatch('office_tasks', SRC_ROW_ID, { title: title, updated_at: new Date().toISOString() });
        }
        throw e;
      });
    }).then(function () { return finish(true); }, function () { return finish(false); });
  }

  /* ---------------- 🧮 1688 마진 계산기 ---------------- */
  var SRC_CALC_IDS = ['cny', 'rate', 'price', 'ship', 'forward', 'fee', 'etc'];
  var SRC_CALC_EL = { cny: 'cnyInput', rate: 'rateInput', price: 'priceInput', ship: 'shipSelect',
                     forward: 'forwardInput', fee: 'feeInput', etc: 'etcInput' };

  function srcCalcLoad() {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(SRC_CALC_LS) || 'null'); } catch (e) { saved = null; }
    SRC_CALC_IDS.forEach(function (k) {
      var node = srcById(SRC_CALC_EL[k]);
      if (!node) return;
      var v = saved && saved[k] !== undefined ? saved[k] : SRC_CALC_DEFAULT[k];
      node.value = v;
    });
  }

  function srcCalcRead() {
    var o = {};
    SRC_CALC_IDS.forEach(function (k) {
      var node = srcById(SRC_CALC_EL[k]);
      o[k] = node ? node.value : SRC_CALC_DEFAULT[k];
    });
    return o;
  }

  function srcCalcUpdate() {
    var f = srcCalcRead();
    var cny = parseFloat(f.cny) || 0;
    var rate = parseFloat(f.rate) || 0;
    var price = parseFloat(f.price) || 0;
    var ship = parseFloat(f.ship) || 0;
    var forward = parseFloat(f.forward) || 0;
    var feePct = parseFloat(f.fee) || 0;
    var etc = parseFloat(f.etc) || 0;

    var cost = Math.round(cny * rate);
    var vat = Math.round(price * 10 / 110);          /* 판매가에 포함된 부가세 10% */
    var fee = Math.round(price * feePct / 100);      /* 쿠팡 수수료(판매가 기준) */
    var profitPlain = price - fee - ship - cost;     /* 일반: 부가세·배대지·기타 제외 */
    var profit = price - vat - fee - ship - cost - forward - etc;   /* 보수: 부가세 포함 */
    var marginPlain = price > 0 ? (profitPlain / price) * 100 : 0;
    var margin = price > 0 ? (profit / price) * 100 : 0;
    var fixed = cost + ship + forward + etc;
    var denom = 1 - feePct / 100 - 10 / 110;
    var bep = denom > 0 ? Math.round(fixed / denom) : 0;

    function put(id, text) { var n = srcById(id); if (n) n.textContent = text; }
    put('calcCost', srcWon(cost));
    put('calcVat', srcWon(vat));
    put('calcFee', srcWon(fee));
    put('calcShip', srcWon(ship));
    put('calcForward', srcWon(forward));
    put('calcEtc', srcWon(etc));
    put('calcProfit', srcWon(profit));
    put('calcMargin', srcPct(margin));
    put('calcMarginPlain', srcPct(marginPlain));
    put('calcProfitPlain', srcWon(profitPlain));
    put('calcBep', srcWon(bep));

    var hero = srcById('calcProfit');
    if (hero) {
      hero.classList.toggle('loss', profit < 0);
      hero.classList.toggle('thin', profit >= 0 && margin < 15);
    }
    var note = srcById('calcNote');
    if (note) {
      if (price <= 0) note.textContent = '기획 판매가를 넣으면 바로 계산합니다.';
      else if (denom <= 0) note.textContent = '수수료율이 너무 높아 손익분기 판매가를 계산할 수 없습니다.';
      else if (profit < 0) note.textContent = '이 조합은 손실입니다 — 손익분기 ' + srcWon(bep) + ' 이상으로 판매가를 올리거나 단가·물류비를 낮춰야 합니다.';
      else note.textContent = '손익분기 판매가 ' + srcWon(bep) + ' · 지금 판매가는 그보다 ' + srcWon(price - bep) + ' 높습니다.';
    }

    try { localStorage.setItem(SRC_CALC_LS, JSON.stringify(f)); } catch (e) { /* ignore */ }
  }

  function srcCalcReset() {
    SRC_CALC_IDS.forEach(function (k) {
      var node = srcById(SRC_CALC_EL[k]);
      if (node) node.value = SRC_CALC_DEFAULT[k];
    });
    srcCalcUpdate();
    toast('계산기를 기본값으로 되돌렸어요 · 12/3 하루 팀장 지렛대 기준');
  }

  /* ---------------- 시작 · 이벤트 ---------------- */
  function srcInit() {
    srcLoad();
    srcSnapCacheLoad();   /* v60 — 마지막으로 받은 시트 스냅샷으로 먼저 그립니다 */
    srcCalcLoad();
    srcSetView(SRC.view);
    srcRender();

    document.querySelectorAll('.src-tab').forEach(function (b) {
      b.addEventListener('click', function () { srcSetView(b.getAttribute('data-src-view')); });
    });

    var undoBtn = srcById('srcUndoBtn');
    if (undoBtn) undoBtn.addEventListener('click', srcUndoRun);

    var filters = srcById('srcFilters');
    if (filters) {
      filters.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-src-filter]') : null;
        if (!b) return;
        srcSetFilter(b.getAttribute('data-src-filter'));
      });
    }

    var cards = srcById('srcCards');
    if (cards) {
      cards.addEventListener('click', function (e) {
        var t = e.target;
        var card = t.closest ? t.closest('[data-src-id]') : null;
        var id = card ? card.getAttribute('data-src-id') : '';
        var dec = t.closest ? t.closest('[data-dec]') : null;
        if (dec && id) { srcDecide(id, dec.getAttribute('data-dec')); return; }
        var del = t.closest ? t.closest('[data-del-img]') : null;
        if (del) { srcPhotoDel(del.getAttribute('data-del-img')); return; }
        var zoom = t.closest ? t.closest('[data-zoom]') : null;
        if (zoom) { srcOpenPhoto(zoom.getAttribute('data-zoom'), zoom.getAttribute('data-zoom-cap') || ''); return; }
      });
      cards.addEventListener('change', function (e) {
        var t = e.target;
        var up = t.closest ? t.closest('[data-src-upload]') : null;
        if (up) {
          var f = up.files && up.files[0];
          var id = up.getAttribute('data-src-upload');
          up.value = '';
          if (f) srcPhotoHandle(id, f);
          return;
        }
        var memo = t.closest ? t.closest('[data-src-memo]') : null;
        if (memo) srcMemo(memo.getAttribute('data-src-memo'), memo.value);
      });
      cards.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        var memo = e.target && e.target.closest ? e.target.closest('[data-src-memo]') : null;
        if (!memo) return;
        e.preventDefault();
        memo.blur();   /* blur → change → 저장 */
      });
    }

    var modal = srcById('srcModal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || (e.target && e.target.id === 'srcModalClose')) srcClosePhoto();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var box = srcById('srcModal');
      if (box && !box.hidden) srcClosePhoto();
    });

    SRC_CALC_IDS.forEach(function (k) {
      var node = srcById(SRC_CALC_EL[k]);
      if (!node) return;
      node.addEventListener('input', srcCalcUpdate);
      node.addEventListener('change', srcCalcUpdate);
    });
    var reset = srcById('srcCalcReset');
    if (reset) reset.addEventListener('click', srcCalcReset);
  }

  /* ---------------- supabase ---------------- */
  function sbBase() { return (state.supabase.url || '').replace(/\/+$/, ''); }
  function sbHeaders(extra) {
    var h = {
      'apikey': state.supabase.key,
      'Authorization': 'Bearer ' + state.supabase.key,
      'Content-Type': 'application/json'
    };
    if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    return h;
  }

  function sbRequest(path, opts) {
    opts = opts || {};
    return fetch(sbBase() + path, {
      method: opts.method || 'GET',
      headers: sbHeaders(opts.headers),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (t) {
          var err = new Error('HTTP ' + res.status);
          err.status = res.status;
          err.detail = t;
          throw err;
        });
      }
      if (res.status === 204) return null;
      return res.text().then(function (t) { return t ? JSON.parse(t) : null; });
    });
  }

  function sbInsert(table, row) {
    return sbRequest('/rest/v1/' + table, {
      method: 'POST',
      headers: { 'Prefer': 'return=representation' },
      body: row
    });
  }

  function sbPatch(table, id, patch) {
    return sbRequest('/rest/v1/' + table + '?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH',
      headers: { 'Prefer': 'return=minimal' },
      body: patch
    });
  }

  function sbDelete(table, id) {
    return sbRequest('/rest/v1/' + table + '?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }

  function testConnection(url, key) {
    var base = (url || '').replace(/\/+$/, '');
    var ctrl = new AbortController();
    var t = setTimeout(function () { ctrl.abort(); }, 9000);
    return fetch(base + '/rest/v1/office_messages?select=id&limit=1', {
      headers: { 'apikey': key, 'Authorization': 'Bearer ' + key },
      signal: ctrl.signal
    }).then(function (res) {
      clearTimeout(t);
      if (res.ok) return { ok: true };
      if (res.status === 404) return { ok: false, code: 'no_table', msg: '테이블이 없습니다. 스키마 SQL을 먼저 실행해 주세요.' };
      if (res.status === 401 || res.status === 403) return { ok: false, code: 'auth', msg: '키가 맞지 않습니다. anon key를 다시 확인해 주세요.' };
      return { ok: false, code: 'http', msg: '연결 실패 (HTTP ' + res.status + ')' };
    }).catch(function () {
      clearTimeout(t);
      return { ok: false, code: 'net', msg: '주소에 닿지 않습니다. Project URL을 확인해 주세요.' };
    });
  }

  function setServerState(mode, note) {
    var pill = el.serverBtn;
    pill.classList.remove('ok', 'err');
    el.liveDot.classList.toggle('off', mode !== 'ok');
    if (mode === 'ok') {
      pill.classList.add('ok');
      el.serverPillState.textContent = '연결';
      el.serverStatus.classList.add('ok');
      el.serverStatus.classList.remove('err');
      el.serverStatus.textContent = note || '연결됨 · office_messages · office_tasks 동기화 중';
    } else if (mode === 'err') {
      pill.classList.add('err');
      el.serverPillState.textContent = '확인';
      el.serverStatus.classList.add('err');
      el.serverStatus.classList.remove('ok');
      el.serverStatus.textContent = note || '연결 확인 실패 · 로컬 모드로 동작 중';
    } else {
      el.serverPillState.textContent = '서버';
      el.serverStatus.classList.remove('ok', 'err');
      el.serverStatus.textContent = note || '연결되지 않음 · 로컬 모드로 동작 중';
    }
    updateMap();
    if (el.taskBadge) renderTasks();
  }

  function flashServer(mode) { if (mode === 'ok' && SB.connected) setServerState('ok'); }

  function connectStored(auto) {
    if (DEMO) { setServerState('none'); return; }
    if (!state.supabase.url || !state.supabase.key) {
      SB.connected = false;
      setServerState('none');
      return;
    }
    SB.connected = true;
    /* v60 — 소싱탭 안내 줄이 '이 기기에 저장 중'에 머물지 않게 연결 상태를 바로 반영합니다. */
    var srcNote = document.getElementById('srcSyncNote');
    if (srcNote) srcNote.textContent = srcSyncText();
    /* 해시로 들어온 경우에는 바로 online 으로 보여 주고, 아래 동기화로 확인합니다. */
    if (auto) {
      setServerState('ok', '연결됨 · Supabase 동기화 중');
    } else {
      setServerState('none', '연결 정보 있음 · 동기화 확인 중');
    }
    pullAll().then(function () {
      setServerState('ok');
      probePhotoColumn();
      /* 연결되면 지금 보고 있는 방을 읽음으로 남깁니다(내 배지에서 나를 빼고 셈). */
      markRead(state.room, true);
      /* v57 — 유튜브 탭을 보고 있었다면 채널 데이터를 한 번 받아 옵니다(키 없으면 스냅샷). */
      if (state.view === 'youtube') pullYtAuto().catch(function () {});
      /* v56 — 블로그 탭을 보고 있었다면 블로그 RSS 스냅샷도 한 번 받아 옵니다. */
      if (state.view === 'blog') pullBlogSnapshot().catch(function () {});
      /* v58 — 소싱 탭을 보고 있었다면 소싱 상태 행도 한 번 받아 옵니다.
         v60 — 소싱 목록 스냅샷도 함께 받아 옵니다. */
      if (state.view === 'sourcing') {
        srcRender();
        srcSnapPull().catch(function () {});
        srcPull().catch(function () {});
      }
    }).catch(function (e) {
      setServerState('err', e && e.status === 404
        ? '테이블이 없습니다 · 스키마 SQL을 먼저 실행해 주세요'
        : '연결 확인 실패 · 로컬 모드로 동작 중');
      setPhotoDbNote();
    });
    startPolling();
  }

  /* 폰 화면이 꺼졌거나 앱이 뒤로 갔는지 — 이때는 폴링 타이머 자체를 멈춥니다. */
  function pageHidden() {
    return document.visibilityState === 'hidden' || document.hidden === true;
  }

  function stopPolling() {
    if (SB.timer) { clearInterval(SB.timer); SB.timer = null; }
    SB.paused = true;
  }

  function startPolling() {
    if (SB.timer) { clearInterval(SB.timer); SB.timer = null; }
    SB.tick = 0;
    /* 숨은 탭에서는 타이머를 만들지 않습니다 — 복귀(visibilitychange) 때 다시 켭니다. */
    if (pageHidden()) { SB.paused = true; return; }
    SB.paused = false;
    SB.timer = setInterval(pollTick, POLL_MS);
  }

  function pollTick() {
    if (pageHidden()) { stopPolling(); return; }
    if (!SB.connected) { stopPolling(); return; }
    SB.tick += 1;
    pullMessages().catch(function () {});
    /* 할 일·결재함 탭을 보고 있을 때는 매번, 다른 화면에서는 5번에 한 번(약 30초)만 맞춥니다 */
    if (state.view === 'tasks' || state.view === 'approval' || SB.tick % 5 === 0) pullTasks().catch(function () {});
    if (state.view === 'youtube' && SB.tick % 10 === 0) pullYtAuto().catch(function () {});
    if (state.view === 'blog' && SB.tick % 10 === 0) pullBlogSnapshot().catch(function () {});
    /* v58 — 소싱 탭을 보고 있을 때만 1분에 한 번 소싱 상태 행을 다시 받습니다.
       v60 — 목록 스냅샷은 5분에 한 번(티켓 50회 = 약 5분) 다시 읽습니다. */
    if (state.view === 'sourcing' && SB.tick % 10 === 0) srcPull().catch(function () {});
    if (state.view === 'sourcing' && SB.tick % 50 === 0) srcSnapPull().catch(function () {});
    /* 회의실 채팅이 화면에 보일 때만(회의실 탭·PC 2단) 읽음 기록·현황을 맞춥니다(각각 20초에 한 번 이내). */
    if (chatVisible()) {
      markRead(state.room);
      pullReads(state.room).catch(function () {});
    }
  }

  /* 서버가 준 created_at 중 가장 늦은 시각을 다음 증분 조회의 기준으로 삼습니다.
     (기기 시계 오차에 흔들리지 않게 로컬 시간은 쓰지 않습니다. ms 아래는 버리므로
      경계에 걸친 행이 한 번 더 올 수 있지만 id 로 걸러져 중복되지 않습니다.) */
  function noteMsgCursor(rows) {
    var max = 0;
    (rows || []).forEach(function (r) {
      if (!r || !r.created_at) return;
      var t = new Date(r.created_at).getTime();
      if (!isNaN(t) && t > max) max = t;
    });
    if (!max) return;
    var next = new Date(max).toISOString();
    if (!SB.cursor || new Date(next).getTime() > new Date(SB.cursor).getTime()) SB.cursor = next;
  }

  /* 첫 조회는 최신 200건만, 그 뒤로는 마지막으로 받은 시각 이후(gt)만 받아 병합합니다.
     — 매 폴링마다 전체 행을 다시 받던 v38 방식 대비 응답 본문이 거의 0에 가깝습니다. */
  function pullMessages(opts) {
    if (!SB.connected) return Promise.reject(new Error('not connected'));
    if (SB.busy) return Promise.reject(new Error('busy'));
    SB.busy = true;
    var full = !SB.primed || !SB.cursor || (opts && opts.full === true);
    var path;
    if (full) {
      path = '/rest/v1/office_messages?select=*&order=created_at.desc&limit=' + MSG_FIRST_LIMIT;
    } else {
      path = '/rest/v1/office_messages?select=*&order=created_at.asc&created_at=gt.' +
        encodeURIComponent(SB.cursor) + '&limit=' + MSG_DELTA_LIMIT;
    }
    return sbRequest(path).then(function (rows) {
      SB.busy = false;
      SB.lastPull = Date.now();
      SB.fails = 0;
      SB.primed = true;
      var list = Array.isArray(rows) ? rows : [];
      mergeMessages(list);
      noteMsgCursor(list);
      /* 증분이 상한을 꽉 채웠으면 더 남아 있을 수 있으니 이어 받습니다. */
      if (!full && list.length >= MSG_DELTA_LIMIT) return pullMessages();
      return true;
    }).catch(function (e) {
      SB.busy = false;
      SB.fails += 1;
      /* 기준 시각이 어긋난 것으로 보이면(3회 연속 실패) 다음 폴링에서 전체를 다시 받습니다. */
      if (SB.fails >= 3) { SB.primed = false; SB.fails = 0; }
      throw e;
    });
  }

  function pullAll() {
    if (!SB.connected) return Promise.reject(new Error('not connected'));
    return Promise.all([
      pullMessages(),
      pullTasks(),
      pullReads(state.room, true)
    ]).then(function () { return true; });
  }

  function mergeMessages(rows) {
    if (!Array.isArray(rows) || !rows.length) return;
    var changed = false;
    rows.forEach(function (r) {
      if (!r || !r.room || !ROOMS[r.room]) return;
      var exists = state.messages.some(function (m) { return m.id === r.id; });
      if (exists) return;
      state.messages.push({
        id: r.id, room: r.room, author: r.author || 'director',
        author_name: r.author_name || (PEOPLE[r.author] ? pname(PEOPLE[r.author]) : '비서'),
        body: r.body || '', image_url: r.image_url || '',
        created_at: r.created_at || new Date().toISOString()
      });
      changed = true;
    });
    if (changed) {
      state.messages.sort(function (a, b) { return new Date(a.created_at) - new Date(b.created_at); });
      invalidateSpoken();      /* 새 글 → 발언 기준 읽음 보정 다시 계산 */
      save();
      if (chatVisible()) {
        /* 방을 보고 있는 중에 새 글이 왔으면 읽음으로 남기고(숨은 탭이면 내부에서 건너뜀)
           다른 사람의 읽음 현황도 다시 맞춥니다. */
        markRead(state.room);
        pullReads(state.room).catch(function () {});
        renderChat();
      }
    }
    updateMap();
  }

  /* ---------------- 🔔 웹 푸시 알림 ---------------- */
  /* VAPID 공개키는 공개 정보입니다(비밀키는 Supabase Edge Function 시크릿에만 저장). */
  var VAPID_PUBLIC_KEY = 'BLsYdjB1PvxgqFW1LsvjOKqEfQ6qry4P77QkHh04m2z7yXbYx5pAx4OtnRy4_XlqHofAiABdweCvsc_qRUrq0pA';
  var PUSH = { busy: false, sub: null, synced: false, lastError: '', opened: false };
  var APP_VERSION = 'v66';

  function pushSupported() {
    return ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
  }

  function urlBase64ToUint8Array(base64String) {
    var pad = new Array(((4 - (base64String.length % 4)) % 4) + 1).join('=');
    var base64 = (base64String + pad).replace(/-/g, '+').replace(/_/g, '/');
    var raw = atob(base64);
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }

  function bufToB64u(buf) {
    var bytes = new Uint8Array(buf);
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function pushRegistration() {
    if (!('serviceWorker' in navigator)) return Promise.reject(new Error('unsupported'));
    return navigator.serviceWorker.getRegistration().then(function (reg) {
      if (reg && (reg.active || reg.installing || reg.waiting)) return navigator.serviceWorker.ready;
      return navigator.serviceWorker.register('sw.js').then(function () {
        return navigator.serviceWorker.ready;
      });
    });
  }

  function renderPushBtn(mode) {
    if (!el.pushBtn) return;
    el.pushBtn.classList.remove('is-on', 'is-off', 'is-denied', 'is-unsupported');
    if (mode === 'unsupported') {
      el.pushBtn.classList.add('is-unsupported');
      el.pushBtn.hidden = true;
      return;
    }
    el.pushBtn.hidden = false;
    if (mode === 'wait') {
      el.pushBtn.classList.add('is-off');
      el.pushLabel.textContent = '…';
      return;
    }
    if (mode === 'on') {
      el.pushBtn.classList.add('is-on');
      el.pushIcon.textContent = '🔔';
      el.pushLabel.textContent = '알림 ON';
      el.pushBtn.setAttribute('aria-pressed', 'true');
      el.pushBtn.title = '알림 켜짐 · 눌러서 끄기';
      return;
    }
    if (mode === 'denied') {
      el.pushBtn.classList.add('is-denied');
      el.pushIcon.textContent = '🔕';
      el.pushLabel.textContent = '알림 차단';
      el.pushBtn.setAttribute('aria-pressed', 'false');
      el.pushBtn.title = '브라우저 설정에서 이 사이트 알림을 허용해 주세요';
      return;
    }
    el.pushBtn.classList.add('is-off');
    el.pushIcon.textContent = '🔔';
    el.pushLabel.textContent = '알림';
    el.pushBtn.setAttribute('aria-pressed', 'false');
    el.pushBtn.title = '새 글이 오면 폰으로 알림';
  }

  function refreshPushState() {
    if (!pushSupported()) { renderPushBtn('unsupported'); return Promise.resolve(); }
    if (Notification.permission === 'denied') { renderPushBtn('denied'); return Promise.resolve(); }
    return pushRegistration().then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      PUSH.sub = sub || null;
      renderPushBtn(sub && Notification.permission === 'granted' ? 'on' : 'off');
      if (PUSH.opened) renderPushPanel();
    }).catch(function () {
      renderPushBtn('off');
      if (PUSH.opened) renderPushPanel();
    });
  }

  function subKeys(sub) {
    var json = null;
    try { json = sub.toJSON ? sub.toJSON() : null; } catch (e) { json = null; }
    if (json && json.keys && json.keys.p256dh) return json.keys;
    return {
      p256dh: sub.getKey ? bufToB64u(sub.getKey('p256dh')) : '',
      auth: sub.getKey ? bufToB64u(sub.getKey('auth')) : ''
    };
  }

  function savePushSubscription(sub) {
    if (!state.supabase.url || !state.supabase.key) return Promise.reject(new Error('no-server'));
    var keys = subKeys(sub);
    return sbRequest('/rest/v1/office_push_subscriptions?on_conflict=endpoint', {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: {
        endpoint: sub.endpoint,
        p256dh: keys.p256dh,
        auth: keys.auth,
        user_agent: (navigator.userAgent || '').slice(0, 400)
      }
    });
  }

  function deletePushSubscription(endpoint) {
    if (!state.supabase.url || !state.supabase.key || !endpoint) return Promise.resolve();
    return sbRequest('/rest/v1/office_push_subscriptions?endpoint=eq.' + encodeURIComponent(endpoint), {
      method: 'DELETE'
    }).catch(function () { /* 기기 쪽 구독 해지는 이미 끝났습니다 */ });
  }

  /* 앱을 새로 열었을 때 이미 만든 구독을 서버에 다시 맞춰 둡니다. */
  function syncPushSubscription() {
    if (!pushSupported() || PUSH.synced || Notification.permission !== 'granted') return;
    if (!state.supabase.url || !state.supabase.key) return;
    PUSH.synced = true;
    pushRegistration().then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (!sub) { PUSH.sub = null; return; }
      PUSH.sub = sub;
      return savePushSubscription(sub).then(function () {
        PUSH.synced = true;
        if (PUSH.opened) renderPushPanel();
      }, function () { PUSH.synced = false; });
    }).catch(function () { PUSH.synced = false; });
  }

  function permState() {
    return ('Notification' in window) ? Notification.permission : 'unsupported';
  }

  /* 구형 콜백 방식·신형 Promise 방식·예외를 모두 받아 한 번만 결과를 냅니다. */
  function requestNotifyPermission() {
    return new Promise(function (resolve) {
      var done = false;
      function finish(p) {
        if (done) return;
        done = true;
        resolve(p || permState());
      }
      var ret;
      try {
        ret = Notification.requestPermission(function (p) { finish(p); });
      } catch (e) {
        finish(permState());
        return;
      }
      if (ret && typeof ret.then === 'function') ret.then(finish, function () { finish(); });
      /* 안드로이드에서 권한 창이 응답 없이 사라지는 경우에도 12초 뒤엔 멈춥니다. */
      setTimeout(function () { finish(); }, 12000);
    });
  }

  function pushHelpLines(perm, hasSub, connected, lastError) {
    if (perm === 'unsupported') return ['이 브라우저는 웹 알림을 지원하지 않아요. 크롬 앱에서 이 주소를 열어 주세요.'];
    if (perm === 'denied') return [
      '폰에서 이 앱의 알림이 막혀 있어요. 아래 순서대로 한 번만 풀어 주세요.',
      '① 홈 화면의 「쭈대표 오피스」 아이콘을 길게 누르기 → 앱 정보 → 알림 → ‘허용’',
      '② 크롬에서 열었다면 주소창 왼쪽 자물쇠 → 알림 → 허용',
      '③ 돌아와서 [알림 허용하고 켜기]를 다시 누르기'
    ];
    if (lastError && /AbortError|InvalidStateError|NotSupportedError/.test(lastError)) return [
      '폰의 푸시 알림 서비스가 막힌 상태예요(오류: ' + lastError + ').',
      '① 앱을 완전히 종료했다가 다시 열기',
      '② 크롬에서 「jju-ecommerce.github.io/jju-office」를 직접 열어 한 번 더 시도',
      '③ 그래도 안 되면 Chrome 앱 정보 → 알림 → ‘허용’ 확인'
    ];
    if (lastError && /권한|cancel|denied/i.test(lastError)) return ['알림 권한이 허용되지 않았어요. [알림 허용하고 켜기]를 다시 눌러 ‘허용’을 선택해 주세요.'];
    if (lastError && /서버 저장/.test(lastError)) return ['이 기기 알림은 켜졌지만 서버 등록이 실패했어요. AI 연결을 확인하고 다시 눌러 주세요.'];
    if (perm === 'granted' && !hasSub) return ['알림 권한은 허용됐는데 이 기기 등록이 아직이에요. [알림 허용하고 켜기]를 눌러 주세요.'];
    if (hasSub && !connected) return ['이 기기 알림은 켜졌어요. AI 연결을 하면 서버에도 자동 등록되어 다른 비서 글도 받습니다.'];
    if (hasSub) return ['알림이 켜져 있어요. 새 글이 올라오면 앱을 닫아 두어도 폰 상단에 뜹니다.'];
    return ['[알림 허용하고 켜기]를 누르면 폰에 권한 창이 뜹니다. 한 번만 허용해 주세요.'];
  }

  function renderPushPanel() {
    if (!el.pushModal || !el.pushStatus) return;
    var perm = permState();
    var supported = pushSupported();
    var connected = !!(state.supabase.url && state.supabase.key);
    var swOn = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
    var hasSub = !!PUSH.sub;
    var saved = !!(hasSub && PUSH.synced);

    var rows = [
      ['알림 권한', perm === 'granted' ? '허용됨' : (perm === 'denied' ? '차단됨' : (perm === 'default' ? '아직 묻지 않음' : '지원 안 함')), perm === 'granted' ? 'ok' : (perm === 'denied' ? 'bad' : '')],
      ['푸시 지원', supported ? '지원' : '지원 안 함', supported ? 'ok' : 'bad'],
      ['서비스워커', swOn ? '동작 중' : '준비 중', swOn ? 'ok' : ''],
      ['AI 서버', connected ? '연결됨' : '연결 안 됨', connected ? 'ok' : ''],
      ['이 기기 등록', saved ? '완료 · 서버 저장' : (hasSub ? '기기에만 저장' : '아직'), saved ? 'ok' : '']
    ];
    if (PUSH.lastError) rows.push(['최근 오류', PUSH.lastError, 'bad']);
    rows.push(['앱 버전', APP_VERSION, '']);

    el.pushStatus.innerHTML = '';
    rows.forEach(function (r) {
      var li = document.createElement('li');
      var k = document.createElement('span');
      k.className = 'ps-k';
      k.textContent = r[0];
      var v = document.createElement('b');
      v.className = 'ps-v' + (r[2] ? ' ' + r[2] : '');
      v.textContent = r[1];
      li.appendChild(k);
      li.appendChild(v);
      el.pushStatus.appendChild(li);
    });

    if (el.pushHelp) {
      el.pushHelp.innerHTML = '';
      pushHelpLines(perm, hasSub, connected, PUSH.lastError).forEach(function (line) {
        var p = document.createElement('p');
        p.textContent = line;
        el.pushHelp.appendChild(p);
      });
    }

    if (el.pushMain) {
      var on = (perm === 'granted' && hasSub);
      el.pushMain.textContent = on ? '알림 끄기' : '알림 허용하고 켜기';
      el.pushMain.classList.toggle('primary', !on);
      el.pushMain.classList.toggle('ghost', on);
    }
  }

  function openPushPanel() {
    if (!el.pushModal) return;
    PUSH.opened = true;
    el.pushModal.hidden = false;
    renderPushPanel();
  }

  function closePushPanel() {
    if (!el.pushModal) return;
    PUSH.opened = false;
    el.pushModal.hidden = true;
  }

  /* 서비스워커·캐시를 모두 지우고 새로 받아 옵니다(구버전이 물려 있을 때 복구용). */
  function hardRefresh() {
    toast('최신 버전으로 새로 고치는 중이에요…', 6000);
    var jobs = [];
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        jobs.push(navigator.serviceWorker.getRegistrations().then(function (regs) {
          return Promise.all(regs.map(function (reg) { return reg.unregister(); }));
        }));
      }
    } catch (e) {}
    try {
      if (window.caches && caches.keys) {
        jobs.push(caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) { return caches.delete(k); }));
        }));
      }
    } catch (e) {}
    Promise.all(jobs).catch(function () {}).then(function () { location.reload(); });
  }

  function enablePush() {
    if (PUSH.busy) return Promise.resolve();
    PUSH.busy = true;
    PUSH.lastError = '';
    renderPushBtn('wait');
    renderPushPanel();
    /* 어떤 경우에도 버튼이 잠긴 채로 남지 않도록 20초 뒤 자동 해제합니다. */
    var unlock = setTimeout(function () { PUSH.busy = false; }, 20000);
    return requestNotifyPermission().then(function (perm) {
      if (perm !== 'granted') {
        PUSH.lastError = '권한 ' + perm;
        renderPushBtn(perm === 'denied' ? 'denied' : 'off');
        toast(perm === 'denied' ? '폰 설정에서 알림을 허용해야 켤 수 있어요' : '알림 허용이 취소됐어요');
        return null;
      }
      return pushRegistration().then(function (reg) {
        return reg.pushManager.getSubscription().then(function (existing) {
          if (existing) return existing;
          return reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
          });
        });
      }).then(function (sub) {
        PUSH.sub = sub;
        renderPushBtn('on');
        toast('알림을 켰어요 · 기기 등록 중…');
        return savePushSubscription(sub).then(function () {
          PUSH.synced = true;
          PUSH.lastError = '';
          toast('알림을 켰어요 · 새 글이 오면 폰 상단에 뜹니다');
        }, function (e) {
          PUSH.synced = false;
          PUSH.lastError = '서버 저장 실패 ' + ((e && (e.status || e.name)) || '');
          toast('이 기기에서는 켰어요 · AI 연결을 확인해 주세요');
        });
      });
    }).catch(function (e) {
      var name = (e && e.name) || '';
      PUSH.lastError = name || (e && e.message) || '알 수 없는 오류';
      if (name === 'NotAllowedError') {
        renderPushBtn(permState() === 'denied' ? 'denied' : 'off');
        toast('알림 허용이 막혀 있어요 · 앱 정보 → 알림에서 허용해 주세요');
      } else if (name === 'AbortError' || name === 'NotSupportedError' || name === 'InvalidStateError') {
        renderPushBtn('off');
        toast('폰 알림 서비스가 막혀 있어요 · 크롬에서 한 번 열어 시도해 주세요');
      } else if (name === 'no-server') {
        renderPushBtn('off');
        toast('AI 연결을 하면 서버에도 등록돼요');
      } else {
        renderPushBtn('off');
        toast('알림 설정에 실패했어요 · 잠시 후 다시 시도해 주세요');
      }
    }).then(function () {
      clearTimeout(unlock);
      PUSH.busy = false;
      renderPushPanel();
    });
  }

  function disablePush() {
    if (PUSH.busy) return Promise.resolve();
    PUSH.busy = true;
    PUSH.lastError = '';
    renderPushBtn('wait');
    renderPushPanel();
    return pushRegistration().then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (!sub) { PUSH.sub = null; PUSH.synced = false; renderPushBtn('off'); return null; }
      var ep = sub.endpoint;
      PUSH.sub = null;
      return sub.unsubscribe().then(function () {
        return deletePushSubscription(ep);
      }).then(function () {
        renderPushBtn('off');
        toast('알림을 껐어요');
      });
    }).catch(function (e) {
      PUSH.lastError = '해제 실패 ' + ((e && e.name) || '');
      renderPushBtn('off');
      toast('알림을 끄지 못했어요 · 잠시 후 다시 시도해 주세요');
    }).then(function () {
      PUSH.busy = false;
      renderPushPanel();
    });
  }

  /* 종 버튼: 어떤 상태에서도 첫 줄에서 즉시 반응하고, 설정 창을 띄워 원인을 보여 줍니다. */
  function togglePush() {
    toast('알림 설정을 확인하고 있어요…', 3200);
    openPushPanel();
    if (PUSH.busy) return;
    var perm = permState();
    if (!pushSupported() || perm === 'denied') return;
    if (perm === 'granted' && PUSH.sub) return;
    enablePush();
  }

  /* index.html의 종 버튼(onclick)에서 부릅니다. */
  window.JJU_PUSH = togglePush;

  /* ---------------- 📂 작업물(자료실) ---------------- */
  /* 정적 기본 목록 — app.js에 들어 있어 서버가 없어도 즉시 뜼니다.
     file = 이 저장소 안 파일(앱에서 미리보기·다운로드), url = 바깥 링크(새 탭). */
  var DL_CATS = ['all', 'ebook', 'video', 'image', 'doc', 'util'];
  var DL_KIND = {
    web:   { label: 'WEB',   ico: '🔗' },
    pdf:   { label: 'PDF',   ico: '📕' },
    pptx:  { label: 'PPTX',  ico: '📊' },
    video: { label: 'MP4',   ico: '🎬' },
    image: { label: 'PNG',   ico: '🖼️' },
    csv:   { label: 'CSV',   ico: '🧮' },
    md:    { label: 'MD',    ico: '📝' },
    xlsx:  { label: 'XLSX',  ico: '📗' },
    sheet: { label: 'SHEET', ico: '📈' },
    doc:   { label: 'DOC',   ico: '📄' },
    sql:   { label: 'SQL',   ico: '🗄️' },
    app:   { label: 'APP',   ico: '📱' }
  };

  var DL_SEED = [
    /* 전자책 */
    { id: 'ebook-free-web', cat: 'ebook', kind: 'web',
      title: '무료 지침서 웹페이지 · 4050 인생 2막',
      desc: '중년 셀러 첫시작 지침서 무료 배포판 — 브라우저에서 바로 읽기',
      url: 'https://jju-ecommerce.github.io/', tags: ['무료', '지침서', '퍼널', '랜딩'], date: '2026-11-23' },
    { id: 'ebook-free-mobile', cat: 'ebook', kind: 'pdf',
      title: '무료 지침서 모바일 PDF',
      desc: '폰 화면에 맞춘 무료 지침서 PDF',
      url: 'https://drive.google.com/file/d/167v6ieCETbFTs1pqgTeuYcKuFcqBJEqf/view', tags: ['무료', 'PDF', '모바일'], date: '2026-11-15', approx: true },
    { id: 'ebook-free-pc', cat: 'ebook', kind: 'pdf',
      title: '무료 지침서 PC PDF',
      desc: 'PC에서 읽기 좋은 무료 지침서 PDF',
      url: 'https://drive.google.com/file/d/1sk5aZe6nuBDZnulNpVGJ4jKRed3uX5fX/view', tags: ['무료', 'PDF', 'PC'], date: '2026-11-15', approx: true },
    { id: 'ebook-free-pptx', cat: 'ebook', kind: 'pptx',
      title: '무료 지침서 슬라이드북 PPTX',
      desc: '무료 배포용 슬라이드북(구글 슬라이드)',
      url: 'https://docs.google.com/presentation/d/1mACG4qkkkACxO0NQrnKl0qV3Re25AHvr/edit', tags: ['무료', 'PPTX', '슬라이드'], date: '2026-11-15' },
    { id: 'ebook-paid1-pc', cat: 'ebook', kind: 'pdf',
      title: '유료 1호 PC PDF',
      desc: '4050 이커머스, 이 한 권으로 끝낸다 — PC용',
      url: 'https://drive.google.com/file/d/1EikOUAdiUcj5Uw4syGhuGlLImTgFYXd0/view', tags: ['유료', '1호', 'PDF', 'PC'], date: '2026-11-18', approx: true, locked: true },
    { id: 'ebook-paid1-mobile', cat: 'ebook', kind: 'pdf',
      title: '유료 1호 모바일 PDF',
      desc: '4050 이커머스, 이 한 권으로 끝낸다 — 모바일용',
      url: 'https://drive.google.com/file/d/1nsXA93xxA0uqfEVlwnpJRiCret-LljdW/view', tags: ['유료', '1호', 'PDF', '모바일'], date: '2026-11-18', approx: true, locked: true },
    { id: 'ebook-paid1-manual', cat: 'ebook', kind: 'pdf',
      title: '유료 1호 부록 · 상품등록 매뉴얼',
      desc: '1호 구매자 배포용 상품등록 실습 매뉴얼',
      url: 'https://drive.google.com/file/d/1AA7BIV9NdiVvm-b1Pn7Y6XKv08NyyMlP/view', tags: ['유료', '1호', '부록', '매뉴얼'], date: '2026-11-18', approx: true, locked: true },
    { id: 'ebook-paid2-mobile', cat: 'ebook', kind: 'pdf',
      title: '유료 2호 모바일 PDF · 도매꾹 공급사 실전편',
      desc: '다품목 1인 셀러 실무 — 모바일용',
      url: 'https://drive.google.com/file/d/1aSV3KJtzKSrnQvci1XGOLd7PRYWiQceS/view', tags: ['유료', '2호', 'PDF', '모바일'], date: '2026-11-18', approx: true, locked: true },
    { id: 'ebook-paid2-pc', cat: 'ebook', kind: 'pdf',
      title: '유료 2호 PC PDF · 도매꾹 공급사 실전편',
      desc: '다품목 1인 셀러 실무 — PC용',
      url: 'https://drive.google.com/file/d/1IfcM0RpsaH1GWZ8faG9NMC75yRr8pFSj/view', tags: ['유료', '2호', 'PDF', 'PC'], date: '2026-11-18', approx: true, locked: true },

    /* 영상 */
    { id: 'video-intro', cat: 'video', kind: 'video',
      title: '소개 모션그래픽 16:9',
      desc: '오피스·유튜브 인트로용 모션그래픽 (16:9, MP4)',
      file: 'assets/jju-intro-motion-16x9.mp4', size: '9.7MB', tags: ['인트로', '모션그래픽', '유튜브'], date: '2026-11-27' },

    /* 이미지 */
    { id: 'img-jju-logo', cat: 'image', kind: 'image',
      title: '쭈대표 이커머스 투명 로고',
      desc: '배경 투명 PNG — 썸네일·상세·배너 공통 사용',
      file: 'assets/jju-ecom-logo-transparent.png', size: '641KB', tags: ['로고', '브랜드', '투명PNG'], date: '2026-11-27' },
    { id: 'img-daliva-logo', cat: 'image', kind: 'image',
      title: '달리바 투명 로고',
      desc: '달리바 상품 상세·배너용 투명 로고(드라이브)',
      url: 'https://drive.google.com/file/d/1mEkp63OpiM14JIsfKcOIG45vussrhUKC/view', tags: ['로고', '달리바', '브랜드'], date: '2026-11-25', approx: true, locked: true },
    { id: 'img-jnt-logo', cat: 'image', kind: 'image',
      title: 'JNT 인터내셔날 로고 시안 · 럭셔리 모노',
      desc: '제이엔티인터내셔날 로고안 2차 3건 중 주요안',
      file: 'assets/jnt-logo-luxury-mono.png', size: '916KB', tags: ['로고', 'JNT', '시안'], date: '2026-11-25' },

    /* 문서/표 */
    { id: 'doc-sourcing-sheet', cat: 'doc', kind: 'sheet',
      title: '제이엔티 일일 쿠팡 소싱 보고서',
      desc: '일일 소싱 행·도착원가·판매가·경쟁가 보고 시트',
      url: 'https://docs.google.com/spreadsheets/d/1-LRGzoWqtzTeOxkBg0l5F4CoRGdBN_eiECJ73a5_Tuk/edit', tags: ['시트', '소싱', '쿠팡'], date: '2026-11-26', approx: true, locked: true },
    { id: 'doc-script-sheet', cat: 'doc', kind: 'sheet',
      title: '스레드·유튜브 대본 통합 시트',
      desc: '스레드_3채널_바이럴_마케팅_원고 + [유튜브_대본] 탭',
      url: 'https://docs.google.com/spreadsheets/d/1KtpmojsNcgc8XKS03RVwJzrX6C151Rb9eTBhF4O3cJI/edit', tags: ['시트', '스레드', '유튜브', '대본'], date: '2026-11-26', approx: true, locked: true },
    { id: 'doc-naver-blog', cat: 'doc', kind: 'doc',
      title: '도매에빠지다 네이버 블로그 홍보글',
      desc: '제목·본문·해시태그 11개 — 11/25 작성분',
      url: 'https://docs.google.com/document/d/19HrjuWHFoHHVeRtMvzctYeWwEpwzN1Vo_9AzTn0Xcfg/edit', tags: ['블로그', '원고', '도매에빠지다'], date: '2026-11-25', locked: true },
    { id: 'doc-roas-csv', cat: 'doc', kind: 'csv',
      title: '판매가·원가별 396행 손익분기 ROAS 표',
      desc: '물류비·판매가·도착원가 → 개당 공헌이익·손익분기 ROAS·목표 ROAS',
      file: 'assets/coupang-breakeven-roas-396.csv', size: '13KB', tags: ['ROAS', '손익분기', '쿠팡광고', 'CSV'], date: '2026-11-27' },
    { id: 'doc-ads-research', cat: 'doc', kind: 'md',
      title: '쿠팡 광고 관리 비법 리서치 보고서',
      desc: '공식 문서·실무 블로그·유튜브 전수 리서치 — 표기 구분 포함',
      file: 'assets/coupang-ads-playbook-2026-11-26.md', size: '30KB', tags: ['쿠팡광고', '리서치', '유튜브'], date: '2026-11-26' },
    { id: 'doc-domeggook-xlsx', cat: 'doc', kind: 'xlsx',
      title: '도매꾹 베스트100 생활잡화·문구 분석 (사진 포함)',
      desc: '베스트100 상품·가격·이미지 정리 엑셀',
      file: 'assets/domeggook-best100-2026-11-25.xlsx', size: '477KB', tags: ['도매꾹', '소싱', '엑셀', '베스트100'], date: '2026-11-25' },
    { id: 'doc-weekly-youtube', cat: 'doc', kind: 'md',
      title: '주간 유튜브 추천 3선 대본 (11/23)',
      desc: '월요일 08:30 루틴 — 주제 3선과 전체 대본·큐시트',
      file: 'assets/weekly-youtube-3picks-2026-11-23.md', size: '49KB', tags: ['유튜브', '대본', '주간루틴'], date: '2026-11-23' },

    /* 유튜브 대본 11~14회 — [유튜브_대본] 시트 13~16행 (v52 추가)
       제목·행·작성자는 2026-12-01 대회의실 보고(하루 팀장 16:51 · 주드 총괄이사 16:51)에서
       확인한 값이고, 링크는 위 '스레드·유튜브 대본 통합 시트'와 같은 검증된 시트 주소입니다. */
    { id: 'doc-yt-11', cat: 'doc', kind: 'sheet',
      title: '유튜브 [11회] 1688 최저가 보고 마진 다 깎이는 이유',
      desc: '유튜브_대본 13행 · 옵션 단가·부피무게·통관 체크 3가지 (하루 팀장 작성, 약 9분 30초)',
      url: 'https://docs.google.com/spreadsheets/d/1KtpmojsNcgc8XKS03RVwJzrX6C151Rb9eTBhF4O3cJI/edit', tags: ['유튜브', '대본', '11회', '1688', '통관'], date: '2026-11-30', locked: true },
    { id: 'doc-yt-12', cat: 'doc', kind: 'sheet',
      title: '유튜브 [12회] 쿠팡 주문이행 90점 아래면 전 상품 노출 정지',
      desc: '유튜브_대본 14행 · 11/26 바뀐 기준(평가 7일→14일, 경고 85→90점)과 1인 셀러 출고 루틴 (하루 팀장 작성)',
      url: 'https://docs.google.com/spreadsheets/d/1KtpmojsNcgc8XKS03RVwJzrX6C151Rb9eTBhF4O3cJI/edit', tags: ['유튜브', '대본', '12회', '쿠팡', '주문이행'], date: '2026-11-30', locked: true },
    { id: 'doc-yt-13', cat: 'doc', kind: 'sheet',
      title: '유튜브 [13회] 매출은 있는데 세금 낼 때 막막한 이유',
      desc: '유튜브_대본 15행 · 매출의 10%는 부가세 — 세금 통장 따로 떼두는 습관 (하루 팀장 작성, 약 9분)',
      url: 'https://docs.google.com/spreadsheets/d/1KtpmojsNcgc8XKS03RVwJzrX6C151Rb9eTBhF4O3cJI/edit', tags: ['유튜브', '대본', '13회', '세금', '부가세'], date: '2026-11-30', locked: true },
    { id: 'doc-yt-14', cat: 'doc', kind: 'sheet',
      title: '유튜브 [14회] AI로 1688 소싱, 어디까지 될까?',
      desc: '유튜브_대본 16행 · 다온 과장 작성 — AI 직원 4명 굴려본 현실 후기 (12/1 등록)',
      url: 'https://docs.google.com/spreadsheets/d/1KtpmojsNcgc8XKS03RVwJzrX6C151Rb9eTBhF4O3cJI/edit', tags: ['유튜브', '대본', '14회', 'AI소싱', '1688'], date: '2026-12-01', locked: true },

    /* 유틸리티 */
    { id: 'util-office-app', cat: 'util', kind: 'app',
      title: '쭈대표 AI 오피스 웹앱',
      desc: '지금 보고 있는 오피스 — 대회의실·할 일·대시보드',
      url: 'https://jju-ecommerce.github.io/jju-office/', tags: ['오피스', '앱', 'PWA'], date: '2026-11-27' },
    { id: 'util-yt-channel', cat: 'util', kind: 'web',
      title: '유튜브 채널 · 쭈대표의 이커머스',
      desc: '@JJU_E-Commerce 바로가기',
      url: 'https://www.youtube.com/@JJU_E-Commerce', tags: ['유튜브', '채널'], date: '2026-11-19', approx: true },
    { id: 'util-schema-sql', cat: 'util', kind: 'sql',
      title: '오피스 AI 서버 스키마 SQL',
      desc: 'Supabase SQL Editor에 붙여 넣을 테이블·정책 >',
      file: 'supabase-office-schema.sql', size: '3KB', tags: ['Supabase', '스키마', '설치'], date: '2026-11-27' }
  ];

  var DL = {
    cat: 'all', sort: 'new', q: '',
    items: DL_SEED.slice(),
    source: 'static', sourceLabel: '정적 목록',
    loading: false, pulled: false, opened: null, seq: 0
  };

  /* v53 — 자료실 항목별 삭제.
     지운 자료의 id 를 이 기기(localStorage)에 영구로 남겨, 새로고침·재접속해도 다시 뜨지 않게 합니다.
     (정적 목록은 app.js 안에 있어서 서버에서 지울 수 없습니다 · DB office_deliverables 행은 DELETE 도 함께 보냅니다) */
  var DL_HIDE_KEY = 'jju_office_hidden_deliverables_v1';
  var DL_HIDDEN = {};

  function dlLoadHidden() {
    DL_HIDDEN = {};
    try {
      var raw = localStorage.getItem(DL_HIDE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) {
        arr.forEach(function (id) { if (id) DL_HIDDEN[String(id)] = 1; });
      }
    } catch (e) { DL_HIDDEN = {}; }
    return DL_HIDDEN;
  }

  function dlSaveHidden() {
    try { localStorage.setItem(DL_HIDE_KEY, JSON.stringify(Object.keys(DL_HIDDEN))); } catch (e) { /* ignore */ }
  }

  function dlIsHidden(it) { return !!(it && DL_HIDDEN[String(it.id)]); }

  function dlVisible(list) {
    return (Array.isArray(list) ? list : []).filter(function (it) { return !dlIsHidden(it); });
  }

  function dlKind(k) { return DL_KIND[k] || { label: String(k || '').toUpperCase(), ico: '📎' }; }

  function dlHref(it) { return (it && (it.file || it.url)) || '#'; }

  function dlIsFile(it) { return !!(it && it.file); }

  function dlStamp(it) {
    var d = String((it && it.date) || '');
    var md = d.length >= 10 ? d.slice(5, 10) : d;
    return (it && it.approx ? '≈ ' : '') + (md ? md.replace('-', '/') : '—');
  }

  function dlByNew(a, b) {
    var da = String(a.date || ''), db = String(b.date || '');
    if (da !== db) return da < db ? 1 : -1;
    return String(a.title).localeCompare(String(b.title), 'ko');
  }

  function dlByName(a, b) { return String(a.title).localeCompare(String(b.title), 'ko'); }

  function dlCounts() {
    var c = { all: 0, ebook: 0, video: 0, image: 0, doc: 0, util: 0 };
    DL.items.forEach(function (it) {
      c.all += 1;
      if (c[it.cat] !== undefined) c[it.cat] += 1;
    });
    return c;
  }

  function dlFiltered() {
    var q = String(DL.q || '').trim().toLowerCase();
    var list = DL.items.filter(function (it) {
      if (DL.cat !== 'all' && it.cat !== DL.cat) return false;
      if (!q) return true;
      var hay = [it.title, it.desc, it.kind, dlKind(it.kind).label, (it.tags || []).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    return list.sort(DL.sort === 'name' ? dlByName : dlByNew);
  }

  function dlSetNum(el2, n) { if (el2) el2.textContent = String(n); }

  function renderDeliverables() {
    var grid = el.dlGrid;
    if (!grid) return;
    var c = dlCounts();
    var list = dlFiltered();
    var fileN = DL.items.filter(dlIsFile).length;
    var catN = DL_CATS.filter(function (k) { return k !== 'all' && c[k] > 0; }).length;

    dlSetNum(el.dlStatAll, c.all);
    dlSetNum(el.dlStatCat, catN);
    dlSetNum(el.dlStatFile, fileN);
    dlSetNum(el.dlCatAll, c.all);
    dlSetNum(el.dlCatEbook, c.ebook);
    dlSetNum(el.dlCatVideo, c.video);
    dlSetNum(el.dlCatImage, c.image);
    dlSetNum(el.dlCatDoc, c.doc);
    dlSetNum(el.dlCatUtil, c.util);
    dlSetNum(el.dlMenuBadge, c.all);
    if (el.dlCount) el.dlCount.textContent = list.length + '개';
    if (el.dlEmpty) el.dlEmpty.hidden = list.length > 0;

    if (el.dlCats) {
      el.dlCats.querySelectorAll('button[data-cat]').forEach(function (b) {
        var on = b.dataset.cat === DL.cat;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    if (el.dlSort) {
      el.dlSort.querySelectorAll('button[data-sort]').forEach(function (b) {
        var on = b.dataset.sort === DL.sort;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    if (el.dlSourceChip) {
      el.dlSourceChip.textContent = DL.sourceLabel;
      el.dlSourceChip.className = 'chip ' + (DL.source === 'server' ? 'chip-ok' : 'chip-soft');
    }

    grid.innerHTML = '';
    list.forEach(function (it) { grid.appendChild(dlCard(it)); });
  }

  function dlCard(it) {
    var li = document.createElement('li');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dl-card';
    btn.setAttribute('data-dl-id', it.id);
    btn.setAttribute('aria-label', it.title + ' — 미리보기 열기');

    var thumb = document.createElement('span');
    thumb.className = 'dl-thumb' + (it.kind === 'video' ? ' dl-thumb-dark' : '');
    if (it.kind === 'image' && it.file) {
      var im = document.createElement('img');
      im.src = it.file;
      im.alt = '';
      im.loading = 'lazy';
      im.decoding = 'async';
      thumb.appendChild(im);
    } else {
      thumb.textContent = dlKind(it.kind).ico;
    }

    var body = document.createElement('span');
    body.className = 'dl-body';

    var h = document.createElement('span');
    h.className = 'dl-title';
    h.textContent = it.title;
    body.appendChild(h);

    if (it.desc) {
      var d = document.createElement('span');
      d.className = 'dl-desc';
      d.textContent = it.desc;
      body.appendChild(d);
    }

    var foot = document.createElement('span');
    foot.className = 'dl-foot';
    var k = document.createElement('span');
    k.className = 'dl-kind';
    k.textContent = dlKind(it.kind).label;
    foot.appendChild(k);
    if (it.size) {
      var s = document.createElement('span');
      s.className = 'dl-kind';
      s.textContent = it.size;
      foot.appendChild(s);
    }
    if (it.locked) {
      var lk = document.createElement('span');
      lk.className = 'dl-lock';
      lk.textContent = '🔒 공유 제한';
      lk.title = '익명 접속에서는 Google 로그인이 필요합니다';
      foot.appendChild(lk);
    }
    if (it.server) {
      var sv = document.createElement('span');
      sv.className = 'dl-srv';
      sv.textContent = '서버';
      foot.appendChild(sv);
    }
    var st = document.createElement('span');
    st.className = 'dl-stamp';
    st.textContent = dlStamp(it);
    foot.appendChild(st);

    body.appendChild(foot);
    btn.appendChild(thumb);
    btn.appendChild(body);

    /* v53 — 항목별 삭제 버튼(카드 오른쪽 위). 카드(button) 안에 넣을 수 없어 옆에 얹습니다. */
    li.className = 'dl-cell';
    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'dl-del';
    del.setAttribute('data-dl-del', it.id);
    del.setAttribute('aria-label', it.title + ' 삭제');
    del.title = '자료실에서 삭제';
    del.innerHTML = '<span aria-hidden="true">🗑️</span><span class="dl-del-txt">삭제</span>';

    li.appendChild(btn);
    li.appendChild(del);
    return li;
  }

  /* 두 번 눌러 확인 — 첫 누름이면 '정말 삭제?'로 바뀌고 4초 뒤 원래대로 돌아갑니다. */
  function armDelete(btn, label, run) {
    if (!btn) return;
    if (btn.getAttribute('data-armed') === '1') {
      if (btn._armTimer) { clearTimeout(btn._armTimer); btn._armTimer = null; }
      btn.removeAttribute('data-armed');
      run();
      return;
    }
    btn.setAttribute('data-armed', '1');
    var txt = btn.querySelector('.dl-del-txt') || btn.querySelector('.apv-del-txt');
    if (txt) txt.textContent = '정말 삭제?';
    btn.setAttribute('aria-label', label + ' — 한 번 더 누르면 지웁니다');
    if (btn._armTimer) clearTimeout(btn._armTimer);
    btn._armTimer = setTimeout(function () {
      btn._armTimer = null;
      if (!btn.isConnected) return;
      btn.removeAttribute('data-armed');
      if (txt) txt.textContent = '삭제';
      btn.setAttribute('aria-label', label + ' 삭제');
    }, 4000);
  }

  /* 자료실 항목 삭제 — 이 기기 숨김 ID 로 영구 기록하고, 서버(office_deliverables) 항목이면 DELETE 도 보냅니다.
     테이블이 없거나(404) 오프라인이면 로컬 숨김만 남깁니다. */
  function removeDeliverable(it) {
    if (!it) return;
    var id = String(it.id);
    var raw = (it.server && id.indexOf('sb-') === 0) ? id.slice(3) : '';

    function hideLocal() {
      DL_HIDDEN[id] = 1;
      dlSaveHidden();
      DL.items = DL.items.filter(function (x) { return String(x.id) !== id; });
      if (DL.opened && String(DL.opened.id) === id) closeDeliverable();
      renderDeliverables();
    }

    if (!raw || !SB.connected) {
      hideLocal();
      toast(raw ? '자료실에서 삭제했어요 · 이 기기에만' : '자료실에서 삭제했어요 · 새로고침해도 다시 뜨지 않습니다', 3000);
      return;
    }

    sbRequest('/rest/v1/office_deliverables?id=eq.' + encodeURIComponent(raw), { method: 'DELETE' })
      .then(function () {
        hideLocal();
        toast('자료실에서 삭제했어요 · 서버에서도 지웠습니다', 3000);
      })
      .catch(function (e) {
        if (e && e.status === 404) {
          hideLocal();
          toast('자료실에서 삭제했어요 · 이 기기에 남겨 다시 뜨지 않습니다', 3000);
          return;
        }
        toast('서버 삭제 실패 · 연결을 확인해 주세요', 3200);
      });
  }

  function setDlSource(kind, label) {
    DL.source = kind;
    DL.sourceLabel = label;
    if (el.dlSourceChip) {
      el.dlSourceChip.textContent = label;
      el.dlSourceChip.className = 'chip ' + (kind === 'server' ? 'chip-ok' : 'chip-soft');
    }
  }

  /* Supabase office_deliverables — 테이블이 없거나(404) 비어 있어도 정적 목록을 그대로 유지합니다. */
  function dlRowItem(r) {
    if (!r || typeof r !== 'object') return null;
    var id = String(r.id || r.slug || '').trim();
    var title = String(r.title || r.name || '').trim();
    if (!id || !title) return null;
    var cat = String(r.category || r.cat || 'util').toLowerCase();
    if (cat === 'all' || DL_CATS.indexOf(cat) === -1) cat = 'util';
    var file = String(r.file_path || r.file || '').trim();
    var url = String(r.url || r.link || '').trim();
    if (!file && !url) return null;
    var kind = String(r.kind || r.type || '').toLowerCase();
    if (!DL_KIND[kind]) {
      var guess = (file || url).split('?')[0].split('.').pop().toLowerCase();
      kind = DL_KIND[guess] ? guess : (file ? 'md' : 'web');
    }
    var tags = Array.isArray(r.tags) ? r.tags : String(r.tags || '').split(',');
    tags = tags.map(function (t) { return String(t || '').trim(); }).filter(Boolean).slice(0, 8);
    return {
      id: 'sb-' + id, cat: cat, kind: kind, title: title,
      desc: String(r.description || r.desc || ''),
      file: file, url: url, tags: tags,
      date: String(r.updated_at || r.created_at || '').slice(0, 10),
      size: String(r.size_label || r.size || ''),
      locked: !!r.locked, server: true
    };
  }

  function mergeDeliverables(rows) {
    var extra = [];
    (Array.isArray(rows) ? rows : []).forEach(function (r) {
      var it = dlRowItem(r);
      if (!it) return;
      if (DL_SEED.some(function (s) { return s.id === it.id; })) return;
      if (extra.some(function (s) { return s.id === it.id; })) return;
      extra.push(it);
    });
    DL.items = dlVisible(extra.length ? DL_SEED.concat(extra) : DL_SEED.slice());
    return extra.length;
  }

  function pullDeliverables() {
    if (!state.supabase.url || !state.supabase.key) {
      setDlSource('static', '정적 목록');
      return Promise.resolve(false);
    }
    if (DL.loading) return Promise.resolve(false);
    DL.loading = true;
    setDlSource('static', '서버 확인 중…');
    return sbRequest('/rest/v1/office_deliverables?select=*&order=updated_at.desc&limit=200')
      .then(function (rows) {
        DL.loading = false;
        var n = mergeDeliverables(rows);
        setDlSource(n ? 'server' : 'static', n ? ('서버 ' + n + '건 추가') : '정적 목록');
        renderDeliverables();
        return true;
      })
      .catch(function (e) {
        DL.loading = false;
        setDlSource('static', (e && e.status === 404) ? '정적 유지 · 테이블 없음' : '정적 유지 · 서버 응답 없음');
        return false;
      });
  }

  /* ---------- 미리보기 모달 ---------- */
  function openDeliverable(it) {
    if (!it || !el.dlModal) return;
    DL.opened = it;
    if (el.dlModalTitle) el.dlModalTitle.textContent = it.title;
    if (el.dlModalMeta) {
      var parts = [dlKind(it.kind).label];
      if (it.size) parts.push(it.size);
      parts.push(dlStamp(it));
      if ((it.tags || []).length) parts.push((it.tags || []).slice(0, 3).map(function (t) { return '#' + t; }).join(' '));
      el.dlModalMeta.textContent = parts.join(' · ');
    }
    var href = dlHref(it);
    if (el.dlOpenTab) el.dlOpenTab.href = href;
    if (el.dlDownload) {
      if (dlIsFile(it)) {
        el.dlDownload.hidden = false;
        el.dlDownload.href = it.file;
        el.dlDownload.setAttribute('download', it.file.split('/').pop());
      } else {
        el.dlDownload.hidden = true;
        el.dlDownload.removeAttribute('href');
      }
    }
    el.dlModal.hidden = false;
    renderDlPreview(it);
  }

  function closeDeliverable() {
    if (!el.dlModal) return;
    el.dlModal.hidden = true;
    DL.opened = null;
    DL.seq += 1;
    if (el.dlPreview) el.dlPreview.innerHTML = '';
  }

  function dlPreviewNote(html) {
    if (!el.dlPreview) return;
    el.dlPreview.innerHTML = '<p class="dl-pv-note">' + html + '</p>';
  }

  function renderDlPreview(it) {
    if (!el.dlPreview) return;
    DL.seq += 1;
    var token = DL.seq;
    el.dlPreview.innerHTML = '';
    var kind = it.kind;

    if (!dlIsFile(it)) {
      dlPreviewNote(it.locked
        ? '🔒 <b>공유 제한 자료</b>입니다.<br>대표님 Google 계정으로 로그인된 브라우저에서 <b>[새 탭에서 열기]</b>를 누르면 바로 열립니다.'
        : '<b>' + dlEsc(dlKind(kind).label) + '</b> 링크입니다.<br><b>[새 탭에서 열기]</b>를 누르면 바로 열립니다.');
      return;
    }

    if (kind === 'image') {
      var im = document.createElement('img');
      im.className = 'dl-pv-img';
      im.src = it.file;
      im.alt = it.title;
      el.dlPreview.appendChild(im);
      return;
    }

    if (kind === 'video') {
      var v = document.createElement('video');
      v.controls = true;
      v.preload = 'metadata';
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.src = it.file;
      el.dlPreview.appendChild(v);
      return;
    }

    if (kind === 'xlsx') {
      dlPreviewNote('📗 엑셀 파일은 브라우저에서 미리보기를 지원하지 않습니다.<br><b>[다운로드]</b>로 받아서 열어 주세요.');
      return;
    }

    /* csv · md · sql · 그 밖의 텍스트 파일 */
    var loading = document.createElement('p');
    loading.className = 'dl-loading';
    loading.textContent = '불러오는 중…';
    el.dlPreview.appendChild(loading);

    fetch(it.file, { cache: 'no-store' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text();
    }).then(function (text) {
      if (token !== DL.seq) return;
      el.dlPreview.innerHTML = '';
      if (kind === 'csv') {
        el.dlPreview.appendChild(dlCsvTable(text));
      } else if (kind === 'md') {
        var md = document.createElement('div');
        md.className = 'dl-md';
        md.innerHTML = dlMarkdown(text);
        el.dlPreview.appendChild(md);
      } else {
        var pre = document.createElement('pre');
        pre.className = 'dl-md';
        pre.textContent = text;
        el.dlPreview.appendChild(pre);
      }
    }).catch(function (e) {
      if (token !== DL.seq) return;
      dlPreviewNote('본문을 불러오지 못했습니다 (' + dlEsc((e && e.message) || 'error') + ').<br><b>[다운로드]</b>로 받아서 확인해 주세요.');
    });
  }

  function dlEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function dlCsvRows(text) {
    var rows = [], row = [], cur = '', q = false, i = 0;
    var s = String(text || '').replace(/^\uFEFF/, '');
    while (i < s.length) {
      var c = s.charAt(i);
      if (q) {
        if (c === '"') {
          if (s.charAt(i + 1) === '"') { cur += '"'; i += 2; continue; }
          q = false; i += 1; continue;
        }
        cur += c; i += 1; continue;
      }
      if (c === '"') { q = true; i += 1; continue; }
      if (c === ',') { row.push(cur); cur = ''; i += 1; continue; }
      if (c === '\r') { i += 1; continue; }
      if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; i += 1; continue; }
      cur += c; i += 1;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (v) { return String(v).trim() !== ''; }); });
  }

  function dlCsvTable(text) {
    var rows = dlCsvRows(text);
    var wrap = document.createElement('div');
    wrap.className = 'dl-table-wrap';
    if (!rows.length) {
      var p = document.createElement('p');
      p.className = 'dl-pv-note';
      p.textContent = '표 내용을 읽지 못했습니다.';
      wrap.appendChild(p);
      return wrap;
    }
    var head = rows[0];
    var body = rows.slice(1);
    var limit = 60;
    var shown = body.slice(0, limit);
    var table = document.createElement('table');
    var thead = document.createElement('thead');
    var htr = document.createElement('tr');
    head.forEach(function (h) {
      var th = document.createElement('th');
      th.textContent = String(h).trim();
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);
    var tbody = document.createElement('tbody');
    shown.forEach(function (r) {
      var tr = document.createElement('tr');
      head.forEach(function (_, idx) {
        var td = document.createElement('td');
        td.textContent = String(r[idx] == null ? '' : r[idx]).trim();
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    if (body.length > limit) {
      var note = document.createElement('p');
      note.className = 'dl-pv-note';
      note.textContent = body.length.toLocaleString('ko-KR') + '행 중 ' + limit + '행만 보여 줍니다 · 전체는 다운로드';
      wrap.appendChild(note);
    }
    return wrap;
  }

  function dlMdInline(s) {
    return s
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  function dlMdRow(line) {
    var s = String(line).trim().replace(/^\|/, '').replace(/\|$/, '');
    var cells = [], cur = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '\\' && s.charAt(i + 1) === '|') { cur += '|'; i += 1; continue; }
      if (c === '|') { cells.push(cur.trim()); cur = ''; continue; }
      cur += c;
    }
    cells.push(cur.trim());
    return cells;
  }

  function dlMarkdown(src) {
    var lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
    var out = [], i = 0, list = null;
    function closeList() { if (list) { out.push('</' + list + '>'); list = null; } }
    while (i < lines.length) {
      var line = lines[i];

      if (/^\s*```/.test(line)) {
        closeList();
        var buf = [];
        i += 1;
        while (i < lines.length && !/^\s*```/.test(lines[i])) { buf.push(dlEsc(lines[i])); i += 1; }
        i += 1;
        out.push('<pre><code>' + buf.join('\n') + '</code></pre>');
        continue;
      }

      var h = line.match(/^(#{1,6})\s+(.*)$/);
      if (h) {
        closeList();
        var lv = Math.min(h[1].length, 4);
        out.push('<h' + lv + '>' + dlMdInline(dlEsc(h[2])) + '</h' + lv + '>');
        i += 1;
        continue;
      }

      if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { closeList(); out.push('<hr>'); i += 1; continue; }

      /* 표: | a | b | 다음 줄이 |---| 구분자 */
      if (line.indexOf('|') !== -1 && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|[-:\s|]*$/.test(lines[i + 1]) && lines[i + 1].indexOf('-') !== -1) {
        closeList();
        var headCells = dlMdRow(line);
        var tbl = ['<table><thead><tr>'];
        headCells.forEach(function (c) { tbl.push('<th>' + dlMdInline(dlEsc(c)) + '</th>'); });
        tbl.push('</tr></thead><tbody>');
        i += 2;
        while (i < lines.length && lines[i].indexOf('|') !== -1 && lines[i].trim()) {
          var cells = dlMdRow(lines[i]);
          tbl.push('<tr>');
          headCells.forEach(function (_, idx) { tbl.push('<td>' + dlMdInline(dlEsc(cells[idx] == null ? '' : cells[idx])) + '</td>'); });
          tbl.push('</tr>');
          i += 1;
        }
        tbl.push('</tbody></table>');
        out.push(tbl.join(''));
        continue;
      }

      var ul = line.match(/^\s*[-*+]\s+(.*)$/);
      var ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
      if (ul || ol) {
        var want = ul ? 'ul' : 'ol';
        if (list !== want) { closeList(); out.push('<' + want + '>'); list = want; }
        out.push('<li>' + dlMdInline(dlEsc((ul || ol)[1])) + '</li>');
        i += 1;
        continue;
      }

      if (/^\s*>\s?/.test(line)) {
        closeList();
        var q = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          q.push(dlMdInline(dlEsc(lines[i].replace(/^\s*>\s?/, ''))));
          i += 1;
        }
        out.push('<blockquote>' + q.join('<br>') + '</blockquote>');
        continue;
      }

      if (!line.trim()) { closeList(); i += 1; continue; }

      closeList();
      var para = [];
      while (i < lines.length && lines[i].trim() &&
             !/^(#{1,6}\s|\s*[-*+]\s|\s*\d+[.)]\s|\s*>|\s*```)/.test(lines[i]) &&
             !/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(lines[i]) &&
             lines[i].indexOf('|') === -1) {
        para.push(lines[i]);
        i += 1;
      }
      if (!para.length) { i += 1; continue; }
      out.push('<p>' + para.map(function (l) { return dlMdInline(dlEsc(l)); }).join('<br>') + '</p>');
    }
    closeList();
    return out.join('');
  }

  function copyDlLink() {
    var it = DL.opened;
    if (!it) return;
    var abs = dlHref(it);
    try { abs = new URL(dlHref(it), location.href).href; } catch (e) { /* keep relative */ }
    writeClipboard(abs).then(function (ok) {
      toast(ok ? '링크를 복사했어요' : '복사가 안 됐어요 · 주소를 길게 눌러 복사해 주세요');
    });
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(text, ms) {
    if (!el.toast) return;
    el.toast.textContent = text;
    el.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('show'); }, ms || 2600);
  }

  /* ---------------- modal ---------------- */
  function openModal() {
    el.sbUrl.value = state.supabase.url || '';
    el.sbKey.value = state.supabase.key || '';
    if (el.sbMember) el.sbMember.value = ME.id;
    if (el.meNote) el.meNote.textContent = pnameOf(ME.id);
    el.serverModal.hidden = false;
    if (SB.connected) {
      setServerState('ok');
    } else {
      setServerState('none');
    }
    setTimeout(function () { el.sbUrl.focus(); }, 60);
  }

  function closeModal() { el.serverModal.hidden = true; }

  function saveServer() {
    var url = (el.sbUrl.value || '').trim();
    var key = (el.sbKey.value || '').trim();
    if (!/^https?:\/\//.test(url) || !key) {
      setServerState('err', 'Project URL과 anon key를 모두 넣어 주세요');
      return;
    }
    state.supabase.url = url;
    state.supabase.key = key;
    save();
    el.serverStatus.classList.remove('ok', 'err');
    el.serverStatus.textContent = '연결 확인 중…';
    testConnection(url, key).then(function (r) {
      if (r.ok) {
        SB.connected = true;
        setServerState('ok');
        pullAll().catch(function () {});
        probePhotoColumn();
        startPolling();
        PUSH.synced = false;
        refreshPushState();
        syncPushSubscription();
        toast('AI 서버에 연결했어요');
        DL.pulled = false;
        setTimeout(closeModal, 600);
      } else {
        SB.connected = false;
        setServerState('err', r.msg);
      }
    });
  }

  function clearServer() {
    state.supabase.url = '';
    state.supabase.key = '';
    SB.connected = false;
    stopPolling();
    SB.primed = false;
    SB.cursor = '';
    save();
    el.sbUrl.value = '';
    el.sbKey.value = '';
    PHOTO.column = null;
    PHOTO.bucketOk = null;
    setPhotoDbNote();
    setServerState('none');
    toast('연결을 해제했어요 · 로컬 모드');
  }

  function testFromModal() {
    var url = (el.sbUrl.value || '').trim();
    var key = (el.sbKey.value || '').trim();
    if (!url || !key) { setServerState('err', 'Project URL과 anon key를 모두 넣어 주세요'); return; }
    el.serverStatus.classList.remove('ok', 'err');
    el.serverStatus.textContent = '연결 확인 중…';
    testConnection(url, key).then(function (r) {
      setServerState(r.ok ? 'ok' : 'err', r.ok ? '연결 성공 · 저장을 누르면 동기화가 시작됩니다' : r.msg);
    });
  }

  /* ---------------- PC 오피스 현황 패널 (v39) --------------
     PC(1024px 이상)에서만 보이는 왼쪽 패널을 채웁니다.
     폰(1023px 이하)에서는 CSS 로 숨겨지므로, 값만 미리 맞춰 두면 됩니다. */
  function pcOwnerLabel(id) {
    return id === 'boss' ? '대표' : (PEOPLE[id] ? PEOPLE[id].name : '');
  }

  function renderPcSide() {
    var side = document.getElementById('pcSide');
    if (!side) return;

    /* ① 4인방 — 캐릭터 그림은 정적이라 한 번만 그립니다. */
    var crewBox = document.getElementById('pcCrew');
    if (crewBox && !crewBox.getAttribute('data-filled')) {
      crewBox.setAttribute('data-filled', '1');
      CREW_IDS.forEach(function (id) {
        var p = PEOPLE[id];
        var li = document.createElement('li');
        li.setAttribute('data-pc-crew', id);
        li.setAttribute('role', 'button');
        li.setAttribute('tabindex', '0');
        li.setAttribute('aria-label', pname(p) + ' — 오피스 맵 열기');
        var av = document.createElement('span');
        av.className = 'map-avatar ' + p.cls;
        paintAvatar(av, id);
        li.appendChild(av);
        var txt = document.createElement('span');
        txt.className = 'pc-crew-txt';
        txt.innerHTML = '<b>' + dlEsc(pname(p)) + '</b><span>' + dlEsc(p.device) + '</span>';
        li.appendChild(txt);
        li.addEventListener('click', function () { setView('map'); });
        li.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setView('map'); }
        });
        crewBox.appendChild(li);
      });
    }

    /* ② 오늘 할 일 — 진행 중인 것 중 마감이 가까운 3건(결재 안건은 결재함 몫이라 뺍니다) */
    var open = state.tasks.filter(function (t) { return !t.done && !apvParse(t.title) && !isSnapshotRow(t); });
    var taskNote = document.getElementById('pcTaskNote');
    if (taskNote) taskNote.textContent = open.length + '건';
    var taskBox = document.getElementById('pcTasks');
    if (taskBox) {
      taskBox.innerHTML = '';
      var top = open.slice().sort(byDueThenCreated).slice(0, 3);
      if (!top.length) {
        var empty = document.createElement('li');
        empty.className = 'pc-empty';
        empty.textContent = '진행 중인 할 일이 없습니다.';
        taskBox.appendChild(empty);
      } else {
        top.forEach(function (t) {
          var li = document.createElement('li');
          var own = pcOwnerLabel(t.owner);
          li.innerHTML = (own ? '<span class="pc-task-owner">' + dlEsc(own) + '</span>' : '') +
            '<span>' + dlEsc(t.title) + '</span>';
          taskBox.appendChild(li);
        });
      }
    }

    /* ③ ✅ 결재함 — 대표님 결정 대기를 가까운 순서로 3건 */
    var aBox = document.getElementById('pcApv');
    if (aBox) {
      aBox.innerHTML = '';
      var waits = apvPendingList();
      if (!waits.length) {
        var aEmpty = document.createElement('li');
        aEmpty.className = 'pc-empty';
        aEmpty.textContent = '결정을 기다리는 안건이 없습니다.';
        aBox.appendChild(aEmpty);
      } else {
        waits.slice(0, 3).forEach(function (t) {
          var p = apvParse(t.title);
          var li = document.createElement('li');
          li.className = 'pc-apv-row';
          li.setAttribute('data-pc-apv', t.id);
          li.innerHTML = '<span class="pc-apv-dot" aria-hidden="true">⏳</span>' +
            '<span class="pc-apv-name">' + dlEsc(p ? p.title : t.title) + '</span>';
          aBox.appendChild(li);
        });
      }
    }
    var aNote = document.getElementById('pcApvNote');
    if (aNote) aNote.textContent = apvPendingList().length + '건';
  }

  /* ---------------- init ---------------- */
  function cacheEls() {
    el.main = document.getElementById('main');
    el.chatLog = document.getElementById('chatLog');
    el.chatInput = document.getElementById('chatInput');
    el.sendBtn = document.getElementById('sendBtn');
    el.plusBtn = document.getElementById('plusBtn');
    el.mentionMenu = document.getElementById('mentionMenu');
    el.roomMeta = document.getElementById('roomMeta');
    el.taskForm = document.getElementById('taskForm');
    el.taskInput = document.getElementById('taskInput');
    el.taskOwner = document.getElementById('taskOwner');
    el.taskDue = document.getElementById('taskDue');
    el.taskDueBox = document.getElementById('taskDueBox');
    el.taskDueChips = document.getElementById('taskDueChips');
    el.taskFilter = document.getElementById('taskFilter');
    el.tfAll = document.getElementById('tfAll');
    el.tfToday = document.getElementById('tfToday');
    el.tfUp = document.getElementById('tfUp');
    el.taskBadge = document.getElementById('taskBadge');
    el.taskSummary = document.getElementById('taskSummary');
    el.taskOpenList = document.getElementById('taskOpenList');
    el.taskDoneList = document.getElementById('taskDoneList');
    el.taskOpenCount = document.getElementById('taskOpenCount');
    el.taskDoneCount = document.getElementById('taskDoneCount');
    el.taskSyncNote = document.getElementById('taskSyncNote');
    el.taskServerChip = document.getElementById('taskServerChip');
    el.crewRow = document.getElementById('crewRow');
    el.crewList = document.getElementById('crewList');
    el.mapFigs = document.getElementById('mapFigs');
    el.mapBubbles = document.getElementById('mapBubbles');
    el.mapStage = document.getElementById('mapStage');
    el.mapLayer = document.getElementById('mapLayer');
    el.mapStatus = document.getElementById('mapStatus');
    el.mapSyncChip = document.getElementById('mapSyncChip');
    el.mapLiveDot = document.getElementById('mapLiveDot');
    el.mapSheet = document.getElementById('mapSheet');
    el.sheetAvatar = document.getElementById('sheetAvatar');
    el.sheetName = document.getElementById('sheetName');
    el.sheetMeta = document.getElementById('sheetMeta');
    el.sheetRole = document.getElementById('sheetRole');
    el.sheetBody = document.getElementById('sheetBody');
    el.sheetTime = document.getElementById('sheetTime');
    el.sheetRooms = document.getElementById('sheetRooms');
    el.sheetClose = document.getElementById('sheetClose');
    /* v59 — 답글(인용) UI */
    el.replyBar = document.getElementById('replyBar');
    el.replyWho = document.getElementById('replyWho');
    el.replySnip = document.getElementById('replySnip');
    el.replyCancel = document.getElementById('replyCancel');
    el.sheetReply = document.getElementById('sheetReply');
    el.sheetReplyInput = document.getElementById('sheetReplyInput');
    el.sheetReplyHint = document.getElementById('sheetReplyHint');
    el.sheetReplySend = document.getElementById('sheetReplySend');
    el.sheetReplyOpen = document.getElementById('sheetReplyOpen');
    el.kwList = document.getElementById('kwList');
    el.dirRows = document.getElementById('dirRows');
    el.dirProgress = document.getElementById('dirProgress');
    el.dirStat = document.getElementById('dirStat');
    el.postTitle = document.getElementById('postTitle');
    el.postMeta = document.getElementById('postMeta');
    el.postTags = document.getElementById('postTags');
    el.postBody = document.getElementById('postBody');
    el.postSummary = document.getElementById('postSummary');
    el.postChip = document.getElementById('postChip');
    el.postSeg = document.getElementById('postSeg');
    el.themeBtn = document.getElementById('themeBtn');
    el.themeIcon = document.getElementById('themeIcon');
    el.serverBtn = document.getElementById('serverBtn');
    el.serverPillState = document.getElementById('serverPillState');
    el.serverModal = document.getElementById('serverModal');
    el.serverStatus = document.getElementById('serverStatus');
    el.sbUrl = document.getElementById('sbUrl');
    el.sbKey = document.getElementById('sbKey');
    el.liveDot = document.getElementById('liveDot');
    el.pushBtn = document.getElementById('pushBtn');
    el.pushIcon = document.getElementById('pushIcon');
    el.pushLabel = document.getElementById('pushLabel');
    el.pushModal = document.getElementById('pushModal');
    el.pushStatus = document.getElementById('pushStatus');
    el.pushHelp = document.getElementById('pushHelp');
    el.pushMain = document.getElementById('pushMain');
    el.pushOff = document.getElementById('pushOff');
    el.pushRefresh = document.getElementById('pushRefresh');
    el.toast = document.getElementById('toast');
    el.todayLabel = document.getElementById('todayLabel');
    el.dlGrid = document.getElementById('dlGrid');
    el.dlEmpty = document.getElementById('dlEmpty');
    el.dlCount = document.getElementById('dlCount');
    el.dlCats = document.getElementById('dlCats');
    el.dlCatAll = document.getElementById('dlCatAll');
    el.dlCatEbook = document.getElementById('dlCatEbook');
    el.dlCatVideo = document.getElementById('dlCatVideo');
    el.dlCatImage = document.getElementById('dlCatImage');
    el.dlCatDoc = document.getElementById('dlCatDoc');
    el.dlCatUtil = document.getElementById('dlCatUtil');
    el.dlStatAll = document.getElementById('dlStatAll');
    el.dlStatCat = document.getElementById('dlStatCat');
    el.dlStatFile = document.getElementById('dlStatFile');
    el.dlSearch = document.getElementById('dlSearch');
    el.dlSearchClear = document.getElementById('dlSearchClear');
    el.dlSort = document.getElementById('dlSort');
    el.dlSourceChip = document.getElementById('dlSourceChip');
    el.dlMenuBadge = document.getElementById('dlMenuBadge');
    el.dlModal = document.getElementById('dlModal');
    el.dlModalTitle = document.getElementById('dlModalTitle');
    el.dlModalMeta = document.getElementById('dlModalMeta');
    el.dlModalClose = document.getElementById('dlModalClose');
    el.dlPreview = document.getElementById('dlPreview');
    el.dlOpenTab = document.getElementById('dlOpenTab');
    el.dlDownload = document.getElementById('dlDownload');
    el.dlCopyLink = document.getElementById('dlCopyLink');
    el.apvMenuBadge = document.getElementById('apvMenuBadge');
    el.apvStatWait = document.getElementById('apvStatWait');
    el.apvStatOk = document.getElementById('apvStatOk');
    el.apvStatHold = document.getElementById('apvStatHold');
    el.apvHeroNote = document.getElementById('apvHeroNote');
    el.apvWaitChip = document.getElementById('apvWaitChip');
    el.apvDoneChip = document.getElementById('apvDoneChip');
    el.apvSourceChip = document.getElementById('apvSourceChip');
    el.apvWaitList = document.getElementById('apvWaitList');
    el.apvDoneList = document.getElementById('apvDoneList');
    el.apvForm = document.getElementById('apvForm');
    el.apvInput = document.getElementById('apvInput');
    el.askList = document.getElementById('askList');
    el.askChip = document.getElementById('askChip');
    el.askNote = document.getElementById('askNote');
    el.sbMember = document.getElementById('sbMember');
    el.meNote = document.getElementById('meNote');
    el.photoStrip = document.getElementById('photoStrip');
    el.photoThumbs = document.getElementById('photoThumbs');
    el.photoCount = document.getElementById('photoCount');
    el.photoMeta = document.getElementById('photoMeta');
    el.photoNote = document.getElementById('photoNote');
    el.photoBtn = document.getElementById('photoBtn');
    el.cameraBtn = document.getElementById('cameraBtn');
    el.photoInput = document.getElementById('photoInput');
    el.cameraInput = document.getElementById('cameraInput');
    el.photoModal = document.getElementById('photoModal');
    el.photoBig = document.getElementById('photoBig');
    el.photoMetaLine = document.getElementById('photoMetaLine');
    el.photoIndex = document.getElementById('photoIndex');
    el.photoPrev = document.getElementById('photoPrev');
    el.photoNext = document.getElementById('photoNext');
    el.ytAnalysis = document.getElementById('ytAnalysis');
    el.ytBody = document.getElementById('ytBody');
    el.ytNote = document.getElementById('ytNote');
    el.ytSourceChip = document.getElementById('ytSourceChip');
    el.ytHandleLine = document.getElementById('ytHandleLine');
    el.ytRefresh = document.getElementById('ytRefresh');
    el.ytPlayerHost = document.getElementById('ytPlayerHost');
    el.ytChannelBar = document.getElementById('ytChannelBar');
    el.ytChannelChips = document.getElementById('ytChannelChips');
    el.ytChannelCards = document.getElementById('ytChannelCards');
    el.ytChannelForm = document.getElementById('ytChannelForm');
    el.ytChannelInput = document.getElementById('ytChannelInput');
    el.ytKeyState = document.getElementById('ytKeyState');
    el.ytKeyInput = document.getElementById('ytKeyInput');
    el.ytKeySave = document.getElementById('ytKeySave');
    el.ytKeyClear = document.getElementById('ytKeyClear');
    el.ytKeyNote = document.getElementById('ytKeyNote');
    el.ytSearchChip = document.getElementById('ytSearchChip');
    el.ytSearchInput = document.getElementById('ytSearchInput');
    el.ytSearchBtn = document.getElementById('ytSearchBtn');
    el.ytSearchChips = document.getElementById('ytSearchChips');
    el.ytSearchResults = document.getElementById('ytSearchResults');
    el.blogSnapChip = document.getElementById('blogSnapChip');
    el.blogSnapLine = document.getElementById('blogSnapLine');
    el.blogSnapBody = document.getElementById('blogSnapBody');
    el.blogSnapNote = document.getElementById('blogSnapNote');
    el.blogRefresh = document.getElementById('blogRefresh');
    el.photoDl = document.getElementById('photoDl');
    el.photoClose = document.getElementById('photoClose');
    el.photoCloseBtn = document.getElementById('photoCloseBtn');
    el.photoDbNote = document.getElementById('photoDbNote');
  }

  function bind() {
    document.querySelectorAll('.menu-item').forEach(function (b) {
      b.addEventListener('click', function () {
        setView(b.dataset.view);
        /* 2단에서는 같은 탭을 다시 눌러도 그 칼럼을 한 번 더 짚어 줍니다. */
        if (b.dataset.view === 'map' || b.dataset.view === 'office') pulseCol(b.dataset.view);
      });
    });
    document.querySelectorAll('.bn-item').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.dataset.view); });
    });
    document.querySelectorAll('[data-view].link-btn, [data-view].crew-mini, [data-view].pc-more').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.dataset.view); });
    });

    /* ✅ 결재함 — 안건 추가·승인·보류·반려·되돌리기 */
    if (el.apvForm) {
      el.apvForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = (el.apvInput && el.apvInput.value || '').trim();
        if (!v) { if (el.apvInput) el.apvInput.focus(); return; }
        addApproval(v);
        el.apvInput.value = '';
        el.apvInput.focus();
      });
    }
    [el.apvWaitList, el.apvDoneList].forEach(function (list) {
      if (!list) return;
      list.addEventListener('click', function (e) {
        var row = e.target && e.target.closest ? e.target.closest('[data-apv-id]') : null;
        if (!row) return;
        var id = row.getAttribute('data-apv-id');
        var t = null;
        for (var i = 0; i < state.tasks.length; i++) {
          if (state.tasks[i].id === id) { t = state.tasks[i]; break; }
        }
        if (!t) return;
        var dec = e.target.closest('[data-apv-decide]');
        if (dec) { decideApproval(t, dec.getAttribute('data-apv-decide')); return; }
        /* v53 — 삭제는 다른 동작보다 먼저: 두 번 눌러 확인 */
        var delBtn = e.target.closest('[data-apv-del]');
        if (delBtn) {
          var ap = apvParse(t.title);
          armDelete(delBtn, ap ? ap.title : String(t.title || ''), function () { deleteApproval(t); });
          return;
        }
        if (e.target.closest('[data-apv-reopen]')) reopenApproval(t);
      });
    });

    /* 이 기기의 멤버 — 읽음 기록·결재 처리자 */
    if (el.sbMember) {
      el.sbMember.addEventListener('change', function () { setMember(el.sbMember.value); });
    }

    document.querySelectorAll('.room-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        selectRoom(b.dataset.room);
      });
    });

    document.querySelectorAll('.map-zone').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.mapRoom) { goRoom(b.dataset.mapRoom); return; }
        if (b.dataset.mapView) { setView(b.dataset.mapView); }
      });
    });

    if (el.sheetRooms) {
      el.sheetRooms.querySelectorAll('[data-map-room]').forEach(function (b) {
        b.addEventListener('click', function () { goRoom(b.dataset.mapRoom); });
      });
      el.sheetRooms.querySelectorAll('[data-map-view]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.dataset.mapView;
          closeSheet();
          setView(v);
        });
      });
    }
    if (el.mapSheet) {
      el.mapSheet.addEventListener('click', function (e) {
        if (e.target.dataset.sheetClose) closeSheet();
      });
    }
    if (el.sheetClose) el.sheetClose.addEventListener('click', closeSheet);

    /* v59 — ↩ 답글: 답글 바 취소 · 시트 답글 보내기/회의실에서 이어 쓰기 */
    if (el.replyCancel) el.replyCancel.addEventListener('click', function () { cancelReply(); });
    if (el.sheetReplySend) el.sheetReplySend.addEventListener('click', sendSheetReply);
    if (el.sheetReplyOpen && el.sheetReplyInput) {
      el.sheetReplyOpen.addEventListener('click', function () {
        var last = SHEET.last;
        var text = String(el.sheetReplyInput.value || '').trim();
        closeSheet();
        if (!last) return;
        goRoom(last.room);
        beginReply(last);
        if (text && el.chatInput) {
          el.chatInput.value = text;
          resizeInput();
        }
      });
    }
    if (el.sheetReplyInput) {
      el.sheetReplyInput.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
        e.preventDefault();
        sendSheetReply();
      });
    }
    /* Esc 로 답글 취소(입력 중일 때만) — 다른 단축키는 건드리지 않습니다 */
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !REPLY.to) return;
      if (el.chatInput && document.activeElement === el.chatInput) {
        e.preventDefault();
        cancelReply();
      }
    });

    /* 💬 노란 읽음 배지 → 읽음 상세 팝오버 (v42) — 이미 받아 둔 값만 씁니다(요청 0건). */
    if (el.chatLog) {
      el.chatLog.addEventListener('click', function (e) {
        /* v59 — 말풍선 옆 ↩ 를 누르면 그 글에 답글 */
        var rbtn = e.target && e.target.closest ? e.target.closest('[data-reply]') : null;
        if (rbtn) {
          e.stopPropagation();
          var target = msgById(rbtn.getAttribute('data-reply'));
          if (target) beginReply(target);
          return;
        }
        var badge = e.target && e.target.closest ? e.target.closest('.unread-count[data-unread]') : null;
        if (!badge) return;
        e.stopPropagation();
        toggleReadPop(badge);
      });
      el.chatLog.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
        var badge = e.target && e.target.closest ? e.target.closest('.unread-count[data-unread]') : null;
        if (!badge) return;
        e.preventDefault();
        toggleReadPop(badge);
      });
      el.chatLog.addEventListener('scroll', closeReadPop);
    }
    document.addEventListener('click', function (e) {
      if (!READPOP.node) return;
      if (READPOP.node.contains(e.target)) return;
      if (e.target && e.target.closest && e.target.closest('.unread-count')) return;
      closeReadPop();
    });
    window.addEventListener('resize', closeReadPop);

    el.sendBtn.addEventListener('click', sendMessage);
    el.chatInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); sendMessage(); }
    });
    /* 📋 입력창에 Ctrl+V 로 붙여넣은 이미지를 바로 첨부 (v40) */
    el.chatInput.addEventListener('paste', function (e) {
      attachClipboardImage(e);
    });
    /* 회의실 화면에서는 입력창 밖에 포커스가 있어도 붙여넣은 이미지를 받습니다.
       (다른 입력칸·메모장의 글 붙여넣기는 건드리지 않습니다) */
    document.addEventListener('paste', function (e) {
      if (e.defaultPrevented) return;
      if (!chatVisible()) return;
      var t = e.target;
      var tag = t && t.tagName ? String(t.tagName).toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) return;
      attachClipboardImage(e);
    });

    /* 📷 사진 · 카메라 */
    if (el.photoBtn) el.photoBtn.addEventListener('click', function () {
      if (el.photoInput) el.photoInput.click();
    });
    if (el.cameraBtn) el.cameraBtn.addEventListener('click', function () {
      if (el.cameraInput) el.cameraInput.click();
    });
    if (el.photoInput) el.photoInput.addEventListener('change', function () {
      pickPhotos(el.photoInput.files, 'gallery');
    });
    if (el.cameraInput) el.cameraInput.addEventListener('change', function () {
      var f = el.cameraInput.files && el.cameraInput.files[0];
      pickPhoto(f, 'camera');
    });
    if (el.photoThumbs) el.photoThumbs.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-photo-index]') : null;
      if (!b) return;
      removePhotoAt(b.getAttribute('data-photo-index'));
    });
    if (el.photoPrev) el.photoPrev.addEventListener('click', function () { stepPhoto(-1); });
    if (el.photoNext) el.photoNext.addEventListener('click', function () { stepPhoto(1); });
    if (el.ytRefresh) el.ytRefresh.addEventListener('click', function () {
      if (!ytCanPull()) { toast('AI 서버를 연결하거나 API 키를 넣으면 바로 받아 옵니다', 2600); return; }
      el.ytRefresh.classList.add('is-busy');
      pullYtAuto(true).then(function () { renderYt(); ytChannelRender(); }).catch(function () { renderYt(); })
        .then(function () { el.ytRefresh.classList.remove('is-busy'); });
    });
    if (el.blogRefresh) el.blogRefresh.addEventListener('click', function () {
      if (!SB.connected) { toast('AI 서버를 연결하면 본부 스냅샷을 받아 옵니다', 2400); return; }
      el.blogRefresh.classList.add('is-busy');
      pullBlogSnapshot().then(function () { renderBlogSnap(); }).catch(function () { renderBlogSnap(); })
        .then(function () { el.blogRefresh.classList.remove('is-busy'); });
    });
    if (el.photoModal) {
      el.photoModal.addEventListener('click', function (e) {
        if (e.target.dataset && e.target.dataset.close) closePhoto();
      });
    }
    if (el.photoClose) el.photoClose.addEventListener('click', closePhoto);
    if (el.photoCloseBtn) el.photoCloseBtn.addEventListener('click', closePhoto);
    if (el.photoDl) el.photoDl.addEventListener('click', savePhotoFile);

    el.plusBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (el.mentionMenu.hidden) showMentions(); else hideMentions();
    });

    el.mentionMenu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mention]');
      if (!b) return;
      insertMention(b.dataset.mention);
    });

    document.addEventListener('click', function (e) {
      if (el.mentionMenu.hidden) return;
      if (el.mentionMenu.contains(e.target) || el.plusBtn.contains(e.target)) return;
      hideMentions();
    });

    el.themeBtn.addEventListener('click', function () {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    /* 종 버튼은 index.html의 onclick(window.JJU_BELL)이 받습니다 — 여기서 또 걸면 두 번 실행됩니다. */
    if (el.pushMain) el.pushMain.addEventListener('click', function () {
      if (permState() === 'granted' && PUSH.sub) disablePush(); else enablePush();
    });
    if (el.pushOff) el.pushOff.addEventListener('click', function () { disablePush(); });
    if (el.pushRefresh) el.pushRefresh.addEventListener('click', hardRefresh);
    if (el.pushModal) {
      el.pushModal.addEventListener('click', function (e) {
        if (e.target.dataset.close) closePushPanel();
      });
      var pushClose = document.getElementById('pushClose');
      if (pushClose) pushClose.addEventListener('click', closePushPanel);
    }

    el.serverBtn.addEventListener('click', openModal);
    document.getElementById('serverClose').addEventListener('click', closeModal);
    el.serverModal.addEventListener('click', function (e) {
      if (e.target.dataset.close) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      /* v55 — 사진 라이트박스: ←/→ 로 넘기기 */
      if (el.photoModal && !el.photoModal.hidden) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); stepPhoto(-1); return; }
        if (e.key === 'ArrowRight') { e.preventDefault(); stepPhoto(1); return; }
      }
      if (e.key === 'Escape') { closeReadPop(); closeModal(); closeSheet(); hideMentions(); closePushPanel(); closeDeliverable(); closePhoto(); }
    });
    document.getElementById('sbSave').addEventListener('click', saveServer);
    document.getElementById('sbTest').addEventListener('click', testFromModal);
    document.getElementById('sbClear').addEventListener('click', clearServer);

    el.taskForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = (el.taskInput.value || '').trim();
      if (!v) return;
      addTask(v, el.taskOwner.value, el.taskDue ? el.taskDue.value : '');
      el.taskInput.value = '';
      setDueInput('');
      el.taskInput.focus();
    });

    if (el.taskDueChips) {
      el.taskDueChips.querySelectorAll('button[data-due]').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.dataset.due;
          setDueInput(k === 'today' ? todayISO() : (k === 'tomorrow' ? shiftISO(1) : ''));
          if (el.taskInput) el.taskInput.focus();
        });
      });
    }
    if (el.taskDue) {
      el.taskDue.addEventListener('change', syncDueChips);
      el.taskDue.addEventListener('input', syncDueChips);
    }
    if (el.taskFilter) {
      el.taskFilter.querySelectorAll('button[data-filter]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.taskFilter = b.dataset.filter || 'all';
          save();
          renderTasks();
        });
      });
    }
    setDueInput(el.taskDue ? el.taskDue.value : '');

    document.querySelectorAll('#view-blog [data-copy]').forEach(function (b) {
      b.addEventListener('click', function () { copyBlog(b.dataset.copy); });
    });

    if (el.postSeg) {
      el.postSeg.querySelectorAll('button[data-status]').forEach(function (b) {
        b.addEventListener('click', function () { setBlogStatus(b.dataset.status); });
      });
    }

    /* 📂 작업물(자료실) */
    if (el.dlSearch) {
      el.dlSearch.addEventListener('input', function () {
        DL.q = el.dlSearch.value || '';
        if (el.dlSearchClear) el.dlSearchClear.hidden = !DL.q;
        renderDeliverables();
      });
    }
    if (el.dlSearchClear) {
      el.dlSearchClear.addEventListener('click', function () {
        if (el.dlSearch) { el.dlSearch.value = ''; el.dlSearch.focus(); }
        DL.q = '';
        el.dlSearchClear.hidden = true;
        renderDeliverables();
      });
    }
    if (el.dlCats) {
      el.dlCats.querySelectorAll('button[data-cat]').forEach(function (b) {
        b.addEventListener('click', function () {
          DL.cat = b.dataset.cat || 'all';
          state.dlCat = DL.cat;
          save();
          renderDeliverables();
        });
      });
    }
    if (el.dlSort) {
      el.dlSort.querySelectorAll('button[data-sort]').forEach(function (b) {
        b.addEventListener('click', function () {
          DL.sort = b.dataset.sort === 'name' ? 'name' : 'new';
          state.dlSort = DL.sort;
          save();
          renderDeliverables();
        });
      });
    }
    if (el.dlGrid) {
      el.dlGrid.addEventListener('click', function (e) {
        /* v53 — 삭제 버튼은 카드 열기보다 먼저 처리합니다(2단계 확인). */
        var delBtn = e.target && e.target.closest ? e.target.closest('[data-dl-del]') : null;
        if (delBtn) {
          e.preventDefault();
          e.stopPropagation();
          var delId = delBtn.getAttribute('data-dl-del');
          var target = null;
          for (var j = 0; j < DL.items.length; j++) {
            if (String(DL.items[j].id) === delId) { target = DL.items[j]; break; }
          }
          if (target) armDelete(delBtn, target.title, function () { removeDeliverable(target); });
          return;
        }
        var card = e.target.closest('[data-dl-id]');
        if (!card) return;
        var id = card.getAttribute('data-dl-id');
        var it = null;
        for (var i = 0; i < DL.items.length; i++) {
          if (DL.items[i].id === id) { it = DL.items[i]; break; }
        }
        if (it) openDeliverable(it);
      });
    }
    if (el.dlModal) {
      el.dlModal.addEventListener('click', function (e) {
        if (e.target.dataset && e.target.dataset.close) closeDeliverable();
      });
    }
    if (el.dlModalClose) el.dlModalClose.addEventListener('click', closeDeliverable);
    if (el.dlCopyLink) el.dlCopyLink.addEventListener('click', copyDlLink);

    document.addEventListener('visibilitychange', function () {
      if (pageHidden()) {
        /* 폰이 잠기거나 앱을 뒤로 보내면 폴링을 멈춥니다(서버 트래픽 절감). */
        stopPolling();
        stopMapWalk();
        return;
      }
      /* 탭으로 돌아오면 즉시 1회 동기화하고 폴링을 다시 켭니다. */
      if (SB.connected) {
        startPolling();
        pullAll().catch(function () {});
        /* 돌아온 화면에서 보고 있는 방은 읽음으로 남깁니다. */
        markRead(state.room, true);
      }
      if (state.view === 'map' || pcSplitOn()) startMapWalk();
    });

    /* 창 폭이 바뀌면 2단↔탭 배치를 다시 판정하고, 보이는 맵의 크기를 다시 잽니다. */
    var resizeW = window.innerWidth;
    var resizeRaf = 0;
    window.addEventListener('resize', function () {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(function () {
        resizeRaf = 0;
        if (window.innerWidth !== resizeW) {
          resizeW = window.innerWidth;
          syncPcSplit();
        }
        if (state.view !== 'map' && !pcSplitOn()) return;
        if (!measureStage()) return;
        WALKERS.forEach(moveFig);
        layoutBubbles();
      });
    });
  }

  function resizeInput() { /* reserved for future multiline composer */ }

  /* ---------------- 🔄 새 버전 업데이트 알림 (v40) ----------------
     · 새 sw.js 가 배포되면 앱을 닫았다 열지 않아도 위쪽에
       `🔄 새 버전 있어요 [지금 적용]` 배너가 뜹니다.
     · [지금 적용] → 대기 중인 서비스워커에 SKIP_WAITING 을 보내고,
       새 서비스워커가 이 화면을 인계(controllerchange)하는 즉시 새로 고칩니다.
       4초 안에 인계가 없으면 서비스워커·캐시를 비우고 새로 고치는 안전망을 씁니다.
     · 트래픽: sw.js 한 파일만, 화면으로 돌아올 때(5분 간격) + 60분마다 한 번 확인합니다.
     · 처음 설치(컨트롤러 없음)일 때는 배너를 띄우지 않습니다.
  ------------------------------------------------------------------ */
  var UPDATE = { reg: null, controlled: false, applying: false, dismissed: false, shown: false, lastCheck: 0, timer: 0 };

  function updateBannerEl() { return document.getElementById('updateBanner'); }

  function showUpdateBanner() {
    if (UPDATE.applying || UPDATE.dismissed || UPDATE.shown) return;
    var box = updateBannerEl();
    if (!box) return;
    UPDATE.shown = true;
    box.hidden = false;
    document.body.classList.add('has-update');
    requestAnimationFrame(function () { box.classList.add('show'); });
  }

  function hideUpdateBanner() {
    var box = updateBannerEl();
    document.body.classList.remove('has-update');
    if (!box) return;
    box.classList.remove('show');
    box.hidden = true;
  }

  /* 새 서비스워커가 이 화면을 인계하면 한 번만 새로 고칩니다. */
  function reloadOnceForUpdate() {
    var last = 0;
    try { last = Number(sessionStorage.getItem('jju-office-sw-reload') || 0); } catch (e) { last = 0; }
    if (Date.now() - last < 15000) return;
    try { sessionStorage.setItem('jju-office-sw-reload', String(Date.now())); } catch (e) {}
    location.reload();
  }

  function applyUpdate() {
    if (UPDATE.applying) return;
    UPDATE.applying = true;
    var btn = document.getElementById('updateApply');
    if (btn) { btn.disabled = true; btn.textContent = '적용 중…'; }

    /* 인계가 오면 controllerchange 리스너가 새로 고칩니다. 4초 안에 안 오면 안전망. */
    var fallback = setTimeout(function () {
      if (window.JJU_HARD_REFRESH) { window.JJU_HARD_REFRESH(); return; }
      reloadOnceForUpdate();
    }, 4000);

    navigator.serviceWorker.addEventListener('controllerchange', function () {
      clearTimeout(fallback);
    });

    try {
      var reg = UPDATE.reg;
      if (reg && reg.waiting) {
        reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        return;
      }
      if (navigator.serviceWorker.controller) {
        /* 대기 중인 워커는 없지만 캐시가 물려 있을 수 있어 그대로 한 번 새로 고칩니다. */
        navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
        clearTimeout(fallback);
        setTimeout(reloadOnceForUpdate, 250);
        return;
      }
      if (reg && reg.update) reg.update().catch(function () {});
    } catch (e) {
      clearTimeout(fallback);
      reloadOnceForUpdate();
    }
  }

  function watchUpdateRegistration(reg) {
    if (!reg) return;

    function onInstalled(sw) {
      if (!sw || sw.state !== 'installed') return;
      /* 이미 이 앱을 제어하던 서비스워커가 있을 때만 '새 버전'입니다. */
      if (UPDATE.controlled) showUpdateBanner();
    }

    if (reg.installing) {
      var cur = reg.installing;
      cur.addEventListener('statechange', function () { onInstalled(cur); });
    }
    reg.addEventListener('updatefound', function () {
      var sw = reg.installing;
      if (!sw) return;
      sw.addEventListener('statechange', function () { onInstalled(sw); });
    });
  }

  function initUpdateWatcher() {
    var box = updateBannerEl();
    var apply = document.getElementById('updateApply');
    var later = document.getElementById('updateLater');
    if (apply) apply.addEventListener('click', applyUpdate);
    if (later) later.addEventListener('click', function () {
      UPDATE.dismissed = true;
      hideUpdateBanner();
    });
    if (box) box.hidden = true;

    if (!('serviceWorker' in navigator)) return;

    UPDATE.controlled = !!navigator.serviceWorker.controller;

    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        UPDATE.reg = reg;
        UPDATE.lastCheck = Date.now();
        watchUpdateRegistration(reg);
        if (reg.waiting && UPDATE.controlled) showUpdateBanner();
        if (reg.update) reg.update().catch(function () {});
      }).catch(function () { /* offline install unavailable */ });
    });

    /* 새 서비스워커가 이 화면을 인계함 = 새 버전이 준비됨 → 배너(자동 새로 고침은 하지 않음) */
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      var wasControlled = UPDATE.controlled;
      UPDATE.controlled = true;
      if (UPDATE.applying) { reloadOnceForUpdate(); return; }
      if (!wasControlled) return; /* 첫 설치 — 안내할 것이 없습니다 */
      showUpdateBanner();
    });

    /* 가벼운 확인 — 화면 복귀(5분 간격)와 60분마다 sw.js 한 파일만 다시 봅니다. */
    function poke() {
      if (!UPDATE.reg || !UPDATE.reg.update) return;
      if (Date.now() - UPDATE.lastCheck < 5 * 60 * 1000) return;
      UPDATE.lastCheck = Date.now();
      try { UPDATE.reg.update().catch(function () {}); } catch (e) {}
    }
    document.addEventListener('visibilitychange', function () { if (!pageHidden()) poke(); });
    window.addEventListener('focus', poke);
    if (UPDATE.timer) clearInterval(UPDATE.timer);
    UPDATE.timer = setInterval(function () { if (!pageHidden()) poke(); }, 60 * 60 * 1000);
  }

  function init() {
    cacheEls();
    initMember();
    var had = load();
    if (!had) seed();
    DL.cat = state.dlCat || 'all';
    DL.sort = state.dlSort === 'name' ? 'name' : 'new';
    /* v53 — 이 기기에서 지운 자료실 항목을 먼저 걷어 냈습니다(새로고침·재접속 유지). */
    dlLoadHidden();
    DL.items = dlVisible(DL.items);
    if (!state.tasks.length) state.tasks = seedTasks();
    applyTheme(state.theme);
    el.todayLabel.textContent = koDate();
    el.roomMeta.textContent = ROOMS[state.room].meta;
    el.chatInput.placeholder = ROOMS[state.room].placeholder;
    document.querySelectorAll('.room-tab').forEach(function (b) {
      var on = b.dataset.room === state.room;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderChat();
    renderMapFigures();
    renderTasks();
    ytFromCache();
    renderYt();
    blogFromCache();
    renderApprovals();
    renderAskList();
    renderCrew();
    loadBlog();
    renderBlog();
    renderDeliverables();
    renderPhotoStrip();
    srcInit();
    if (el.meNote) el.meNote.textContent = pnameOf(ME.id);
    if (el.sbMember) el.sbMember.value = ME.id;
    bind();
    initYtTools();

    var params = new URLSearchParams(location.search);
    var v = params.get('view');
    setView(v && document.getElementById('view-' + v) ? v : 'office');

    var autoConnected = applyHashConfig();
    connectStored(autoConnected);
    if (autoConnected) toast('AI 서버에 자동 연결됐어요');
    /* v48: 결재함 초기 안건 3건 — 서버에 없으면 한 번만 올립니다(연결 전이면 기기에). */
    seedApprovals();

    refreshPushState().then(renderPushPanel);
    syncPushSubscription();

    /* 🔄 새 버전 배너 · 서비스워커 갱신 확인 (v40) */
    initUpdateWatcher();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
