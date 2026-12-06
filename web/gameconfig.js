// WebWars Game Configuration Data
// Extracted from Qt frontend: gameSchemeModel.cpp, weapons.h, hwconsts.cpp.in
// Used by both index.html (hotseat) and lobby.html (multiplayer)

var GameConfig = (function() {
'use strict';

// ── Game Flag Constants (from EngineInteraction.hs) ──
// Indices 1-25 in scheme arrays map to these bit flags for e$gmflags
var FLAG_BITS = [
    0x1000,    //  1 switchhog
    0x10,      //  2 divteams
    0x4,       //  3 solidland
    0x8,       //  4 border
    0x20,      //  5 lowgrav
    0x40,      //  6 laser
    0x80,      //  7 invulnerability
    0x100,     //  8 resethealth
    0x200,     //  9 vampiric
    0x400,     // 10 karma
    0x800,     // 11 artillery
    0x2000,    // 12 randomorder
    0x4000,    // 13 king
    0x8000,    // 14 placehog
    0x10000,   // 15 sharedammo
    0x20000,   // 16 disablegirders
    0x40000,   // 17 disablelandobjects
    0x80000,   // 18 aisurvival
    0x100000,  // 19 infattack
    0x200000,  // 20 resetweps
    0x400000,  // 21 perhogammo
    0x800000,  // 22 disablewind
    0x1000000, // 23 morewind
    0x2000000, // 24 tagteam
    0x4000000  // 25 bottomborder
];

// Scheme parameter names sent to engine (indices 26-43 in scheme array)
// Multiplier converts UI value to engine value (e.g. turntime seconds → ms)
var SCHEME_PARAMS = [
    {cmd: 'e$damagepct',   mult: 1},    // 26
    {cmd: 'e$turntime',    mult: 1000}, // 27
    {cmd: '',              mult: 0},    // 28 (init health — used for eaddhh, not sent as e$ cmd)
    {cmd: 'e$sd_turns',    mult: 1},    // 29
    {cmd: 'e$casefreq',    mult: 1},    // 30
    {cmd: 'e$minestime',   mult: 1000}, // 31
    {cmd: 'e$minesnum',    mult: 1},    // 32
    {cmd: 'e$minedudpct',  mult: 1},    // 33
    {cmd: 'e$explosives',  mult: 1},    // 34
    {cmd: 'e$airmines',    mult: 1},    // 35
    {cmd: 'e$sentries',    mult: 1},    // 36 — NOTE: not in EngineInteraction.hs schemeParams, but engine accepts it
    {cmd: 'e$healthprob',  mult: 1},    // 37
    {cmd: 'e$hcaseamount', mult: 1},    // 38
    {cmd: 'e$waterrise',   mult: 1},    // 39
    {cmd: 'e$healthdec',   mult: 1},    // 40
    {cmd: 'e$ropepct',     mult: 1},    // 41
    {cmd: 'e$getawaytime', mult: 1},    // 42
    {cmd: 'e$worldedge',   mult: 1}     // 43
];

// ── 16 Scheme Presets ──
// Each: [name, 25 booleans (flags 1-25), 19 numbers (params 26-44)]
// Index 44 = scriptparam (string or null)
var SCHEMES = [
    {name:'Default', desc:'표준 규칙. 턴당 45초, 체력 100, 무작위 순서.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0],
     params:[100,45,100,15,5,3,4,0,2,0,0,35,25,47,5,100,100,0], scriptparam:null},
    {name:'Pro Mode', desc:'빠른 경쟁 모드. 턴당 15초, 상자와 지뢰 없음, 탄약 공유.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0],
     params:[100,15,100,15,0,3,0,0,2,0,0,35,25,47,5,100,100,0], scriptparam:null},
    {name:'Shoppa', desc:'밧줄 중심 전투. 파괴 불가 지형, 발판 없음, 무기 상자만 등장.',
     flags:[0,0,1,1,0,0,0,0,0,0,0,1,0,0,1,1,1,0,0,1,0,0,0,0,0],
     params:[100,30,100,50,1,0,0,0,0,0,0,0,25,0,0,100,100,0], scriptparam:null},
    {name:'Clean Slate', desc:'무적 상태로 시작. 매 턴 무기 초기화, AI 생존 모드.',
     flags:[0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,1,0,0,0,0,0],
     params:[100,45,100,15,5,3,4,0,2,0,0,35,25,47,5,100,100,0], scriptparam:null},
    {name:'Minefield', desc:'지뢰 200개! 체력 50, 탄약 공유. 발밑을 조심하세요.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,0,0,0,0],
     params:[100,30,50,15,0,0,200,0,0,0,0,35,25,47,5,100,100,0], scriptparam:null},
    {name:'Barrel Mayhem', desc:'맵 곳곳에 폭발물 통 200개가 배치됩니다. 연쇄 폭발을 활용하세요.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0],
     params:[100,30,100,15,0,0,0,0,200,0,0,35,25,47,5,100,100,0], scriptparam:null},
    {name:'Tunnel Hogs', desc:'경계벽과 많은 지뢰 및 폭발물 통. 터널을 파서 살아남으세요.',
     flags:[0,0,0,1,0,0,0,0,0,0,0,1,0,0,1,1,1,0,0,0,0,0,0,0,0],
     params:[100,30,100,15,5,3,10,10,10,4,0,35,25,47,5,100,100,0], scriptparam:null},
    {name:'Timeless', desc:'턴 시간 무제한. 수위 상승 및 체력 감소 없음.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0],
     params:[100,9999,100,15,5,3,5,10,2,0,0,35,30,0,0,100,100,0], scriptparam:null},
    {name:'Thinking with Portals', desc:'카르마 모드. 가한 피해가 자신에게도 돌아옵니다. 포털 건 중심.',
     flags:[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],
     params:[100,45,100,15,2,3,5,0,5,4,0,25,25,47,5,100,100,0], scriptparam:null},
    {name:'King Mode', desc:'각 팀에 왕이 있습니다. 왕이 죽으면 팀 전체가 패배합니다.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0],
     params:[100,45,100,15,5,3,4,0,2,0,0,35,25,47,5,100,100,0], scriptparam:null},
    {name:'Mutant', desc:'턴당 20초, 무한 공격, 회복 상자 없음. 빠르고 치열한 전투.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0],
     params:[100,20,100,15,2,1,4,0,2,0,0,0,25,0,0,100,100,0], scriptparam:null},
    {name:'Construction Mode', desc:'구조물을 짓고 전력을 생산하며 상자를 구매하는 전략 모드.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,1,0,1,0,1,0,0,0,0],
     params:[100,45,100,15,5,3,0,0,0,0,0,35,25,47,5,100,100,0],
     scriptparam:'initialenergy=550, energyperround=50, maxenergy=1000, cratesperround=5'},
    {name:'The Specialists', desc:'고슴도치마다 고유 역할과 무기가 있습니다. 직접 배치하세요.',
     flags:[1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,1,1,0,0,0,0],
     params:[100,45,100,15,5,3,0,0,0,0,0,100,25,47,5,100,100,0],
     scriptparam:'t=SENDXHPL'},
    {name:'Space Invasion', desc:'침입자를 처치해 점수를 얻는 아케이드 슈팅. 총 3라운드.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0],
     params:[100,45,100,50,0,3,0,0,0,0,0,0,25,0,0,100,100,0],
     scriptparam:'rounds=3, shield=30, barrels=5, pings=2, barrelbonus=3, shieldbonus=30, timebonus=4'},
    {name:'HedgeEditor', desc:'맵 편집 모드. 시간 제한 없이 오브젝트를 자유롭게 배치합니다.',
     flags:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0],
     params:[100,9999,100,50,0,3,0,0,0,0,0,35,25,0,0,100,100,0], scriptparam:null},
    {name:'Racer', desc:'체크포인트를 통과하는 경주. 파괴 불가 지형, 레이저 조준기, 턴당 90초.',
     flags:[0,0,1,1,0,0,1,0,0,0,0,1,0,0,1,1,1,0,1,1,0,0,0,0,0],
     params:[100,90,100,50,0,0,0,0,0,0,0,0,25,0,0,100,100,0], scriptparam:null}
];

// ── 13 Weapon Presets ──
// Each ammo string = 4 × 60 chars: init + prob + delay + crate
var WEAPONS = [
    {name:'Default', desc:'균형 잡힌 무기 구성. 대부분의 무기를 일반적인 탄약 수량으로 사용합니다.',
     ammo:'939192942219912103223511100120000000021110010101111100010001' +
          '040504054160065554655446477657666666615551010111541111111073' +
          '000000000000020550000004000700400000000022000000060002000000' +
          '131111031211111112311411111111111111121111111111111111111111'},
    {name:'Crazy', desc:'모든 무기와 탄약이 무제한입니다.',
     ammo:'999999999999999999299999999999999929999999999999999299919099' +
          '111111011111111111111111111111111111111111111111111111111011' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '131111031211111112311411111111111111121111111111111111111111'},
    {name:'Pro Mode', desc:'바주카포와 수류탄만 사용합니다. 순수한 실력 대결.',
     ammo:'909000900000000000000900000000000000000000000000000000000000' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '000000000000020550000004000700400000000020000000000002000000' +
          '111111011111111111111111111111111111111111111111111111111111'},
    {name:'Shoppa', desc:'밧줄과 상자만 사용합니다. 밧줄로 이동하며 무기 상자를 수집하세요.',
     ammo:'000000990000000000000000000000000000000000000000000000000000' +
          '444441004424440221011212122242200000000200040001001100101010' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '111111011111111111111111111111111111111111111111111111111111'},
    {name:'Clean Slate', desc:'적은 무기로 시작하며 상자에서 무기를 획득합니다.',
     ammo:'101000900001000001100000000000000000000000000000100000000000' +
          '040504054160065554655446477657666666615551010111541112111040' +
          '000000000000000000000000000000000000000000000000000002000000' +
          '131111031211111112311411111111111111121111111111111111111111'},
    {name:'Minefield', desc:'산탄총과 밧줄로 지뢰밭을 돌파합니다. 시작 무기 없음.',
     ammo:'000000990009000000030000000000000000000000000000000000000000' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '000000000000020550000004000700400000000020000000060002000000' +
          '111111011111111111111111111111111111111111111111111111111111'},
    {name:'Thinking with Portals', desc:'포털 건과 여러 무기를 사용합니다. 포털을 통해 탄환을 이동시키세요.',
     ammo:'900000900200000000210000000000000011000009000000000000000000' +
          '040504054160065554655446477657666666615551010111541112111020' +
          '000000000000020550000004000700400000000020000000060002000000' +
          '131111031211111112311411111111111111121111111111111111111111'},
    {name:'One of Everything', desc:'모든 무기를 정확히 하나씩 지급합니다. 신중하게 사용하세요.',
     ammo:'111111911111111111111111111111111111111111111111111111111011' +
          '111111011111111111111111111111111111111111111111111111111011' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '111111011111111111111111111111111111111111111111111111111111'},
    {name:'Highlander', desc:'적을 처치하여 무기를 얻습니다. 최후의 한 명만 살아남습니다.',
     ammo:'111111911111111111110191111111111001011111011110010010111010' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '000000000000000000000000000000000000000000000000000000000001'},
    {name:'Balanced Random Weapon', desc:'매 턴 탄약 확률에 따라 무작위 무기를 지급합니다.',
     ammo:'333233923323323223232331311221130000032322030220222000203010' +
          '000000000000000000000000000000001111100000000000000000000000' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '111111011111111111111111111111111111111111111111111111111111'},
    {name:'Construction Mode', desc:'건설 모드에 맞춘 건설 중심 무기 구성.',
     ammo:'110001900000001001009000000000000000000000000000000000000000' +
          '111111011111111001000111111011111111111111011111001011101010' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '111111011111111111111111111111111111111111111111111111111111'},
    {name:'Shoppa Pro', desc:'고난도 밧줄 전투. 상자 종류가 적어 숙련된 밧줄 조작이 필요합니다.',
     ammo:'000000990000000000000000000000000000000000000000000000000000' +
          '444440004404440000000000000040000000000000000000000000000000' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '111111011111111111111111111111111111111111111111111112111111'},
    {name:'HedgeEditor', desc:'시작 무기 없음. 맵 편집 모드 전용.',
     ammo:'000000900000000000000000000000000000000000000000000000000000' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '000000000000000000000000000000000000000000000000000000000000' +
          '111111011111111111111111111111111111111111111111111111111111'}
];

// ── 29 Themes ──
var THEMES = [
    {name:'Random', desc:'게임마다 무작위 테마를 선택합니다.'},
    {name:'Art', desc:'유명 그림과 미술 도구, 수프처럼 보이는 물.'},
    {name:'Bamboo', desc:'꽃과 나비가 있는 아시아의 대나무 숲.'},
    {name:'Bath', desc:'고무 오리와 칫솔이 있는 거대한 욕조.'},
    {name:'Beach', desc:'서핑보드, 보트, 연이 있는 모래 해변.'},
    {name:'Brick', desc:'덩굴식물이 자라는 붉은 벽돌 벽.'},
    {name:'Cake', desc:'컵케이크, 막대사탕, 생강 과자가 있는 사탕 왕국.'},
    {name:'Castle', desc:'검과 방패, 창이 있는 중세 성.'},
    {name:'Cave', desc:'수정과 종유석이 있는 지하 동굴.'},
    {name:'Cheese', desc:'생쥐와 식기가 있는 스위스 치즈 지형.'},
    {name:'Christmas', desc:'사탕 지팡이, 눈사람, 순록이 있는 겨울 풍경.'},
    {name:'City', desc:'도시의 건물과 옥상.'},
    {name:'Compost', desc:'채소와 달걀 껍데기가 있는 정원 퇴비 더미.'},
    {name:'Desert', desc:'선인장, 코브라, 소 두개골이 있는 메마른 사막.'},
    {name:'Digital', desc:'파일, 폴더, 회로 기판이 있는 컴퓨터 내부.'},
    {name:'EarthRise', desc:'지평선 위로 지구가 떠오르는 달 표면.'},
    {name:'Freeway', desc:'타이어와 쓰레기가 있는 고속도로 주변.'},
    {name:'Fruit', desc:'바나나와 수박이 있는 열대 과일 낙원.'},
    {name:'Golf', desc:'골프채, 깃발, 골프 카트가 있는 골프장.'},
    {name:'Halloween', desc:'어두운 하늘 아래 으스스한 묘지.'},
    {name:'Hell', desc:'용암과 어두운 식물이 있는 불타는 지하 세계.'},
    {name:'Hoggywood', desc:'카메라, 필름, 스타 간판이 있는 영화 촬영장.'},
    {name:'Island', desc:'닻과 열대 식물이 있는 해적의 섬.'},
    {name:'Jungle', desc:'원숭이, 뱀, 거미가 사는 울창한 정글.'},
    {name:'Nature', desc:'버섯, 달팽이, 나비가 있는 푸른 초원.'},
    {name:'Olympics', desc:'기둥과 조각상이 있는 고대 그리스 경기장.'},
    {name:'Sheep', desc:'양과 꽃이 있는 프랑스 시골 풍경.'},
    {name:'Snow', desc:'눈덩이와 소나무가 있는 설원.'},
    {name:'Stage', desc:'드럼, 조명, 스피커가 있는 록 공연 무대.'},
    {name:'Underwater', desc:'산호, 게, 조개가 있는 바닷속.'}
];

// ── 21 Game Styles (Lua scripts in Scripts/Multiplayer/) ──
var STYLES = [
    {name:'Normal', desc:'특별한 규칙이 없는 기본 게임.', script:null, lock:null},
    {name:'Balanced Random Weapon', desc:'매 턴 탄약 설정에 따라 무작위 무기 1~3개를 지급합니다.', script:'Balanced_Random_Weapon', lock:{weapons:'Balanced Random Weapon'}},
    {name:'Battalion', desc:'고슴도치마다 능력치와 특수 능력이 다릅니다.', script:'Battalion', lock:{weapons:true}},
    {name:'Capture the Flag', desc:'적의 깃발을 빼앗아 아군 기지로 가져오세요.', script:'Capture_the_Flag', lock:null},
    {name:'Construction Mode', desc:'구조물을 짓고 전력을 생산하며 상자와 방어 시설을 구매합니다.', script:'Construction_Mode', lock:{scheme:'Construction Mode', weapons:'Construction Mode'}},
    {name:'Continental supplies', desc:'대륙을 선택하세요. 대륙마다 고유 무기와 특수 능력이 있습니다.', script:'Continental_supplies', lock:{weapons:true}},
    {name:'DiagonalMaze', desc:'무작위로 생성된 대각선 미로에서 전투합니다.', script:'DiagonalMaze', lock:null},
    {name:'Frenzy', desc:'무기가 자동으로 바뀌는 빠르고 혼란스러운 연사 전투.', script:'Frenzy', lock:{weapons:true}},
    {name:'Gravity', desc:'게임 도중 중력이 바뀝니다. 변화에 적응하세요.', script:'Gravity', lock:null},
    {name:'HedgeEditor', desc:'장치와 오브젝트를 자유롭게 배치하는 맵 및 시나리오 편집기.', script:'HedgeEditor', lock:{scheme:'HedgeEditor', weapons:'HedgeEditor'}},
    {name:'Highlander', desc:'적을 처치해 무기를 빼앗으세요. 마지막 생존자가 승리합니다.', script:'Highlander', lock:{weapons:'Highlander'}},
    {name:'Mutant', desc:'적을 처치해 돌연변이가 되면 체력과 능력을 얻습니다. 모두가 돌연변이를 추격합니다.', script:'Mutant', lock:{weapons:true}},
    {name:'No Jumping', desc:'점프가 금지됩니다. 이동 도구를 활용하세요.', script:'No_Jumping', lock:null},
    {name:'Racer', desc:'체크포인트를 최대한 빠르게 통과하세요. 최고 기록이 승리합니다.', script:'Racer', lock:{scheme:'Racer', weapons:'Shoppa'}},
    {name:'Random Weapon', desc:'매 턴 완전히 무작위로 무기를 지급합니다.', script:'Random_Weapon', lock:{weapons:true}},
    {name:'ShoppaMap', desc:'밧줄 이동에 적합한 맵이 자동 생성됩니다.', script:'ShoppaMap', lock:null},
    {name:'Space Invasion', desc:'외계 침입자를 처치해 점수를 얻는 아케이드 슈팅.', script:'Space_Invasion', lock:{weapons:true}},
    {name:'TechRacer', desc:'밧줄 전투 규칙을 활용한 기술 경주. 공식 시간 기록을 겨룹니다.', script:'TechRacer', lock:{weapons:true}},
    {name:'The Specialists', desc:'고슴도치마다 저격수, 기술자, 폭파병 등의 고유 역할이 있습니다.', script:'The_Specialists', lock:{weapons:true}},
    {name:'Tumbler', desc:'제트팩으로 날며 위에서 떨어지는 지뢰와 폭발물 통을 피하세요.', script:'Tumbler', lock:{weapons:true}},
    {name:'Tunnels', desc:'무작위 터널에서 벌어지는 근접 전투.', script:'Tunnels', lock:null},
    {name:'WxW', desc:'벽에서 벽으로 이동하는 밧줄 전투. 턴 사이에 엄폐용 벽이 나타납니다.', script:'WxW', lock:{weapons:true}}
];

// ── 25 Quick Game Maps ──
var QUICK_MAPS = [
    'Bamboo','Bath','Battlefield','Blox','Bubbleflow','Cake','Castle','Cheese',
    'Cogs','CrazyMission','EarthRise','Eyes','Hammock','HedgeFortress','Hedgelove',
    'Hedgewars','Hydrant','Lonely_Island','Mushrooms','Octorama','PirateFlag',
    'Plane','Sheep','Trash','Tree'
];

// ── Team Colors (from hwconsts.cpp.in HW_TEAMCOLOR_ARRAY) ──
var TEAM_COLORS = [
    0x4C0000FF, 0x4C00FF00, 0x4CFF0000, 0x4CFF00FF,
    0x4C00FFFF, 0x4CFFFF00, 0x4C7F7F7F, 0x4C000000
];
// Decimal colors for engine: (1 + index) * 2113696
var TEAM_COLORS_DEC = [2113696, 4227392, 6341088, 8454784, 10568480, 12682176, 14795872, 16909568];

// ── Helpers ──

// Compute e$gmflags from a scheme's boolean flags array
function computeGmflags(flags) {
    var v = 0;
    for (var i = 0; i < flags.length && i < FLAG_BITS.length; i++) {
        if (flags[i]) v |= FLAG_BITS[i];
    }
    return v;
}

// Send all scheme IPC commands to HWEngine
function sendSchemeIPC(hw, scheme) {
    hw.sendMessage('e$gmflags ' + computeGmflags(scheme.flags));
    for (var i = 0; i < SCHEME_PARAMS.length && i < scheme.params.length; i++) {
        var p = SCHEME_PARAMS[i];
        if (p.cmd) hw.sendMessage(p.cmd + ' ' + (scheme.params[i] * p.mult));
    }
    if (scheme.scriptparam) {
        hw.sendMessage('e$scriptparam ' + scheme.scriptparam);
    }
}

// Send ammo IPC for one team
function sendAmmoIPC(hw, ammoStr) {
    var n = ammoStr.length / 4; // should be 60
    hw.sendMessage('eammloadt ' + ammoStr.substring(0, n));
    hw.sendMessage('eammprob ' + ammoStr.substring(n, n*2));
    hw.sendMessage('eammdelay ' + ammoStr.substring(n*2, n*3));
    hw.sendMessage('eammreinf ' + ammoStr.substring(n*3, n*4));
    hw.sendMessage('eammstore');
}

// Get init health from scheme (index 28 = params[2])
function getInitHealth(scheme) {
    return scheme.params[2] || 100;
}

// Build CFG SCHEME array for server protocol (each value is a separate protocol line)
// Returns array: [flag1, flag2, ..., flag25, param26, ..., param43, !scriptparam]
function buildSchemeArray(scheme) {
    var parts = [];
    for (var i = 0; i < scheme.flags.length; i++) parts.push(scheme.flags[i] ? 'true' : 'false');
    for (var j = 0; j < scheme.params.length; j++) parts.push(String(scheme.params[j]));
    // Qt prepends '!' to scriptparam (last element) — server does B.tail to strip it
    parts.push('!' + (scheme.scriptparam || ''));
    return parts;
}

// Parse CFG SCHEME values (array of strings) back into a scheme object
function parseSchemeArray(arr) {
    var flags = [];
    for (var i = 0; i < 25 && i < arr.length; i++) flags.push(arr[i] === 'true' ? 1 : 0);
    var params = [];
    for (var j = 25; j < 43 && j < arr.length; j++) params.push(parseInt(arr[j]) || 0);
    var sp = (arr.length > 43 && arr[43]) ? arr[43].replace(/^!/, '') : null;
    return {name:'Custom', flags:flags, params:params, scriptparam:sp || null};
}

// Find scheme by name
function findScheme(name) {
    for (var i = 0; i < SCHEMES.length; i++) {
        if (SCHEMES[i].name === name) return SCHEMES[i];
    }
    return SCHEMES[0];
}

// Find weapon set by name
function findWeapon(name) {
    for (var i = 0; i < WEAPONS.length; i++) {
        if (WEAPONS[i].name === name) return WEAPONS[i];
    }
    return WEAPONS[0];
}

// Find style by name
function findStyle(name) {
    for (var i = 0; i < STYLES.length; i++) {
        if (STYLES[i].name === name) return STYLES[i];
    }
    return STYLES[0];
}

// Find theme by name
function findTheme(name) {
    for (var i = 0; i < THEMES.length; i++) {
        if (THEMES[i].name === name) return THEMES[i];
    }
    return THEMES[0];
}

// ── Missions ──
var MISSIONS = {
  training: [
    {name:'Basic_Training_-_Movement', title:'이동'},
    {name:'Basic_Training_-_Bazooka', title:'바주카포'},
    {name:'Basic_Training_-_Grenade', title:'수류탄'},
    {name:'Basic_Training_-_Rope', title:'밧줄'},
    {name:'Basic_Training_-_Flying_Saucer', title:'비행접시'}
  ],
  challenge: [
    {name:'Target_Practice_-_Bazooka_easy', title:'표적 훈련: 바주카포 (쉬움)'},
    {name:'Target_Practice_-_Bazooka_hard', title:'표적 훈련: 바주카포 (어려움)'},
    {name:'Target_Practice_-_Homing_Bee', title:'표적 훈련: 유도 벌'},
    {name:'Target_Practice_-_Grenade_easy', title:'표적 훈련: 수류탄 (쉬움)'},
    {name:'Target_Practice_-_Grenade_hard', title:'표적 훈련: 수류탄 (어려움)'},
    {name:'Target_Practice_-_Cluster_Bomb', title:'표적 훈련: 집속탄'},
    {name:'Target_Practice_-_Shotgun', title:'표적 훈련: 산탄총'},
    {name:'Basic_Training_-_Sniper_Rifle', title:'저격소총'},
    {name:'Challenge_-_Speed_Shoppa_-_Hedgelove', title:'밧줄 속도전: 헤지러브'},
    {name:'Challenge_-_Speed_Shoppa_-_Ropes', title:'밧줄 속도전: 로프'},
    {name:'Challenge_-_Speed_Shoppa_-_ShoppaKing', title:'밧줄 속도전: 쇼파킹'},
    {name:'User_Mission_-_Rope_Knock_Challenge', title:'밧줄 밀치기 도전'},
    {name:'User_Mission_-_RCPlane_Challenge', title:'무선 조종 비행기 도전'},
    {name:'User_Mission_-_That_Sinking_Feeling', title:'가라앉는 기분'},
    {name:'ClimbHome', title:'집으로 오르기'}
  ],
  scenario: [
    {name:'Bazooka_Battlefield', title:'바주카포 전장'},
    {name:'User_Mission_-_Bamboo_Thicket', title:'대나무 숲'},
    {name:'User_Mission_-_The_Great_Escape', title:'대탈출'},
    {name:'User_Mission_-_Teamwork', title:'협동 작전'},
    {name:'User_Mission_-_Teamwork_2', title:'협동 작전 2'},
    {name:'User_Mission_-_Newton_and_the_Hammock', title:'뉴턴과 해먹'},
    {name:'User_Mission_-_Diver', title:'잠수부'},
    {name:'User_Mission_-_Spooky_Tree', title:'으스스한 나무'},
    {name:'User_Mission_-_Nobody_Laugh', title:'아무도 웃지 마'},
    {name:'User_Mission_-_Dangerous_Ducklings', title:'위험한 오리들'},
    {name:'portal', title:'포털'},
    {name:'Tentacle_Terror', title:'촉수의 공포'},
    {name:'Big_Armory', title:'거대한 무기고'}
  ],
  campaign: [
    {name:'A_Classic_Fairytale', title:'고전 동화', missions:[
      {script:'first_blood.lua', title:'임무 1: 첫 전투'},
      {script:'shadow.lua', title:'임무 2: 그림자의 습격'},
      {script:'journey.lua', title:'임무 3: 귀환'},
      {script:'united.lua', title:'임무 4: 단결'},
      {script:'backstab.lua', title:'임무 5: 배신'},
      {script:'dragon.lua', title:'임무 6: 용의 소굴'},
      {script:'family.lua', title:'임무 7: 가족의 재회'},
      {script:'queen.lua', title:'임무 8: 여왕 만세'},
      {script:'enemy.lua', title:'임무 9: 내 적의 적'},
      {script:'epil.lua', title:'임무 10: 에필로그'}
    ]},
    {name:'A_Space_Adventure', title:'우주 모험', missions:[
      {script:'cosmos.lua', title:'메뉴: 우주 여행'},
      {script:'moon01.lua', title:'첫 번째 정거장'},
      {script:'fruit01.lua', title:'나쁜 타이밍'},
      {script:'desert01.lua', title:'먼지 속 탐색'},
      {script:'ice01.lua', title:'얼어붙은 모험'},
      {script:'ice02.lua', title:'외전: 어려운 비행'},
      {script:'desert02.lua', title:'외전: 생존을 위한 질주'},
      {script:'fruit02.lua', title:'장치에 도달하기'},
      {script:'death01.lua', title:'마지막 조우'},
      {script:'fruit03.lua', title:'외전: 정밀 사격'},
      {script:'death02.lua', title:'외전: 특수병 처치'},
      {script:'desert03.lua', title:'외전: 정밀 비행'},
      {script:'moon02.lua', title:'외전: 파란 고슴도치 추격'},
      {script:'final.lua', title:'빅뱅'}
    ]}
  ]
};

// Korean display labels only; preserve all engine and network identifiers.
var KO_NAMES = {
    "Default": "기본",
    "Pro Mode": "전문가 모드",
    "Shoppa": "밧줄 전투",
    "Clean Slate": "초기화 모드",
    "Minefield": "지뢰밭",
    "Barrel Mayhem": "폭발물 대혼란",
    "Tunnel Hogs": "터널 전투",
    "Timeless": "시간 무제한",
    "Thinking with Portals": "포털 전투",
    "King Mode": "왕 보호 모드",
    "Mutant": "돌연변이",
    "Construction Mode": "건설 모드",
    "The Specialists": "특수병",
    "Space Invasion": "우주 침공",
    "HedgeEditor": "맵 편집기",
    "Racer": "경주",
    "Crazy": "무한 무기",
    "One of Everything": "무기별 하나씩",
    "Highlander": "최후의 생존자",
    "Balanced Random Weapon": "균형 무작위 무기",
    "Shoppa Pro": "고급 밧줄 전투",
    "Random": "무작위",
    "Art": "미술",
    "Bamboo": "대나무 숲",
    "Bath": "욕조",
    "Beach": "해변",
    "Brick": "벽돌",
    "Cake": "케이크",
    "Castle": "성",
    "Cave": "동굴",
    "Cheese": "치즈",
    "Christmas": "크리스마스",
    "City": "도시",
    "Compost": "퇴비 더미",
    "Desert": "사막",
    "Digital": "컴퓨터",
    "EarthRise": "지구가 뜨는 달",
    "Freeway": "고속도로",
    "Fruit": "과일",
    "Golf": "골프장",
    "Halloween": "핼러윈",
    "Hell": "지옥",
    "Hoggywood": "영화 촬영장",
    "Island": "해적의 섬",
    "Jungle": "정글",
    "Nature": "자연",
    "Olympics": "올림픽",
    "Sheep": "양 목장",
    "Snow": "설원",
    "Stage": "공연 무대",
    "Underwater": "바닷속",
    "Normal": "일반",
    "Battalion": "대대 전투",
    "Capture the Flag": "깃발 뺏기",
    "Continental supplies": "대륙별 보급",
    "DiagonalMaze": "대각선 미로",
    "Frenzy": "광란",
    "Gravity": "중력 변화",
    "No Jumping": "점프 금지",
    "Random Weapon": "무작위 무기",
    "ShoppaMap": "밧줄 전투 맵",
    "TechRacer": "기술 경주",
    "Tumbler": "공중 회피",
    "Tunnels": "터널",
    "WxW": "벽에서 벽으로",
    "Custom": "사용자 설정"
};
function displayName(name) {
    return Object.prototype.hasOwnProperty.call(KO_NAMES, name) ? KO_NAMES[name] : name;
}

return {
    displayName: displayName,
    FLAG_BITS: FLAG_BITS,
    SCHEME_PARAMS: SCHEME_PARAMS,
    SCHEMES: SCHEMES,
    WEAPONS: WEAPONS,
    THEMES: THEMES,
    STYLES: STYLES,
    MISSIONS: MISSIONS,
    QUICK_MAPS: QUICK_MAPS,
    TEAM_COLORS: TEAM_COLORS,
    TEAM_COLORS_DEC: TEAM_COLORS_DEC,
    computeGmflags: computeGmflags,
    sendSchemeIPC: sendSchemeIPC,
    sendAmmoIPC: sendAmmoIPC,
    getInitHealth: getInitHealth,
    buildSchemeArray: buildSchemeArray,
    parseSchemeArray: parseSchemeArray,
    findScheme: findScheme,
    findWeapon: findWeapon,
    findStyle: findStyle,
    findTheme: findTheme
};
})();
