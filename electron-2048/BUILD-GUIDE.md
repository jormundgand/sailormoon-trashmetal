# Quick Build Guide

## 🚀 Quick Start

### Local Development
```bash
npm install
npm start
```

### Build for Current Platform
```bash
./build-local.sh
```

## 📦 Platform-Specific Builds

### macOS
```bash
npm run build:mac
# Output: dist/*.dmg, dist/*.zip
```

### Windows
```bash
npm run build:win
# Output: dist/*.exe
```

### Linux (AppImage)
```bash
npm run build:linux
# Output: dist/*.AppImage, dist/*.deb
```

## 🔄 CI/CD Pipeline

### Automatic Builds

**On Push to main/master:**
- ✅ Builds all platforms
- ✅ Uploads artifacts (30-day retention)

**On Version Tag (v*):**
- ✅ Builds all platforms
- ✅ Creates GitHub release
- ✅ Attaches all builds to release

### Creating a Release

1. Update version in `package.json`
2. Commit: `git commit -am "Release v1.0.0"`
3. Tag: `git tag v1.0.0`
4. Push: `git push origin v1.0.0`
5. Wait for CI/CD to complete
6. Download from Releases page

## 📋 Build Outputs

| Platform | Format | Description |
|----------|--------|-------------|
| macOS | `.dmg` | Disk image installer |
| macOS | `.zip` | Compressed app bundle |
| Windows | `.exe` | NSIS installer |
| Windows | `.exe` | Portable executable |
| Linux | `.AppImage` | Universal Linux app (primary) |
| Linux | `.deb` | Debian/Ubuntu package |

## 🐧 Why AppImage for Linux?

- ✅ Runs on all Linux distributions
- ✅ No installation required
- ✅ Self-contained with dependencies
- ✅ Portable and easy to distribute
- ✅ Single file download

## 🛠️ Build Script Options

```bash
# Build for specific platform
./build-local.sh mac
./build-local.sh win
./build-local.sh linux

# Build for all platforms
./build-local.sh all
```

## 📁 Output Directory

All builds are placed in the `dist/` directory:
```
dist/
├── 2048-Industrial-Edition-1.0.0.dmg
├── 2048-Industrial-Edition-1.0.0-mac.zip
├── 2048-Industrial-Edition-Setup-1.0.0.exe
├── 2048-Industrial-Edition-1.0.0.AppImage
└── 2048-industrial-edition_1.0.0_amd64.deb
```

## 🔍 Troubleshooting

### Build fails?
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Need clean build?
```bash
rm -rf dist/
npm run build
```

### Linux build issues?
Install system dependencies:
```bash
sudo apt-get install libgtk-3-0 libnotify4 libnss3 libxss1 libxtst6
```

## 📚 More Information

- Full CI/CD documentation: [CI-CD.md](CI-CD.md)
- Application documentation: [README.md](README.md)
- electron-builder docs: https://www.electron.build/
