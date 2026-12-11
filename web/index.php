<?php
declare(strict_types=1);
$pageTitle = '헤지워즈';
require dirname(__DIR__, 2) . '/includes/header.php';
require_once dirname(__DIR__, 2) . '/includes/web_ads.php';
$query = $_GET;
$query['v'] = (string)(filemtime(__DIR__ . '/index.html') ?: 1);
$query['embedded'] = '1';
$playQuery = http_build_query($query);
if (session_status() === PHP_SESSION_ACTIVE) session_write_close();
?>
<style>
.hw-page{width:min(calc(100% - 24px),1440px);margin:24px auto 32px}
.hw-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.hw-bar h1{font-size:24px;margin:0}
.hw-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.hw-grid{display:grid;grid-template-columns:160px minmax(0,1fr) 160px;gap:20px;align-items:start}
.hw-ad{width:160px;min-height:600px}
.hw-stage{position:relative;min-width:0;width:100%;height:clamp(600px,calc(100vh - 180px),1000px);background:#000;overflow:hidden}
.hw-stage iframe{display:block;width:100%;height:100%;border:0}
.hw-stage:fullscreen{width:100%;height:100%;max-width:none}
.hw-note{margin:12px 180px;font-size:14px;line-height:1.7}
@media(max-width:1180px),(pointer:coarse){.hw-grid{grid-template-columns:minmax(0,1fr)}.hw-ad{display:none}.hw-note{margin:12px 0}.hw-stage{height:calc(100dvh - 120px);min-height:320px}}
</style>
<section class="hw-page">
<div class="hw-bar"><h1>헤지워즈</h1><div class="hw-actions">
<a class="button secondary" href="/games/">게임 목록</a>
<button class="button secondary" type="button" id="hw-full">전체화면</button>
</div></div>
<div class="hw-grid">
<aside class="hw-ad" aria-label="왼쪽 광고"><?php stimpack_web_ad('left'); ?></aside>
<div class="hw-stage" id="hw-stage"><iframe src="./index.html?<?= e($playQuery) ?>" title="헤지워즈 게임" allow="fullscreen; autoplay" allowfullscreen></iframe></div>
<aside class="hw-ad" aria-label="오른쪽 광고"><?php stimpack_web_ad('right'); ?></aside>
</div>
<p class="hw-note">턴제 포격 전략 웹게임 · 방향키 또는 WASD로 이동 및 조준하세요.</p>
</section>
<?php stimpack_web_ads_init(); ?>
<script>
(function(){
 const stage=document.getElementById('hw-stage'),button=document.getElementById('hw-full');
 if(!document.fullscreenEnabled||!stage.requestFullscreen){button.hidden=true;return;}
 button.addEventListener('click',function(){
  const operation=document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen();
  Promise.resolve(operation).catch(console.warn);
 });
 document.addEventListener('fullscreenchange',function(){button.textContent=document.fullscreenElement?'전체화면 종료':'전체화면';});
})();
</script>
<?php require dirname(__DIR__, 2) . '/includes/footer.php'; ?>
