// Self-contained document rendered inside the SparkBadge iframe (via srcDoc).
// Kept dependency-free since it runs in a sandboxed, cross-origin frame.
export const SPARK_BADGE_MARKUP = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        height: 100%;
        width: 100%;
        overflow: hidden;
        background: radial-gradient(circle at 50% 35%, #1b2432 0%, #0a0e16 65%, #05070c 100%);
      }

      body {
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .rain {
        position: absolute;
        inset: 0;
        overflow: hidden;
      }

      .drop {
        position: absolute;
        top: -10%;
        width: 1px;
        height: 14%;
        background: linear-gradient(to bottom, rgba(160, 200, 255, 0) 0%, rgba(160, 200, 255, 0.55) 60%, rgba(160, 200, 255, 0) 100%);
        animation: fall linear infinite;
      }

      @keyframes fall {
        to {
          transform: translateY(130vh);
        }
      }

      .badge-wrap {
        position: relative;
        width: 42%;
        aspect-ratio: 1 / 1;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 0 18px rgba(255, 196, 110, 0.35));
        animation: bob 4.5s ease-in-out infinite;
      }

      @keyframes bob {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3%); }
      }

      .badge-ring {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: conic-gradient(from 0deg, #ffd88a, #d2691e, #8b4513, #d2691e, #ffd88a);
        animation: spin 6s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .badge-face {
        position: absolute;
        inset: 8%;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #3a2c1e, #14100b 75%);
        border: 2px solid rgba(255, 216, 138, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .badge-face svg {
        width: 55%;
        height: 55%;
      }

      .badge-shine {
        position: absolute;
        inset: -20%;
        border-radius: 50%;
        background: conic-gradient(from 0deg, transparent 0deg, rgba(255, 255, 255, 0.35) 8deg, transparent 20deg);
        animation: spin 3.2s linear infinite;
        mix-blend-mode: screen;
      }

      .spark {
        position: absolute;
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: #ffe4ad;
        box-shadow: 0 0 6px 2px rgba(255, 228, 173, 0.8);
        animation: pop 1.6s ease-out infinite;
      }

      @keyframes pop {
        0% { transform: scale(0); opacity: 0; }
        30% { transform: scale(1); opacity: 1; }
        100% { transform: scale(0.2); opacity: 0; }
      }
    </style>
  </head>
  <body>
    <div class="scene">
      <div class="rain" id="rain"></div>
      <div class="badge-wrap">
        <div class="badge-ring"></div>
        <div class="badge-face">
          <svg viewBox="0 0 24 24" fill="none" stroke="#ffd88a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 2z" />
          </svg>
        </div>
        <div class="badge-shine"></div>
      </div>
    </div>
    <script>
      var rain = document.getElementById('rain');
      var dropCount = 60;
      for (var i = 0; i < dropCount; i++) {
        var drop = document.createElement('div');
        drop.className = 'drop';
        drop.style.left = (Math.random() * 100) + '%';
        drop.style.animationDuration = (0.6 + Math.random() * 0.8) + 's';
        drop.style.animationDelay = (Math.random() * 2) + 's';
        drop.style.opacity = String(0.3 + Math.random() * 0.5);
        rain.appendChild(drop);
      }

      var scene = document.querySelector('.scene');
      var sparkCount = 10;
      for (var j = 0; j < sparkCount; j++) {
        var spark = document.createElement('div');
        spark.className = 'spark';
        var angle = (j / sparkCount) * Math.PI * 2;
        var radius = 30;
        spark.style.left = (50 + Math.cos(angle) * radius) + '%';
        spark.style.top = (50 + Math.sin(angle) * radius) + '%';
        spark.style.animationDelay = (Math.random() * 1.6) + 's';
        scene.appendChild(spark);
      }
    </script>
  </body>
</html>`;
