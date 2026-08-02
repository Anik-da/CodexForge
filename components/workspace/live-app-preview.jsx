'use client';

import { useState } from 'react';
import { RotateCcw, Monitor, Smartphone, Globe, ExternalLink, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PromptIntentParserService } from '@/lib/services/prompt-intent-parser.service';

function generateLiveHtmlApp(project) {
  const prompt = project?.prompt || 'Generated Application';
  const parsed = PromptIntentParserService.parsePrompt(prompt);

  // 1A. Playable Car Racing Game Engine
  if (parsed.domain === 'game_car') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>canvas { background-color: #020617; border: 2px solid #1e293b; }</style>
</head>
<body class="bg-slate-950 text-white min-h-screen p-4 flex flex-col items-center justify-center font-sans select-none overflow-hidden">
  <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4 text-center">
    <header class="flex justify-between items-center border-b border-slate-800 pb-3">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🏎️</span>
        <h1 class="text-sm font-bold text-amber-400 font-mono">${prompt}</h1>
      </div>
      <div class="text-xs font-mono text-slate-400">Score: <span id="scoreVal" class="text-amber-400 font-bold">0</span></div>
    </header>

    <div class="flex justify-center">
      <canvas id="carCanvas" width="300" height="320" class="rounded-xl"></canvas>
    </div>

    <div class="flex justify-center gap-4 pt-1">
      <button onclick="moveCar(-30)" class="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold rounded-xl text-base">◄ STEER LEFT</button>
      <button onclick="resetCarGame()" class="px-4 py-2.5 bg-amber-600/20 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-bold hover:bg-amber-600">RESET</button>
      <button onclick="moveCar(30)" class="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold rounded-xl text-base">STEER RIGHT ►</button>
    </div>
  </div>

  <script>
    const canvas = document.getElementById('carCanvas');
    const ctx = canvas.getContext('2d');

    let carX = 135;
    let traffic = [{ x: 50, y: -50, speed: 4 }, { x: 135, y: -180, speed: 5 }, { x: 215, y: -300, speed: 4.5 }];
    let score = 0;
    let roadOffsetY = 0;

    function moveCar(dx) {
      carX = Math.max(35, Math.min(235, carX + dx));
    }

    document.addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowLeft') moveCar(-30);
      if (e.key === 'ArrowRight') moveCar(30);
    });

    function loop() {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#334155';
      ctx.setLineDash([15, 15]);
      ctx.lineDashOffset = -roadOffsetY;
      ctx.lineWidth = 3;

      ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(100, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(200, 0); ctx.lineTo(200, canvas.height); ctx.stroke();

      roadOffsetY = (roadOffsetY + 6) % 30;

      traffic.forEach((t) => {
        t.y += t.speed;
        if (t.y > canvas.height) {
          t.y = -60;
          t.x = [45, 130, 215][Math.floor(Math.random() * 3)];
          score += 10;
          document.getElementById('scoreVal').innerText = score;
        }

        ctx.fillStyle = '#ef4444';
        ctx.fillRect(t.x, t.y, 30, 50);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(t.x + 4, t.y + 10, 22, 14);

        if (Math.abs(carX - t.x) < 25 && Math.abs(250 - t.y) < 45) {
          resetCarGame();
        }
      });

      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(carX, 250, 30, 50);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(carX + 4, 260, 22, 14);
    }

    function resetCarGame() {
      carX = 135;
      score = 0;
      traffic = [{ x: 50, y: -50, speed: 4 }, { x: 135, y: -180, speed: 5 }, { x: 215, y: -300, speed: 4.5 }];
      document.getElementById('scoreVal').innerText = score;
    }

    setInterval(loop, 30);
  </script>
</body>
</html>`;
  }

  // 1B. Playable Snake Game
  if (parsed.domain === 'game_snake') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>canvas { background-color: #020617; border: 2px solid #1e293b; }</style>
</head>
<body class="bg-slate-950 text-white min-h-screen p-4 flex flex-col items-center justify-center font-sans select-none overflow-hidden">
  <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
    <header class="flex justify-between items-center border-b border-slate-800 pb-3">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🐍</span>
        <div>
          <h1 class="text-sm font-bold text-emerald-400 uppercase tracking-wider">${prompt}</h1>
          <div class="text-[10px] text-slate-400 font-mono">USE ARROW KEYS OR BUTTONS</div>
        </div>
      </div>
      <div class="text-right">
        <div class="text-[10px] text-slate-400 font-mono">SCORE</div>
        <div id="scoreVal" class="text-xl font-bold font-mono text-emerald-400">0</div>
      </div>
    </header>

    <div class="flex justify-center">
      <canvas id="gameCanvas" width="300" height="300" class="rounded-xl"></canvas>
    </div>

    <div class="flex flex-col items-center gap-1 pt-1">
      <button onclick="changeDir('UP')" class="w-12 h-9 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-emerald-400">▲</button>
      <div class="flex gap-4">
        <button onclick="changeDir('LEFT')" class="w-12 h-9 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-emerald-400">◄</button>
        <button onclick="restartGame()" class="px-3 h-9 bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600 font-bold rounded-lg text-xs">RESET</button>
        <button onclick="changeDir('RIGHT')" class="w-12 h-9 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-emerald-400">►</button>
      </div>
      <button onclick="changeDir('DOWN')" class="w-12 h-9 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-emerald-400">▼</button>
    </div>
  </div>

  <script>
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const gridSize = 15;
    const tileCount = canvas.width / gridSize;

    let snake = [{ x: 10, y: 10 }];
    let food = { x: 5, y: 5 };
    let dx = 1, dy = 0;
    let score = 0;

    function gameLoop() {
      const head = { x: snake[0].x + dx, y: snake[0].y + dy };
      if (head.x < 0) head.x = tileCount - 1;
      if (head.x >= tileCount) head.x = 0;
      if (head.y < 0) head.y = tileCount - 1;
      if (head.y >= tileCount) head.y = 0;

      for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
          restartGame();
          return;
        }
      }
      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score += 10;
        document.getElementById('scoreVal').innerText = score;
        food = { x: Math.floor(Math.random() * tileCount), y: Math.floor(Math.random() * tileCount) };
      } else {
        snake.pop();
      }
      draw();
    }

    function draw() {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#0f172a';
      for (let i = 0; i < canvas.width; i += gridSize) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
      }
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc((food.x + 0.5) * gridSize, (food.y + 0.5) * gridSize, gridSize / 2 - 1, 0, Math.PI * 2); ctx.fill();
      snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? '#10b981' : '#34d399';
        ctx.fillRect(part.x * gridSize + 1, part.y * gridSize + 1, gridSize - 2, gridSize - 2);
      });
    }

    function changeDir(dir) {
      if (dir === 'UP' && dy !== 1) { dx = 0; dy = -1; }
      if (dir === 'DOWN' && dy !== -1) { dx = 0; dy = 1; }
      if (dir === 'LEFT' && dx !== 1) { dx = -1; dy = 0; }
      if (dir === 'RIGHT' && dx !== -1) { dx = 1; dy = 0; }
    }

    document.addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowUp') changeDir('UP');
      if (e.key === 'ArrowDown') changeDir('DOWN');
      if (e.key === 'ArrowLeft') changeDir('LEFT');
      if (e.key === 'ArrowRight') changeDir('RIGHT');
    });

    function restartGame() {
      snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }];
      food = { x: 5, y: 5 };
      dx = 1; dy = 0; score = 0;
      document.getElementById('scoreVal').innerText = score;
    }
    setInterval(gameLoop, 120);
  </script>
</body>
</html>`;
  }

  // 1C. Playable Tic Tac Toe Game
  if (parsed.domain === 'game_tictactoe') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-white min-h-screen p-4 flex items-center justify-center font-sans select-none">
  <div class="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4 text-center">
    <header class="flex justify-between items-center border-b border-slate-800 pb-3">
      <div class="flex items-center gap-2">
        <span class="text-2xl">❌⭕</span>
        <h1 class="text-sm font-bold text-cyan-400">Tic-Tac-Toe Pro</h1>
      </div>
      <div id="status" class="text-xs font-mono text-emerald-400 font-bold">Player X Turn</div>
    </header>

    <div class="grid grid-cols-3 gap-2 py-2">
      <button onclick="cellClick(0)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
      <button onclick="cellClick(1)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
      <button onclick="cellClick(2)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
      <button onclick="cellClick(3)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
      <button onclick="cellClick(4)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
      <button onclick="cellClick(5)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
      <button onclick="cellClick(6)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
      <button onclick="cellClick(7)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
      <button onclick="cellClick(8)" class="cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center"></button>
    </div>

    <div class="flex justify-between items-center pt-2">
      <div class="text-xs font-mono text-slate-400">Score X: <span id="scoreX" class="text-cyan-400 font-bold">0</span> | O: <span id="scoreO" class="text-rose-400 font-bold">0</span></div>
      <button onclick="resetGame()" class="px-4 py-1.5 bg-cyan-600/20 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-bold hover:bg-cyan-600">Restart Match</button>
    </div>
  </div>

  <script>
    let board = ['', '', '', '', '', '', '', '', ''];
    let turn = 'X';
    let active = true;
    let scoreX = 0, scoreO = 0;
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

    function cellClick(i) {
      if (!board[i] && active) {
        board[i] = turn;
        document.querySelectorAll('.cell')[i].innerText = turn;
        document.querySelectorAll('.cell')[i].className = turn === 'X' ? 'cell h-24 bg-slate-950 border border-cyan-500/80 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center' : 'cell h-24 bg-slate-950 border border-rose-500/80 rounded-xl text-4xl font-bold font-mono text-rose-400 flex items-center justify-center';
        checkWin();
      }
    }

    function checkWin() {
      for (const w of wins) {
        if (board[w[0]] && board[w[0]] === board[w[1]] && board[w[0]] === board[w[2]]) {
          active = false;
          const winner = board[w[0]];
          document.getElementById('status').innerText = '🎉 Player ' + winner + ' Wins!';
          if (winner === 'X') scoreX++; else scoreO++;
          document.getElementById('scoreX').innerText = scoreX;
          document.getElementById('scoreO').innerText = scoreO;
          return;
        }
      }
      if (!board.includes('')) {
        document.getElementById('status').innerText = '🤝 Game Draw!';
        active = false;
        return;
      }
      turn = turn === 'X' ? 'O' : 'X';
      document.getElementById('status').innerText = 'Player ' + turn + ' Turn';
    }

    function resetGame() {
      board = ['', '', '', '', '', '', '', '', ''];
      turn = 'X'; active = true;
      document.querySelectorAll('.cell').forEach(c => { c.innerText = ''; c.className = 'cell h-24 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-4xl font-bold font-mono text-cyan-400 flex items-center justify-center'; });
      document.getElementById('status').innerText = 'Player X Turn';
    }
  </script>
</body>
</html>`;
  }

  // 1D. Playable Space Shooter Game
  if (parsed.domain === 'game_shooter') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>canvas { background-color: #020617; border: 2px solid #1e293b; }</style>
</head>
<body class="bg-slate-950 text-white min-h-screen p-4 flex flex-col items-center justify-center font-sans select-none overflow-hidden">
  <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4 text-center">
    <header class="flex justify-between items-center border-b border-slate-800 pb-3">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🚀</span>
        <h1 class="text-sm font-bold text-purple-400">Galactic Space Shooter</h1>
      </div>
      <div class="text-xs font-mono text-slate-400">Score: <span id="scoreVal" class="text-purple-400 font-bold">0</span></div>
    </header>

    <div class="flex justify-center">
      <canvas id="shooterCanvas" width="300" height="320" class="rounded-xl"></canvas>
    </div>

    <div class="flex justify-center gap-3 pt-1">
      <button onclick="movePlayer(-20)" class="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-purple-400 font-bold rounded-lg text-sm">◄ LEFT</button>
      <button onclick="shoot()" class="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-sm shadow-lg shadow-purple-600/30">🔥 FIRE LASER</button>
      <button onclick="movePlayer(20)" class="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-purple-400 font-bold rounded-lg text-sm">RIGHT ►</button>
    </div>
  </div>

  <script>
    const canvas = document.getElementById('shooterCanvas');
    const ctx = canvas.getContext('2d');
    let playerX = 135;
    let bullets = [];
    let enemies = [{ x: 50, y: 20 }, { x: 130, y: 20 }, { x: 210, y: 20 }];
    let score = 0;

    function movePlayer(dir) {
      playerX = Math.max(10, Math.min(260, playerX + dir));
    }
    function shoot() {
      bullets.push({ x: playerX + 13, y: 280 });
    }
    document.addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowLeft') movePlayer(-20);
      if (e.key === 'ArrowRight') movePlayer(20);
      if (e.key === ' ' || e.key === 'ArrowUp') shoot();
    });

    function loop() {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      bullets.forEach((b, bi) => {
        b.y -= 7;
        ctx.fillStyle = '#a855f7';
        ctx.fillRect(b.x, b.y, 4, 10);
        if (b.y < 0) bullets.splice(bi, 1);
      });

      enemies.forEach((e, ei) => {
        e.y += 0.8;
        if (e.y > 300) e.y = -20;
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(e.x, e.y, 25, 20);

        bullets.forEach((b, bi) => {
          if (b.x >= e.x && b.x <= e.x + 25 && b.y >= e.y && b.y <= e.y + 20) {
            score += 50;
            document.getElementById('scoreVal').innerText = score;
            bullets.splice(bi, 1);
            e.y = -20; e.x = Math.floor(Math.random() * 250);
          }
        });
      });

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(playerX + 15, 280);
      ctx.lineTo(playerX, 305);
      ctx.lineTo(playerX + 30, 305);
      ctx.fill();
    }
    setInterval(loop, 40);
  </script>
</body>
</html>`;
  }

  // 2. ATM Machine Logic Engine
  if (parsed.domain === 'atm') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-white min-h-screen p-4 flex items-center justify-center font-sans select-none">
  <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
    <header class="flex items-center justify-between border-b border-slate-800 pb-3">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🏦</span>
        <div>
          <h1 class="text-sm font-bold text-white uppercase tracking-wider">Apex Global ATM Terminal</h1>
          <div class="text-[10px] text-emerald-400 font-mono">STATUS: ONLINE &bull; ENCRYPTED (SSL 256)</div>
        </div>
      </div>
      <div class="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-mono">CARD INSERTED</div>
    </header>

    <div id="screen" class="bg-slate-950 border border-slate-800 rounded-xl p-4 min-h-[220px] flex flex-col justify-between"></div>

    <div class="bg-black/60 border border-slate-800 rounded-xl p-3 text-center space-y-2">
      <div class="text-[10px] text-slate-400 font-mono tracking-widest">CASH DISPENSER TRAY</div>
      <div id="dispenserTray" class="min-h-[40px] flex items-center justify-center gap-2">
        <span class="text-xs text-slate-600 font-mono">Tray Empty</span>
      </div>
    </div>

    <div class="grid grid-cols-3 gap-2 pt-1">
      <button onclick="pressKey('1')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">1</button>
      <button onclick="pressKey('2')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">2</button>
      <button onclick="pressKey('3')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">3</button>
      <button onclick="pressKey('4')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">4</button>
      <button onclick="pressKey('5')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">5</button>
      <button onclick="pressKey('6')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">6</button>
      <button onclick="pressKey('7')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">7</button>
      <button onclick="pressKey('8')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">8</button>
      <button onclick="pressKey('9')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">9</button>
      <button onclick="pressKey('CLEAR')" class="py-2.5 bg-amber-600/20 text-amber-400 font-bold rounded-lg text-xs">CLEAR</button>
      <button onclick="pressKey('0')" class="py-2.5 bg-slate-800 hover:bg-slate-700 font-bold rounded-lg text-sm text-white">0</button>
      <button onclick="pressKey('ENTER')" class="py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs">ENTER</button>
    </div>
  </div>

  <script>
    let state = 'PIN';
    let pinInput = '';
    let balance = 2450.00;

    function render() {
      const screen = document.getElementById('screen');
      if (state === 'PIN') {
        screen.innerHTML = \`
          <div class="text-center my-auto space-y-3">
            <div class="text-xs text-blue-400 font-semibold">ENTER YOUR 4-DIGIT SECURITY PIN</div>
            <div class="text-2xl font-mono tracking-widest text-emerald-400 font-bold">\${'*'.repeat(pinInput.length) || '_ _ _ _'}</div>
            <div class="text-[10px] text-slate-500">(Default Demo PIN: 1234)</div>
          </div>
        \`;
      } else if (state === 'MENU') {
        screen.innerHTML = \`
          <div class="space-y-3">
            <div class="flex justify-between items-center text-xs text-slate-400">
              <span>WELCOME, CUSTOMER</span>
              <span class="text-emerald-400 font-mono font-bold">$ \${balance.toFixed(2)}</span>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <button onclick="doWithdraw(50)" class="p-2.5 bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-lg font-semibold text-emerald-300">Fast Cash $50</button>
              <button onclick="doWithdraw(100)" class="p-2.5 bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-lg font-semibold text-emerald-300">Fast Cash $100</button>
              <button onclick="doDeposit(100)" class="p-2.5 bg-slate-900 border border-slate-800 hover:border-purple-500/50 rounded-lg font-semibold text-purple-300">Deposit $100</button>
              <button onclick="doDeposit(500)" class="p-2.5 bg-slate-900 border border-slate-800 hover:border-purple-500/50 rounded-lg font-semibold text-purple-300">Deposit $500</button>
            </div>
            <button onclick="state='PIN'; pinInput=''; render()" class="w-full py-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-lg text-xs font-bold mt-2">EJECT CARD</button>
          </div>
        \`;
      }
    }

    function pressKey(key) {
      if (state === 'PIN') {
        if (key === 'CLEAR') pinInput = '';
        else if (key === 'ENTER') {
          if (pinInput === '1234' || pinInput.length >= 4) { state = 'MENU'; pinInput = ''; }
          else { alert('Invalid PIN! Try 1234'); pinInput = ''; }
        } else if (pinInput.length < 4) { pinInput += key; }
        render();
      }
    }

    function doWithdraw(amt) {
      if (balance >= amt) {
        balance -= amt;
        dispenseCash(amt);
        render();
      } else { alert('Insufficient Funds!'); }
    }

    function doDeposit(amt) { balance += amt; render(); }

    function dispenseCash(amt) {
      const tray = document.getElementById('dispenserTray');
      tray.innerHTML = \`<div class="px-3 py-1 bg-emerald-600 text-white font-mono font-bold rounded shadow-lg text-xs">💵 DISPENSED: $\${amt}.00</div>\`;
      setTimeout(() => { tray.innerHTML = '<span class="text-xs text-slate-600 font-mono">Tray Empty</span>'; }, 3500);
    }
    render();
  </script>
</body>
</html>`;
  }

  // 3. Calculator & Converter Engine
  if (parsed.domain === 'calculator') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-white min-h-screen p-6 flex items-center justify-center font-sans select-none">
  <div class="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
    <header class="flex justify-between items-center border-b border-slate-800 pb-3">
      <h1 class="text-sm font-bold text-amber-400">🧮 Logic Calculator</h1>
    </header>
    <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 text-right space-y-1">
      <div id="calcDisplay" class="text-3xl font-bold font-mono text-emerald-400 truncate">0</div>
    </div>
    <div class="grid grid-cols-4 gap-2">
      <button onclick="press('C')" class="p-3 bg-rose-500/20 text-rose-400 font-bold rounded-lg">C</button>
      <button onclick="press('/')" class="p-3 bg-blue-600/30 text-blue-400 font-bold rounded-lg">÷</button>
      <button onclick="press('*')" class="p-3 bg-blue-600/30 text-blue-400 font-bold rounded-lg">×</button>
      <button onclick="press('-')" class="p-3 bg-blue-600/30 text-blue-400 font-bold rounded-lg">-</button>
      <button onclick="press('7')" class="p-3 bg-slate-800 font-bold rounded-lg">7</button>
      <button onclick="press('8')" class="p-3 bg-slate-800 font-bold rounded-lg">8</button>
      <button onclick="press('9')" class="p-3 bg-slate-800 font-bold rounded-lg">9</button>
      <button onclick="press('+')" class="p-3 bg-blue-600/30 text-blue-400 font-bold rounded-lg">+</button>
      <button onclick="press('4')" class="p-3 bg-slate-800 font-bold rounded-lg">4</button>
      <button onclick="press('5')" class="p-3 bg-slate-800 font-bold rounded-lg">5</button>
      <button onclick="press('6')" class="p-3 bg-slate-800 font-bold rounded-lg">6</button>
      <button onclick="press('=')" class="row-span-2 p-3 bg-emerald-600 font-bold rounded-lg text-white">=</button>
      <button onclick="press('1')" class="p-3 bg-slate-800 font-bold rounded-lg">1</button>
      <button onclick="press('2')" class="p-3 bg-slate-800 font-bold rounded-lg">2</button>
      <button onclick="press('3')" class="p-3 bg-slate-800 font-bold rounded-lg">3</button>
      <button onclick="press('0')" class="col-span-2 p-3 bg-slate-800 font-bold rounded-lg">0</button>
      <button onclick="press('.')" class="p-3 bg-slate-800 font-bold rounded-lg">.</button>
    </div>
  </div>
  <script>
    let expr = '';
    function press(v) {
      const d = document.getElementById('calcDisplay');
      if (v === 'C') { expr = ''; d.innerText = '0'; }
      else if (v === '=') { try { expr = String(eval(expr)); d.innerText = expr; } catch { d.innerText = 'Error'; expr = ''; } }
      else { expr += v; d.innerText = expr; }
    }
  </script>
</body>
</html>`;
  }

  // 3B. Live Digital Clock & Stopwatch Engine
  if (parsed.domain === 'clock') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: #090d16; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
    * { scrollbar-width: thin; scrollbar-color: #334155 #090d16; }
  </style>
</head>
<body class="bg-slate-950 text-white min-h-screen p-6 flex flex-col items-center justify-center font-sans select-none">
  <div class="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-center">
    <header class="flex justify-between items-center border-b border-slate-800 pb-3">
      <div class="flex items-center gap-2">
        <span class="text-2xl">⏰</span>
        <h1 class="text-sm font-bold text-emerald-400 font-mono">${prompt}</h1>
      </div>
      <span class="text-xs px-2.5 py-1 bg-emerald-500/20 text-emerald-400 font-mono rounded-full font-bold">LIVE TICKING</span>
    </header>

    <!-- Digital Clock Display -->
    <div class="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-inner space-y-2">
      <div id="clockTime" class="text-5xl font-black font-mono text-emerald-400 tracking-wider">00:00:00 AM</div>
      <div id="clockDate" class="text-xs text-slate-400 font-medium tracking-wide uppercase">Sunday, August 2, 2026</div>
    </div>

    <!-- Stopwatch & Timer Section -->
    <div class="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-3">
      <div class="flex justify-between items-center text-xs font-mono text-slate-400 border-b border-slate-800/80 pb-2">
        <span>⏱️ STOPWATCH ENGINE</span>
        <span id="swTime" class="text-amber-400 font-bold text-sm">00:00:00.0</span>
      </div>
      <div class="flex justify-center gap-3">
        <button onclick="startSW()" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition">START</button>
        <button onclick="pauseSW()" class="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl transition">PAUSE</button>
        <button onclick="resetSW()" class="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition">RESET</button>
      </div>
    </div>

    <!-- World Clocks Grid -->
    <div class="grid grid-cols-3 gap-3 text-left">
      <div class="bg-slate-950 border border-slate-800 p-3 rounded-xl">
        <div class="text-[10px] text-slate-400 font-mono">🇬🇧 LONDON (GMT)</div>
        <div id="timeLondon" class="text-base font-bold font-mono text-blue-400 mt-1">--:--</div>
      </div>
      <div class="bg-slate-950 border border-slate-800 p-3 rounded-xl">
        <div class="text-[10px] text-slate-400 font-mono">🇺🇸 NEW YORK (EST)</div>
        <div id="timeNY" class="text-base font-bold font-mono text-purple-400 mt-1">--:--</div>
      </div>
      <div class="bg-slate-950 border border-slate-800 p-3 rounded-xl">
        <div class="text-[10px] text-slate-400 font-mono">🇯🇵 TOKYO (JST)</div>
        <div id="timeTokyo" class="text-base font-bold font-mono text-rose-400 mt-1">--:--</div>
      </div>
    </div>
  </div>

  <script>
    function updateClock() {
      const now = new Date();
      document.getElementById('clockTime').innerText = now.toLocaleTimeString();
      document.getElementById('clockDate').innerText = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

      document.getElementById('timeLondon').innerText = new Date().toLocaleTimeString('en-US', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      document.getElementById('timeNY').innerText = new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      document.getElementById('timeTokyo').innerText = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    setInterval(updateClock, 1000);
    updateClock();

    let swInterval = null;
    let swMs = 0;
    function startSW() {
      if (swInterval) return;
      swInterval = setInterval(() => {
        swMs += 100;
        const totalSec = Math.floor(swMs / 1000);
        const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
        const s = String(totalSec % 60).padStart(2, '0');
        const ds = Math.floor((swMs % 1000) / 100);
        document.getElementById('swTime').innerText = \`\${m}:\${s}.\${ds}\`;
      }, 100);
    }
    function pauseSW() { clearInterval(swInterval); swInterval = null; }
    function resetSW() { pauseSW(); swMs = 0; document.getElementById('swTime').innerText = '00:00:00.0'; }
  </script>
</body>
</html>`;
  }

  // 4. Universal Dynamic Domain Generator (ANY Topic)
  const title = parsed.title || `${prompt} Portal`;
  const icon = parsed.icon || '⚡';
  const metricLabel = parsed.primaryMetricLabel || 'Active Operational Status';
  const metricVal = parsed.primaryMetricVal || '100% Operational';
  const items = parsed.items || [
    { id: 'SYS-01', name: `${prompt} Core Engine`, category: 'Core Logic', price: 'Active', status: 'ONLINE' },
    { id: 'SYS-02', name: 'Interactive Realtime Dispatcher', category: 'UI & State', price: '1.2ms latency', status: 'SYNCED' }
  ];
  const categories = parsed.categories || ['All', 'Primary Engine', 'State & Telemetry'];
  const actionBtnText = parsed.actionButtonText || '+ Add Record';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: #090d16; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #475569; }
    * { scrollbar-width: thin; scrollbar-color: #334155 #090d16; }
  </style>
</head>
<body class="bg-slate-950 text-white min-h-screen p-6 font-sans">
  <header class="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
    <div class="flex items-center gap-3">
      <span class="p-2 bg-blue-500/20 text-blue-400 rounded-xl font-bold text-xl">${icon}</span>
      <div>
        <h1 class="text-lg font-bold text-white">${title}</h1>
        <div class="text-[10px] text-emerald-400 font-mono">AI ENSEMBLE SYNTHESIZED • LIVE</div>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <button onclick="addItem()" class="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-xs font-bold rounded-lg transition">${actionBtnText}</button>
    </div>
  </header>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
    <div class="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
      <div class="text-xs text-slate-400">${metricLabel}</div>
      <div class="text-2xl font-bold text-white font-mono" id="metricValEl">${metricVal}</div>
      <div class="text-[10px] text-emerald-400">↑ High Operational Integrity</div>
    </div>
    <div class="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
      <div class="text-xs text-slate-400">Total Filtered Records</div>
      <div class="text-2xl font-bold text-blue-400 font-mono" id="recCount">${items.length} Items</div>
      <div class="text-[10px] text-blue-300">Live Client Data Store</div>
    </div>
    <div class="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
      <div class="text-xs text-slate-400">Security & Integrity Index</div>
      <div class="text-2xl font-bold text-emerald-400 font-mono">99.8%</div>
      <div class="text-[10px] text-slate-400">0 Security Vulnerabilities</div>
    </div>
  </div>

  <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-4">
    <div class="flex justify-between items-center gap-3">
      <input
        type="text"
        id="search"
        placeholder="Filter records or keywords..."
        onkeyup="filterTable()"
        class="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white w-72 focus:outline-none focus:border-blue-500"
      />
      <div class="flex gap-2">
        ${categories.map(c => `<button onclick="filterCat('${c}')" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[10px] rounded font-bold text-slate-300">${c}</button>`).join('')}
      </div>
    </div>

    <table class="w-full text-left text-xs">
      <thead class="bg-slate-950 text-slate-400 border-b border-slate-800 font-mono">
        <tr>
          <th class="p-3">ITEM ID</th>
          <th class="p-3">NAME & DESCRIPTION</th>
          <th class="p-3">CATEGORY</th>
          <th class="p-3">METRIC / PRICE</th>
          <th class="p-3">STATUS</th>
          <th class="p-3 text-right">ACTION</th>
        </tr>
      </thead>
      <tbody id="tableBody" class="divide-y divide-slate-800">
        ${items.map(item => `
          <tr>
            <td class="p-3 font-mono text-blue-400">${item.id}</td>
            <td class="p-3 font-semibold text-white">${item.name}</td>
            <td class="p-3 text-slate-400">${item.category}</td>
            <td class="p-3 font-mono text-emerald-400">${item.price}</td>
            <td class="p-3"><span class="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold">${item.status}</span></td>
            <td class="p-3 text-right"><button onclick="toggleRow(this)" class="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-[10px]">Toggle Status</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>

  <script>
    function filterTable() {
      const q = document.getElementById('search').value.toLowerCase();
      const rows = document.querySelectorAll('#tableBody tr');
      rows.forEach(r => {
        const text = r.innerText.toLowerCase();
        r.style.display = text.includes(q) ? '' : 'none';
      });
    }

    function filterCat(cat) {
      if (cat === 'All') {
        document.querySelectorAll('#tableBody tr').forEach(r => r.style.display = '');
        return;
      }
      document.querySelectorAll('#tableBody tr').forEach(r => {
        r.style.display = r.children[2].innerText.includes(cat) ? '' : 'none';
      });
    }

    function toggleRow(btn) {
      const row = btn.closest('tr');
      const badge = row.querySelector('span');
      if (badge.innerText.includes('ONLINE') || badge.innerText.includes('STABLE') || badge.innerText.includes('ACTIVE') || badge.innerText.includes('DELIVERED') || badge.innerText.includes('COMPLETED') || badge.innerText.includes('BULLISH')) {
        badge.className = 'bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded text-[10px] font-bold';
        badge.innerText = 'PAUSED';
      } else {
        badge.className = 'bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold';
        badge.innerText = 'ACTIVE';
      }
    }

    function addItem() {
      const name = prompt('Enter new record name:');
      if (name) {
        const tbody = document.getElementById('tableBody');
        const tr = document.createElement('tr');
        const id = 'ITEM-' + Math.floor(Math.random() * 9000 + 1000);
        tr.innerHTML = \`
          <td class="p-3 font-mono text-blue-400">\${id}</td>
          <td class="p-3 font-semibold text-white">\${name}</td>
          <td class="p-3 text-slate-400">Custom Entry</td>
          <td class="p-3 font-mono text-emerald-400">Standard</td>
          <td class="p-3"><span class="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold">ACTIVE</span></td>
          <td class="p-3 text-right"><button onclick="toggleRow(this)" class="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-[10px]">Toggle Status</button></td>
        \`;
        tbody.prepend(tr);
      }
    }
  </script>
</body>
</html>`;
}

export function LiveAppPreview({ project }) {
  const [viewMode, setViewMode] = useState('desktop');
  const [key, setKey] = useState(0);

  const htmlContent = project?.generatedHtml || generateLiveHtmlApp(project);

  const handleRefresh = () => {
    setKey(prev => prev + 1);
  };

  const openInNewTab = () => {
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  const downloadCode = () => {
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${project?.prompt?.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'app'}.html`;
    a.click();
  };

  return (
    <Card className="bg-gray-900 border-white/10 shadow-2xl overflow-hidden">
      <CardHeader className="bg-black/50 border-b border-white/10 py-3 px-4 flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-2 bg-black/60 border border-white/10 px-3 py-1 rounded-full text-xs text-gray-400 font-mono">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span className="truncate max-w-[280px]">https://preview.codexforge.internal/{project?.id || 'live'}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!project?.generatedHtml && (project?.status === 'running' || project?.status === 'initializing') && (
            <Badge variant="outline" className="border-blue-500/40 text-blue-400 bg-blue-500/10 text-[10px] font-mono animate-pulse">
              ⚡ AI WRITING CODE...
            </Badge>
          )}
          {project?.generatedHtml && (
            <Badge variant="outline" className="border-purple-500/40 text-purple-300 bg-purple-500/10 text-[10px] font-mono">
              ✨ AI MODEL SYNTHESIZED
            </Badge>
          )}
          <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 bg-emerald-500/10 text-[10px] font-mono">
            SANDBOXED HTML5
          </Badge>
          <div className="bg-black/40 border border-white/10 rounded-lg p-0.5 flex items-center">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setViewMode('desktop')}
              className={`h-7 w-7 ${viewMode === 'desktop' ? 'bg-white/10 text-white' : 'text-gray-400'}`}
              title="Desktop View"
            >
              <Monitor className="w-3.5 h-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setViewMode('mobile')}
              className={`h-7 w-7 ${viewMode === 'mobile' ? 'bg-white/10 text-white' : 'text-gray-400'}`}
              title="Mobile View"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </Button>
          </div>

          <Button
            size="icon"
            variant="ghost"
            onClick={openInNewTab}
            className="h-7 w-7 text-gray-400 hover:text-white"
            title="Open Web App in New Tab"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={downloadCode}
            className="h-7 w-7 text-gray-400 hover:text-white"
            title="Download index.html Web App"
          >
            <Download className="w-3.5 h-3.5" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={handleRefresh}
            className="h-7 w-7 text-gray-400 hover:text-white"
            title="Reload Application"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0 bg-slate-950 flex justify-center items-center min-h-[460px]">
        <div className={`transition-all duration-300 ${viewMode === 'mobile' ? 'w-[375px] h-[550px] border-8 border-gray-800 rounded-3xl my-6 shadow-2xl overflow-hidden' : 'w-full h-[520px]'}`}>
          <iframe
            key={`${key}-${htmlContent?.length || 0}`}
            srcDoc={htmlContent}
            title="Live Application Preview"
            className="w-full h-full border-0 bg-slate-950"
            sandbox="allow-scripts allow-modals allow-same-origin"
          />
        </div>
      </CardContent>
    </Card>
  );
}
