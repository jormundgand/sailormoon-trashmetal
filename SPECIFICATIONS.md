# Sailor Moon Trashmetal - 2048 Game - Technical Specifications

## Overview
A browser-based implementation of the popular 2048 puzzle game with enhanced visual effects, advanced animations, and trashmetal industrial rock background music. Features include smooth tile sliding, 3D flip merge animations, pulsating tiles, and celebration effects for new highest tiles. Available as a web application (with Flask backend and Docker support) and Electron desktop app (cross-platform with comprehensive CI/CD).

## Game Mechanics

### Board Configuration
- **Grid Size**: 4x4 (16 cells total)
- **Initial State**: Two randomly placed tiles (either 2 or 4) at game start
- **Tile Generation**: 90% chance of spawning a 2, 10% chance of spawning a 4

### Game Rules
- **Objective**: Combine tiles with matching numbers to create higher-value tiles
- **Movement**: Tiles slide in the chosen direction (up, down, left, right) until they hit the edge or another tile
- **Merging**: When two tiles with the same value collide, they merge into one tile with double the value
- **Scoring**: Each merge adds the new tile's value to the player's score
- **New Tile**: After each valid move, a new tile (2 or 4) spawns in a random empty cell
- **Game Over**: Game ends when the board is full and no valid moves remain

### Controls
- **Arrow Keys**: Move tiles in four directions
  - Arrow Left: Move all tiles left
  - Arrow Right: Move all tiles right
  - Arrow Up: Move all tiles up
  - Arrow Down: Move all tiles down
- **New Game Button**: Resets the board and score
- **Try Again Button**: Appears on game over, resets the game
- **Music**: Nine Inch Nails style industrial rock plays automatically on first user interaction

## Visual Design

### Color Scheme
- **Background**: Static background image (background.png) featuring two anime characters (pink-haired on left, green-haired on right) with radial gradient overlay
- **Container**: Glassmorphism effect with frosted glass appearance
- **Grid**: Semi-transparent dark background with rounded corners, positioned relatively for absolute tile positioning

### Tile Colors (Gradient-based)
- **2**: Purple to violet gradient
- **4**: Pink to red gradient
- **8**: Blue to cyan gradient
- **16**: Green to turquoise gradient
- **32**: Pink to yellow gradient
- **64**: Cyan to deep purple gradient
- **128**: Light cyan to pink gradient
- **256**: Pink to light pink gradient
- **512**: Cream to peach gradient
- **1024**: Red to light blue gradient
- **2048**: Purple to blue gradient
- **4096**: Red to pink gradient

### Animations

#### Background Effects
1. **Static Background**: Background image with radial gradient overlay for depth

#### Tile Animations
1. **Slide Animation** (0.15s duration)
   - **Movement**: Smooth CSS transitions for left and top properties
   - **Timing**: Ease-in-out function
   - **Positioning**: Tiles positioned absolutely at (col * 110)px, (row * 110)px
   - **Duration**: Less than 1 second per move as requested

2. **3D Flip Merge Animation** (0.4s duration)
   - **Rotation**: Full 360° flip on Y-axis (rotateY)
   - **3D Depth**: translateZ(15px) at 90° and 270° points (15% of tile width for thickness effect)
   - **Scale**: Enlarges to 120% at midpoint (180°)
   - **Brightness**: Increases to 150% at midpoint for emphasis
   - **Glow**: Multi-layered white box-shadow at peak (50% progress)
   - **Timing**: Ease-in-out function
   - **Trigger**: Applied to tiles that merge during a move

3. **New Tile Appear Animation** (0.2s duration)
   - **Scale**: Grows from 0% to 100%
   - **Opacity**: Fades in from 0 to 1
   - **Timing**: Ease-in-out function

4. **Pulsate Animation** (0.5s cycle, continuous)
   - **Scale**: Oscillates from 1.1 to 1.0
   - **Frequency**: 2 pulses per second (twice per second)
   - **Glow Effect**: At maximum scale (1.1):
     - Brightness increases to 115%
     - Drop shadow glow: 0 0 8px rgba(255, 255, 255, 0.4)
   - **Timing**: Instant jump back to 1.1 at cycle end
   - **Application**: Applied to all tiles continuously

5. **Celebration Animation** (for new highest tile)
   - **Board Shake** (0.8s duration)
     - Multi-directional shake with rotation
     - Decreasing amplitude over time
   - **Golden Halo Glow** (1.2s duration)
     - Pulsing golden box-shadow
     - Multi-layered glow effect
     - Peak intensity at 50% progress
   - **Particle Burst**
     - 60 colored particles
     - Burst from board edges
     - 150-250px explosion radius
     - 1.2s duration
     - Colors: Tile color + gold, orange, hot pink, cyan, deep pink

#### Button Interactions
- **Hover Effect**: Buttons lift 2px and increase shadow intensity
- **Transition**: All button effects use 0.3s smooth transitions

### Typography
- **Title**: 60px, bold (900 weight), white with glow effect
- **Tile Numbers**: 25-35px depending on tile value (smaller for larger numbers)
- **Score Display**: 24px for values, 14px for labels

## Audio System

### Music Engine
- **Technology**: Web Audio API with real-time synthesis
- **Genre**: Power metal / heavy rock
- **Tempo**: 240 BPM (0.25s per beat)
- **Key**: E minor

### Instrumentation

#### 1. Drums
- **Kick Drum**
  - Frequency sweep: 150Hz → 40Hz
  - Duration: 0.15s
  - Volume: 0.4 (peak)
  - Plays on every beat

- **Hi-Hat**
  - Type: High-frequency white noise
  - Filter: High-pass at 7000Hz
  - Duration: 0.05s
  - Volume: 0.08
  - Plays on every beat

- **Snare**
  - Type: Filtered white noise + tonal component
  - Filter: High-pass at 2000Hz
  - Tone: 200Hz → 100Hz sweep
  - Duration: 0.1s
  - Volume: 0.2 (noise), 0.15 (tone)
  - Plays on beats 2 and 4 (backbeat pattern)

#### 2. Bass Guitar
- **Waveform**: Sawtooth (main) + Sine (sub-bass)
- **Frequency Range**: 61.74Hz - 92.50Hz (B1 - F#2)
- **Filter**: Low-pass at 300Hz, Q=3
- **Volume**: 0.25 (main), 0.2 (sub-bass)
- **Sub-bass**: One octave below main bass for depth

#### 3. Lead Guitar
- **Waveform**: Sawtooth (main) + Square (distortion)
- **Power Chords**: Two-note intervals (root + third)
- **Frequency Range**: 123.47Hz - 880Hz (B2 - A5)
- **Filter**: Low-pass at 2000Hz, Q=5
- **Volume**: 0.12 (main), 0.025 (distortion)
- **Effect**: Layered oscillators for heavy distortion

### Musical Structure
- **Pattern Length**: 16 beats (4 bars)
- **Chord Progression**: Em - Em - Dm - Bm - C - Dm - Em - Em (rhythm section)
- **Melody**: Higher octave variation over chord progression
- **Loop**: Continuous seamless loop when music is playing

## Data Persistence

### Local Storage
- **Best Score**: Stored in browser's localStorage under key 'best2048'
- **Persistence**: Best score survives page refreshes and browser restarts
- **Update Logic**: Best score updates automatically when current score exceeds it

## User Interface Layout

### Main Container
- **Position**: Centered on screen
- **Style**: Glassmorphism with backdrop blur
- **Padding**: 30px
- **Border**: 1px white semi-transparent border
- **Shadow**: Soft shadow for depth

### Layout Structure
```
┌─────────────────────────────────┐
│         2048 Title              │
│      Edition Subtitle           │
│   ┌──────────┐  ┌──────────┐   │
│   │  Score   │  │   Best   │   │
│   └──────────┘  └──────────┘   │
│                                 │
│   ┌──────────────────────┐     │
│   │                      │     │
│   │      4x4 Grid        │     │
│   │                      │     │
│   └──────────────────────┘     │
│                                 │
│      [New Game Button]         │
│   Use arrow keys to play       │
└─────────────────────────────────┘
```

### Game Board
- **Grid**: 4x4 cells with 10px gap
- **Cell Size**: 100x100px
- **Border Radius**: 8px for cells, 15px for board
- **Overlay**: Game over screen appears on top when game ends
- **Centered Layout**: Simple, focused design with no sidebars

## Game State Management

### Board Representation
- **Data Structure**: 2D array (4x4) of integers
- **Empty Cell**: Represented by 0
- **Tile Values**: Powers of 2 (2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096+)

### Move Logic
Each direction implements:
1. **Compression**: Remove empty spaces between tiles
2. **Merging**: Combine adjacent tiles with same value
3. **Tracking**: Record positions of merged tiles for animation (row, col, value)
4. **Validation**: Check if board state changed
5. **Animation Sequence**:
   - Update board state
   - Render tiles at new positions (triggers slide animation)
   - Wait 150ms for slide to complete
   - Apply merge flip animation to merged tiles
   - Wait 400ms for merge animation to complete
   - Add new random tile
   - Check for new highest tile (triggers celebration if achieved)
6. **Spawning**: Add new tile after animations complete

### Merge Tracking
- **Purpose**: Identify which tiles were just merged for animation
- **Method**: Store merge data as objects with {row, col, value}
- **Duration**: One move cycle (cleared on next move)
- **Usage**: Apply 'merging' CSS class for 3D flip animation
- **Animation Prevention**: isAnimating flag prevents moves during animation sequences

## Browser Compatibility

### Required Features
- ES6 JavaScript support
- CSS Grid layout
- CSS animations and transforms
- Web Audio API
- localStorage API
- Backdrop filter (for glassmorphism)

### Recommended Browsers
- Chrome 88+
- Firefox 94+
- Safari 15.4+
- Edge 88+

## Performance Considerations

### Audio Optimization
- **Oscillator Cleanup**: All oscillators are properly stopped and garbage collected
- **Timing**: Uses setTimeout for rhythm, AudioContext.currentTime for precise audio scheduling
- **Memory**: Noise buffers created once per drum hit, automatically cleaned up

### Visual Optimization
- **CSS Animations**: Hardware-accelerated transforms (scale, rotate)
- **Repaint**: Minimal DOM manipulation (full grid rebuild on each move)
- **Background**: CSS-only animations (no JavaScript overhead)

## Game Over Detection

### Algorithm
Checks two conditions:
1. **No Empty Cells**: All 16 cells contain tiles
2. **No Valid Merges**: No adjacent tiles (horizontal or vertical) have matching values

### Display
- **Overlay**: Semi-transparent overlay covers the board
- **Message**: "Game Over!" in large text
- **Action**: "Try Again" button to restart

## Responsive Design

### Viewport Settings
- Meta viewport configured for mobile devices
- Minimum padding: 20px on all sides

### Flexibility
- Container adapts to content
- Inline-block display for centering
- Flexbox layout for internal components

## Code Architecture

### Project Structure
```
hello-world/
├── app.py                    # Flask backend server
├── Dockerfile               # Docker container configuration
├── SPECIFICATIONS.md        # This document
├── templates/
│   └── game.html           # Main game HTML template
├── static/
│   ├── game.js             # Game logic, audio engine, event handlers
│   ├── style.css           # Visual styling and animations
│   └── background.png      # Anime character background image
└── electron-2048/          # Electron desktop application
    ├── package.json        # Electron build configuration
    ├── main.js             # Electron main process
    ├── preload.js          # Secure context bridge
    ├── renderer.js         # Renderer process logic
    ├── index.html          # Application HTML
    ├── static/             # Game assets (mirrored from web version)
    ├── assets/             # Application icons
    ├── .github/workflows/  # GitHub Actions CI/CD
    └── .gitea/workflows/   # Gitea Actions CI/CD
```

### File Structure (Web Version)
- **templates/game.html**: DOM structure and layout
- **static/style.css**: All visual styling and animations
- **static/game.js**: Game logic, audio engine, and event handlers
- **static/background.png**: Background image asset
- **app.py**: Flask server for web deployment

### Key Functions

#### Game Logic
- `initBoard()`: Initialize new game state
- `addRandomTile()`: Spawn new tile in random empty cell
- `updateBoard()`: Render current board state to DOM
- `move(direction)`: Process tile movement and merging
- `isGameOver()`: Check if game has ended
- `newGame()`: Reset the game to initial state

#### Audio System
- `playMusic()`: Initialize and start Nine Inch Nails style industrial rock music loop
- `stopMusic()`: Stop music playback
- Auto-starts on first user click (browser requirement for audio)
- Industrial rock features:
  - Heavy distorted bass synth with multiple oscillators
  - Heavy kick drums on downbeats (120 BPM)
  - Aggressive snare on backbeats
  - Industrial metallic hi-hats
  - Dark atmospheric pads
  - Drop-D style power chord progression (C2, A#1, G1)

#### Event Handlers
- Keyboard events: Arrow key detection with preventDefault
- Button clicks: New game button
- First click: Auto-starts background music

### Global State
- `board`: 2D array representing game state
- `score`: Current game score
- `best`: Best score (persisted)
- `musicPlaying`: Boolean music state
- `audioContext`: Web Audio API context
- `musicLoop`: setTimeout reference for music
- `highestTile`: Tracks highest tile value achieved (for celebration trigger)
- `isAnimating`: Boolean flag to prevent moves during animations

## Implemented Features

### Advanced Animations
- ✅ Smooth tile slide animations (0.15s)
- ✅ 3D flip merge animations with depth effect
- ✅ Continuous pulsate animation (2 pulses/second with glow)
- ✅ Celebration effects for new highest tiles
- ✅ Particle burst effects
- ✅ Golden halo glow animation

### Audio
- ✅ Nine Inch Nails style industrial rock music
- ✅ Auto-start on first user interaction
- ✅ Heavy distorted bass and drums
- ✅ Dark atmospheric pads

### Visual Effects
- ✅ Static background with anime characters
- ✅ Glassmorphism UI design
- ✅ Gradient-based tile colors
- ✅ Smooth animations with proper timing

## Deployment & Distribution

### Platform Implementations

#### 1. Web Application with Flask Backend
- **Technology**: HTML5, CSS3, JavaScript (ES6), Python Flask
- **Files**:
  - Frontend: static/game.js, static/style.css, static/background.png
  - Backend: app.py (Flask server)
  - Templates: templates/game.html
- **Deployment**:
  - Local: Python Flask development server (port 4242)
  - Docker: Containerized deployment with Dockerfile
  - Static hosting: Can serve static files from any web server
- **Compatibility**: Modern browsers with Web Audio API support
- **Docker Support**:
  - Base image: python:3.11-slim
  - Exposed port: 4242
  - Automatic Flask installation
  - Proper file permissions

#### 2. Electron Desktop Application
- **Technology**: Electron framework wrapping web version
- **Platform Support**: macOS, Windows, Linux
- **Features**:
  - Native application menus
  - Fullscreen mode by default
  - Secure architecture (context isolation, sandbox)
  - Auto-start music
  - Cross-platform builds via electron-builder
- **Files**:
  - main.js: Electron main process
  - preload.js: Secure context bridge
  - renderer.js: Renderer process logic
  - index.html: Application HTML
  - static/: Game assets (copied from web version)

### CI/CD Pipeline

#### Build Automation
- **Platforms**: GitHub Actions and Gitea Actions
- **Triggers**:
  - Push to main/master: Build all platforms
  - Pull requests: Build for testing
  - Version tags (v*): Build and create release

#### Build Targets

**macOS** (4 formats):
- DMG - Disk image installer
- ZIP - Compressed app bundle
- PKG - macOS installer package
- MAS - Mac App Store package

**Windows** (4 formats):
- NSIS - NSIS installer
- Portable - Portable executable
- MSI - Windows Installer package
- APPX - Windows Store package

**Linux** (6 formats):
- AppImage - Universal Linux app (primary)
- DEB - Debian/Ubuntu package
- RPM - Red Hat/Fedora/SUSE package
- SNAP - Snap package for Ubuntu
- Pacman - Arch Linux package
- TAR.GZ - Compressed tarball

#### Artifact Management
- **Retention**: 30 days for all build artifacts
- **Release**: Automatic GitHub/Gitea release creation on version tags
- **Distribution**: All formats attached to release

### Build Scripts
- **Local Testing**: `build-local.sh` for testing builds locally
- **Platform-Specific**: Individual npm scripts for each platform
- **All Platforms**: Single command to build for all targets

### Docker Deployment

#### Dockerfile Configuration
```dockerfile
FROM python:3.11-slim
WORKDIR /app

# Create non-root user for security
RUN useradd -m -u 1000 appuser && \
    chown -R appuser:appuser /app

# Install Flask before copying files (layer caching)
RUN pip install --no-cache-dir flask

# Copy application files with proper ownership
COPY --chown=appuser:appuser app.py /app/
COPY --chown=appuser:appuser templates/ /app/templates/
COPY --chown=appuser:appuser static/ /app/static/

# Switch to non-root user
USER appuser

EXPOSE 4242

# Python optimization environment variables
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

# Health check for container monitoring
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD python3 -c "import urllib.request; urllib.request.urlopen('http://localhost:4242').read()" || exit 1

CMD ["python3", "app.py"]
```

#### Docker Commands Reference

**Building:**
```bash
# Build image with tag
docker build -t 2048-game .

# Build with specific tag version
docker build -t 2048-game:1.0 .

# Build without cache (force rebuild)
docker build --no-cache -t 2048-game .

# Build and show build output
docker build -t 2048-game . --progress=plain
```

**Running:**
```bash
# Run container (foreground)
docker run -p 4242:4242 2048-game

# Run container (background/detached)
docker run -d -p 4242:4242 2048-game

# Run with custom name
docker run -d --name 2048-game -p 4242:4242 2048-game

# Run with auto-restart policy
docker run -d --name 2048-game --restart unless-stopped -p 4242:4242 2048-game

# Run with resource limits
docker run -d --name 2048-game -p 4242:4242 --memory="256m" --cpus="0.5" 2048-game

# Run with environment variables
docker run -d --name 2048-game -p 4242:4242 -e FLASK_ENV=production 2048-game
```

**Container Management:**
```bash
# List running containers
docker ps

# List all containers (including stopped)
docker ps -a

# Stop container
docker stop 2048-game

# Start stopped container
docker start 2048-game

# Restart container
docker restart 2048-game

# Remove container
docker rm 2048-game

# Force remove running container
docker rm -f 2048-game

# Stop and remove container
docker stop 2048-game && docker rm 2048-game
```

**Logs and Monitoring:**
```bash
# View logs
docker logs 2048-game

# Follow logs (live tail)
docker logs -f 2048-game

# View last 100 lines
docker logs --tail 100 2048-game

# View logs with timestamps
docker logs -t 2048-game

# Check container health status
docker inspect --format='{{.State.Health.Status}}' 2048-game

# View container stats (CPU, memory, network)
docker stats 2048-game

# View detailed container information
docker inspect 2048-game

# Execute command in running container
docker exec -it 2048-game /bin/bash

# Check container processes
docker top 2048-game
```

**Image Management:**
```bash
# List images
docker images

# Remove image
docker rmi 2048-game

# Remove unused images
docker image prune

# Remove all unused images
docker image prune -a

# Tag image
docker tag 2048-game:latest 2048-game:1.0

# Save image to tar file
docker save -o 2048-game.tar 2048-game

# Load image from tar file
docker load -i 2048-game.tar

# View image history
docker history 2048-game
```

**Docker Compose (Optional):**
```bash
# Create docker-compose.yml first, then:
docker-compose up -d
docker-compose down
docker-compose logs -f
docker-compose restart
```

**Cleanup:**
```bash
# Remove all stopped containers
docker container prune

# Remove all unused images
docker image prune -a

# Remove all unused volumes
docker volume prune

# Remove all unused networks
docker network prune

# Complete cleanup (containers, images, volumes, networks)
docker system prune -a --volumes

# View disk usage
docker system df
```

**Quick Start:**
```bash
# Build and run in one go
docker build -t 2048-game . && docker run -d --name 2048-game -p 4242:4242 2048-game

# Stop, remove, rebuild, and run
docker stop 2048-game; docker rm 2048-game; docker build -t 2048-game . && docker run -d --name 2048-game -p 4242:4242 2048-game

# Access game
open http://localhost:4242
```

#### Container Details
- **Base Image**: python:3.11-slim (minimal Python installation)
- **Working Directory**: /app
- **Exposed Port**: 4242
- **Dependencies**: Flask (installed via pip with --no-cache-dir)
- **User**: Non-root user (appuser, UID 1000) for security
- **File Ownership**: All files owned by appuser
- **Environment Variables**:
  - `PYTHONUNBUFFERED=1`: Ensures logs are immediately visible
  - `PYTHONDONTWRITEBYTECODE=1`: Prevents .pyc file creation
- **Health Check**: Automatic health monitoring every 30 seconds
- **Layer Caching**: Dependencies installed before application files for faster rebuilds

#### Security Features
- **Non-root User**: Application runs as unprivileged user (appuser)
- **Minimal Base Image**: Uses slim Python image to reduce attack surface
- **No Unnecessary Permissions**: Files have minimal required permissions
- **Health Monitoring**: Automatic container health checks

#### Optimization Features
- **Layer Caching**: Dependencies installed separately for faster rebuilds
- **No Cache Directory**: pip uses --no-cache-dir to reduce image size
- **Python Optimization**: Environment variables prevent bytecode and buffer output
- **Minimal Layers**: Combined RUN commands to reduce layer count

## Future Enhancement Possibilities

### Gameplay
- Undo move functionality
- Hint system
- Different board sizes (3x3, 5x5)
- Custom tile spawn probabilities
- Achievement system

### Visual
- Theme customization
- Mobile touch controls
- Responsive grid sizing
- Additional particle effects

### Audio
- Multiple music tracks
- Sound effects for moves and merges
- Volume controls
- Music selection menu

### Social
- Leaderboard system
- Share score functionality
- Multiplayer mode
- Daily challenges
