let board = [];
let score = 0;
let best = localStorage.getItem('best2048') || 0;
let musicPlaying = false;
let audioContext;
let musicLoop;
let highestTile = 0;
let isAnimating = false;

function initBoard() {
    board = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ];
    score = 0;
    document.getElementById('gameOver').classList.remove('show');
    addRandomTile();
    addRandomTile();
    updateBoard();
}

function addRandomTile() {
    const emptyCells = [];
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (board[i][j] === 0) {
                emptyCells.push({row: i, col: j});
            }
        }
    }
    if (emptyCells.length > 0) {
        const {row, col} = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        board[row][col] = Math.random() < 0.9 ? 2 : 4;
    }
}

function updateBoard() {
    const grid = document.getElementById('grid');
    grid.innerHTML = '';

    // Create empty cells
    for (let i = 0; i < 16; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        grid.appendChild(cell);
    }

    // Create tiles
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const value = board[i][j];
            if (value !== 0) {
                const tile = document.createElement('div');
                tile.className = 'tile';
                tile.textContent = value;
                tile.setAttribute('data-value', value);
                tile.style.left = (j * 110) + 'px';
                tile.style.top = (i * 110) + 'px';
                grid.appendChild(tile);
            }
        }
    }

    document.getElementById('score').textContent = score;
    document.getElementById('best').textContent = best;
}

function celebrateNewHighestTile(tileValue) {
    const gameBoard = document.querySelector('.game-board');
    const container = document.querySelector('.container');

    gameBoard.classList.add('celebrate');
    setTimeout(() => {
        gameBoard.classList.remove('celebrate');
    }, 1200);

    const boardRect = gameBoard.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    const colors = {
        2: '#667eea', 4: '#f093fb', 8: '#4facfe', 16: '#43e97b',
        32: '#fa709a', 64: '#30cfd0', 128: '#a8edea', 256: '#ff9a9e',
        512: '#ffecd2', 1024: '#ff6e7f', 2048: '#e0c3fc', 4096: '#f77062'
    };
    const celebrationColors = [
        colors[tileValue] || '#FFD700',
        '#FFD700', '#FFA500', '#FF69B4', '#00FFFF', '#FF1493'
    ];

    const particleCount = 60;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'celebration-particle';
        const color = celebrationColors[Math.floor(Math.random() * celebrationColors.length)];
        particle.style.backgroundColor = color;
        particle.style.color = color;

        const side = i % 4;
        let startX, startY;
        const relativeLeft = boardRect.left - containerRect.left;
        const relativeTop = boardRect.top - containerRect.top;

        if (side === 0) {
            startX = relativeLeft + (boardRect.width * (i / particleCount));
            startY = relativeTop;
        } else if (side === 1) {
            startX = relativeLeft + boardRect.width;
            startY = relativeTop + (boardRect.height * (i / particleCount));
        } else if (side === 2) {
            startX = relativeLeft + (boardRect.width * (i / particleCount));
            startY = relativeTop + boardRect.height;
        } else {
            startX = relativeLeft;
            startY = relativeTop + (boardRect.height * (i / particleCount));
        }

        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';

        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = 150 + Math.random() * 100;
        const ctx = Math.cos(angle) * distance;
        const cty = Math.sin(angle) * distance;

        particle.style.setProperty('--ctx', ctx + 'px');
        particle.style.setProperty('--cty', cty + 'px');

        container.appendChild(particle);
        setTimeout(() => particle.remove(), 1200);
    }
}

async function move(direction) {
    if (isAnimating) return;

    const oldBoard = JSON.stringify(board);
    const newBoard = JSON.parse(oldBoard);
    let moved = false;
    const merges = [];

    if (direction === 'left') {
        for (let i = 0; i < 4; i++) {
            const row = board[i].filter(val => val !== 0);
            let targetCol = 0;
            for (let j = 0; j < row.length - 1; j++) {
                if (row[j] === row[j + 1]) {
                    row[j] *= 2;
                    score += row[j];
                    merges.push({row: i, col: targetCol, value: row[j]});
                    row.splice(j + 1, 1);
                }
                targetCol++;
            }
            while (row.length < 4) row.push(0);
            newBoard[i] = row;
        }
    } else if (direction === 'right') {
        for (let i = 0; i < 4; i++) {
            const row = board[i].filter(val => val !== 0);
            let targetCol = 3;
            for (let j = row.length - 1; j > 0; j--) {
                if (row[j] === row[j - 1]) {
                    row[j] *= 2;
                    score += row[j];
                    merges.push({row: i, col: targetCol, value: row[j]});
                    row.splice(j - 1, 1);
                    j--;
                }
                targetCol--;
            }
            while (row.length < 4) row.unshift(0);
            newBoard[i] = row;
        }
    } else if (direction === 'up') {
        for (let j = 0; j < 4; j++) {
            const col = [];
            for (let i = 0; i < 4; i++) {
                if (board[i][j] !== 0) col.push(board[i][j]);
            }
            let targetRow = 0;
            for (let i = 0; i < col.length - 1; i++) {
                if (col[i] === col[i + 1]) {
                    col[i] *= 2;
                    score += col[i];
                    merges.push({row: targetRow, col: j, value: col[i]});
                    col.splice(i + 1, 1);
                }
                targetRow++;
            }
            while (col.length < 4) col.push(0);
            for (let i = 0; i < 4; i++) {
                newBoard[i][j] = col[i];
            }
        }
    } else if (direction === 'down') {
        for (let j = 0; j < 4; j++) {
            const col = [];
            for (let i = 0; i < 4; i++) {
                if (board[i][j] !== 0) col.push(board[i][j]);
            }
            let targetRow = 3;
            for (let i = col.length - 1; i > 0; i--) {
                if (col[i] === col[i - 1]) {
                    col[i] *= 2;
                    score += col[i];
                    merges.push({row: targetRow, col: j, value: col[i]});
                    col.splice(i - 1, 1);
                    i--;
                }
                targetRow--;
            }
            while (col.length < 4) col.unshift(0);
            for (let i = 0; i < 4; i++) {
                newBoard[i][j] = col[i];
            }
        }
    }

    if (oldBoard !== JSON.stringify(newBoard)) {
        moved = true;
        isAnimating = true;

        // Animate slide
        board = newBoard;
        updateBoard();

        // Wait for slide animation
        await new Promise(resolve => setTimeout(resolve, 150));

        // Apply merge animations
        if (merges.length > 0) {
            const grid = document.getElementById('grid');
            merges.forEach(merge => {
                const tiles = grid.querySelectorAll('.tile');
                tiles.forEach(tile => {
                    const tileLeft = parseInt(tile.style.left);
                    const tileTop = parseInt(tile.style.top);
                    const mergeLeft = merge.col * 110;
                    const mergeTop = merge.row * 110;

                    if (tileLeft === mergeLeft && tileTop === mergeTop &&
                        parseInt(tile.getAttribute('data-value')) === merge.value) {
                        tile.classList.add('merging');
                    }
                });
            });

            // Wait for merge animation
            await new Promise(resolve => setTimeout(resolve, 400));
        }

        // Add new tile
        addRandomTile();
        updateBoard();

        // Check for new highest tile
        let currentHighest = 0;
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (board[i][j] > currentHighest) {
                    currentHighest = board[i][j];
                }
            }
        }

        if (currentHighest > highestTile) {
            highestTile = currentHighest;
            celebrateNewHighestTile(currentHighest);
        }

        if (score > best) {
            best = score;
            localStorage.setItem('best2048', best);
        }

        if (isGameOver()) {
            document.getElementById('gameOver').classList.add('show');
        }

        isAnimating = false;
    }
}

function isGameOver() {
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (board[i][j] === 0) return false;
            if (j < 3 && board[i][j] === board[i][j + 1]) return false;
            if (i < 3 && board[i][j] === board[i + 1][j]) return false;
        }
    }
    return true;
}

function newGame() {
    highestTile = 0;
    initBoard();
}

function playMusic() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    musicPlaying = true;

    const bassNotes = [
        65.41,  // C2
        58.27,  // A#1
        49.00,  // G1
        58.27,  // A#1
    ];

    let beatCount = 0;
    const beatsPerBar = 16;
    const bpm = 120;
    const beatDuration = 60 / bpm / 4;

    function playBeat() {
        if (!musicPlaying) return;

        const now = audioContext.currentTime;
        const beat = beatCount % beatsPerBar;
        const bar = Math.floor(beatCount / beatsPerBar);

        if (beat % 4 === 0) {
            const bassFreq = bassNotes[Math.floor(beat / 4) % bassNotes.length];

            for (let i = 0; i < 3; i++) {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                const distortion = audioContext.createWaveShaper();
                const filter = audioContext.createBiquadFilter();

                const curve = new Float32Array(256);
                for (let j = 0; j < 256; j++) {
                    const x = (j - 128) / 128;
                    curve[j] = Math.tanh(x * 5) * 0.8;
                }
                distortion.curve = curve;

                osc.connect(distortion);
                distortion.connect(filter);
                filter.connect(gain);
                gain.connect(audioContext.destination);

                osc.frequency.value = bassFreq * (i === 0 ? 1 : i === 1 ? 2 : 1.5);
                osc.type = i === 0 ? 'sawtooth' : 'square';

                filter.type = 'lowpass';
                filter.frequency.value = 400 + (beat % 4) * 100;
                filter.Q.value = 8;

                const volume = i === 0 ? 0.15 : 0.08;
                gain.gain.setValueAtTime(0, now);
                gain.gain.linearRampToValueAtTime(volume, now + 0.01);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

                osc.start(now);
                osc.stop(now + 0.5);
            }
        }

        if (beat % 2 === 0) {
            const noise = audioContext.createBufferSource();
            const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.05, audioContext.sampleRate);
            const output = noiseBuffer.getChannelData(0);
            for (let i = 0; i < output.length; i++) {
                output[i] = Math.random() * 2 - 1;
            }
            noise.buffer = noiseBuffer;

            const noiseGain = audioContext.createGain();
            const noiseFilter = audioContext.createBiquadFilter();

            noise.connect(noiseFilter);
            noiseFilter.connect(noiseGain);
            noiseGain.connect(audioContext.destination);

            noiseFilter.type = 'highpass';
            noiseFilter.frequency.value = 8000;

            noiseGain.gain.setValueAtTime(0.08, now);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

            noise.start(now);
        }

        if (beat === 0 || beat === 8) {
            const kick = audioContext.createOscillator();
            const kickGain = audioContext.createGain();

            kick.connect(kickGain);
            kickGain.connect(audioContext.destination);

            kick.frequency.setValueAtTime(150, now);
            kick.frequency.exponentialRampToValueAtTime(40, now + 0.1);
            kick.type = 'sine';

            kickGain.gain.setValueAtTime(0.4, now);
            kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

            kick.start(now);
            kick.stop(now + 0.3);
        }

        if (beat === 4 || beat === 12) {
            const snare = audioContext.createBufferSource();
            const snareBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.1, audioContext.sampleRate);
            const output = snareBuffer.getChannelData(0);
            for (let i = 0; i < output.length; i++) {
                output[i] = Math.random() * 2 - 1;
            }
            snare.buffer = snareBuffer;

            const snareGain = audioContext.createGain();
            const snareFilter = audioContext.createBiquadFilter();

            snare.connect(snareFilter);
            snareFilter.connect(snareGain);
            snareGain.connect(audioContext.destination);

            snareFilter.type = 'highpass';
            snareFilter.frequency.value = 2000;

            snareGain.gain.setValueAtTime(0.25, now);
            snareGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

            snare.start(now);
        }

        if (beat === 0) {
            const padFreq = bassNotes[bar % bassNotes.length] * 4;

            const pad = audioContext.createOscillator();
            const padGain = audioContext.createGain();
            const padFilter = audioContext.createBiquadFilter();

            pad.connect(padFilter);
            padFilter.connect(padGain);
            padGain.connect(audioContext.destination);

            pad.frequency.value = padFreq;
            pad.type = 'triangle';

            padFilter.type = 'lowpass';
            padFilter.frequency.value = 800;
            padFilter.Q.value = 5;

            padGain.gain.setValueAtTime(0, now);
            padGain.gain.linearRampToValueAtTime(0.05, now + 0.5);
            padGain.gain.linearRampToValueAtTime(0.05, now + 3.5);
            padGain.gain.linearRampToValueAtTime(0, now + 4);

            pad.start(now);
            pad.stop(now + 4);
        }

        beatCount++;
        musicLoop = setTimeout(playBeat, beatDuration * 1000);
    }

    playBeat();
}

function stopMusic() {
    musicPlaying = false;
    if (musicLoop) {
        clearTimeout(musicLoop);
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        move('left');
    } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        move('right');
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        move('up');
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        move('down');
    }
});

initBoard();

document.addEventListener('click', function startMusicOnClick() {
    if (!musicPlaying) {
        playMusic();
    }
    document.removeEventListener('click', startMusicOnClick);
}, { once: true });
