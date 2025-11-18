# 2048 Game - Electron Desktop Application

A cross-platform desktop application wrapper for the 2048 puzzle game with Nine Inch Nails style industrial rock music, built with Electron.

## Features

### Core Gameplay
- Classic 2048 game mechanics
- 4x4 grid with tile merging
- Score tracking with persistent best score
- Game over detection
- Keyboard controls (arrow keys)

### Visual Effects
- **Gradient-based tile colors**: Each tile value has a unique gradient
- **Advanced animations**:
  - Smooth tile slide animations (150ms)
  - 3D flip merge animations (400ms)
  - New tile appear animations (200ms)
  - Continuous pulsate effect (2 pulses per second with glow)
- **Celebration effects**: Board shake, particle burst, golden halo, and eye sparkles for new highest tiles
- **Glassmorphism UI**: Frosted glass effect with backdrop blur
- **Static background**: Anime characters with radial gradient overlay

### Audio
- Nine Inch Nails style industrial rock music
- Synthesized drums, bass, and atmospheric pads
- 120 BPM tempo
- Auto-start on application launch

### Desktop Features
- **Native application**: Runs as a standalone desktop app
- **Cross-platform**: Works on macOS, Windows, and Linux
- **Application menu**: Game controls and keyboard shortcuts
- **Persistent storage**: Best score saved locally
- **No browser required**: Fully self-contained application

## Requirements

### Development
- Node.js 16.x or higher
- npm or yarn

### Runtime
- No additional requirements - the built application is self-contained

## Installation

### Install Dependencies

```bash
cd electron-2048
npm install
```

## Running the Application

### Development Mode

```bash
npm start
```

This will launch the Electron application in development mode.

## Building Distributables

### Build for Current Platform

```bash
npm run build
```

### Build for Specific Platforms

```bash
# macOS
npm run build:mac

# Windows
npm run build:win

# Linux
npm run build:linux
```

Built applications will be in the `dist/` directory.

## Project Structure

```
electron-2048/
├── package.json           # Project configuration and dependencies
├── main.js               # Electron main process
├── preload.js            # Preload script for secure IPC
├── renderer.js           # Renderer process scripts
├── index.html            # Main HTML file
├── static/               # Static assets from web version
│   ├── style.css        # All styling and animations
│   ├── game.js          # Game logic
│   └── background.png   # Background image
├── assets/              # Application assets
│   └── icon.png         # Application icon
└── README.md            # This file
```

## Application Menu

### Game Menu
- **New Game** (Cmd/Ctrl+N): Start a new game
- **Quit** (Cmd/Ctrl+Q): Exit the application

### View Menu
- **Reload**: Reload the application
- **Toggle Developer Tools**: Open DevTools for debugging
- **Zoom controls**: Adjust zoom level
- **Toggle Fullscreen**: Enter/exit fullscreen mode

### Help Menu
- **About**: Display application information

## Game Controls

- **Arrow Keys**: Move tiles (Up, Down, Left, Right)
- **Cmd/Ctrl+N**: New game
- **Cmd/Ctrl+Q**: Quit application

## Features

### Animations
1. **Pulsate Effect** (0.5s cycle)
   - Tiles scale from 1.1 to 1.0
   - Subtle glow effect at maximum scale
   - Brightness increases to 115%
   - Drop shadow glow

2. **Slide Animation** (0.15s)
   - Smooth tile movement
   - Ease-in-out timing

3. **3D Flip Merge** (0.4s)
   - Full 360° rotation on Y-axis
   - 3D depth effect (translateZ)
   - Scale to 120% at midpoint
   - Brightness and glow effects

4. **Celebration** (for new highest tiles)
   - Board shake with rotation
   - Golden halo glow
   - 60 particle burst from edges
   - Eye sparkles on background characters

## Technical Details

### Electron Configuration
- **Node Integration**: Disabled for security
- **Context Isolation**: Enabled
- **Sandbox**: Enabled
- **Preload Script**: Used for secure IPC communication

### Security
- Content Security Policy (CSP) implemented
- No remote content loading
- Secure IPC communication via context bridge
- Sandboxed renderer process

### Data Persistence
- Best score stored in localStorage
- Persists across application restarts
- Platform-specific storage location

## Building from Source

1. Clone the repository
2. Navigate to electron-2048 directory
3. Install dependencies: `npm install`
4. Run in development: `npm start`
5. Build distributables: `npm run build`

## Distribution

### macOS
- DMG installer
- ZIP archive
- Code signing recommended for distribution

### Windows
- NSIS installer
- Portable executable
- Code signing recommended for distribution

### Linux
- AppImage (universal)
- DEB package (Debian/Ubuntu)
- RPM package (optional)

## Troubleshooting

### Application won't start
- Ensure Node.js is installed
- Run `npm install` to install dependencies
- Check console for error messages

### Audio not playing
- Audio starts automatically after a short delay
- Check system volume settings
- Ensure audio permissions are granted

### Best score not saving
- Check localStorage is enabled
- Verify write permissions in application data directory

## Development

### Adding Features
1. Modify game logic in `static/game.js`
2. Update styles in `static/style.css`
3. Adjust Electron settings in `main.js`

### Debugging
- Press Cmd/Ctrl+Shift+I to open DevTools
- Use `console.log()` for debugging
- Check main process logs in terminal

## License

This is a demonstration project created for educational purposes.

## Credits

- Original 2048 game by Gabriele Cirulli
- Electron wrapper with enhanced features
- Nine Inch Nails inspired audio design
- Anime character background artwork

## Version History

### 1.0.0 (Current)
- Initial Electron desktop application release
- Full feature parity with web version
- Cross-platform support
- Native application menus
- Auto-start music
- Persistent best score
