# CI/CD Build Pipeline Documentation

This document describes the Gitea CI/CD pipeline for building the 2048 Industrial Edition Electron application across multiple platforms.

## Overview

The build pipeline automatically builds the application for three platforms:
- **macOS**: DMG and ZIP packages
- **Windows**: NSIS installer and portable executable
- **Linux**: AppImage and DEB package

## Pipeline Structure

### Workflow File Location
`.gitea/workflows/build.yml`

### Trigger Events

The pipeline is triggered on:
1. **Push to main/master branch**: Builds all platforms
2. **Pull requests**: Builds all platforms for testing
3. **Version tags** (v*): Builds all platforms and creates a release

## Build Jobs

### 1. macOS Build (`build-macos`)

**Runner**: `macos-latest`

**Steps**:
1. Checkout code
2. Setup Node.js 18 with npm cache
3. Install dependencies (`npm ci`)
4. Build macOS application
5. Upload artifacts (DMG and ZIP files)

**Output**:
- `*.dmg` - macOS disk image installer
- `*.zip` - Compressed macOS application

**Artifacts Retention**: 30 days

### 2. Windows Build (`build-windows`)

**Runner**: `windows-latest`

**Steps**:
1. Checkout code
2. Setup Node.js 18 with npm cache
3. Install dependencies (`npm ci`)
4. Build Windows application
5. Upload artifacts (EXE and MSI files)

**Output**:
- `*.exe` - NSIS installer
- `*.msi` - Windows Installer package (if configured)

**Artifacts Retention**: 30 days

### 3. Linux Build (`build-linux`)

**Runner**: `ubuntu-latest`

**Steps**:
1. Checkout code
2. Setup Node.js 18 with npm cache
3. Install system dependencies (GTK, libnotify, etc.)
4. Install dependencies (`npm ci`)
5. Build Linux application (AppImage primary)
6. Upload artifacts (AppImage and DEB files)

**Output**:
- `*.AppImage` - Universal Linux application (primary)
- `*.deb` - Debian/Ubuntu package

**System Dependencies**:
```bash
libgtk-3-0 libnotify4 libnss3 libxss1 libxtst6
xdg-utils libatspi2.0-0 libdrm2 libgbm1 libxcb-dri3-0
```

**Artifacts Retention**: 30 days

### 4. Release Job (`release`)

**Runner**: `ubuntu-latest`

**Trigger**: Only runs on version tags (e.g., `v1.0.0`)

**Dependencies**: Requires all build jobs to complete successfully

**Steps**:
1. Checkout code
2. Download all build artifacts
3. Create GitHub/Gitea release
4. Upload all platform builds to release
5. Generate release notes automatically

## Local Development

### Local Build Script

Use the provided `build-local.sh` script for local testing:

```bash
# Build for current platform
./build-local.sh

# Build for specific platform
./build-local.sh mac
./build-local.sh win
./build-local.sh linux

# Build for all platforms
./build-local.sh all
```

### Manual Build Commands

```bash
# Install dependencies
npm install

# Build for macOS
npm run build:mac

# Build for Windows
npm run build:win

# Build for Linux (AppImage + DEB)
npm run build:linux

# Build for all platforms
npm run build
```

## Configuration

### electron-builder Configuration

Located in `package.json` under the `build` key:

```json
{
  "build": {
    "appId": "com.game2048.industrial",
    "productName": "2048 Industrial Edition",
    "mac": {
      "category": "public.app-category.games",
      "icon": "assets/icon.icns",
      "target": ["dmg", "zip"]
    },
    "win": {
      "icon": "assets/icon.ico",
      "target": ["nsis", "portable"]
    },
    "linux": {
      "icon": "assets/icon.png",
      "target": ["AppImage", "deb"],
      "category": "Game"
    }
  }
}
```

### Linux AppImage Configuration

The Linux build prioritizes AppImage format for maximum compatibility:
- **AppImage**: Universal Linux package that runs on all distributions
- **DEB**: Additional package for Debian/Ubuntu users

AppImage benefits:
- No installation required
- Runs on any Linux distribution
- Self-contained with all dependencies
- Portable and easy to distribute

## Release Process

### Creating a Release

1. **Update version** in `package.json`:
   ```json
   {
     "version": "1.0.0"
   }
   ```

2. **Commit changes**:
   ```bash
   git add package.json
   git commit -m "Release v1.0.0"
   ```

3. **Create and push tag**:
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

4. **Pipeline automatically**:
   - Builds all platforms
   - Creates release
   - Uploads all artifacts
   - Generates release notes

### Version Naming Convention

Follow semantic versioning:
- `v1.0.0` - Major release
- `v1.1.0` - Minor release (new features)
- `v1.0.1` - Patch release (bug fixes)

## Artifacts

### Download Locations

After a successful build:

1. **Pull Request/Branch Builds**:
   - Navigate to Actions tab
   - Select the workflow run
   - Download artifacts from the artifacts section

2. **Release Builds**:
   - Navigate to Releases page
   - Download platform-specific builds

### Artifact Structure

```
artifacts/
├── macos-build/
│   ├── 2048-Industrial-Edition-1.0.0.dmg
│   └── 2048-Industrial-Edition-1.0.0-mac.zip
├── windows-build/
│   ├── 2048-Industrial-Edition-Setup-1.0.0.exe
│   └── 2048-Industrial-Edition-1.0.0-win.exe
└── linux-build/
    ├── 2048-Industrial-Edition-1.0.0.AppImage
    └── 2048-industrial-edition_1.0.0_amd64.deb
```

## Troubleshooting

### Build Failures

#### macOS Build Issues
- **Code signing**: Builds are unsigned by default
- **Notarization**: Not configured (requires Apple Developer account)
- **Solution**: For distribution, configure signing in `package.json`

#### Windows Build Issues
- **Code signing**: Builds are unsigned by default
- **SmartScreen warning**: Users may see warnings on unsigned apps
- **Solution**: For distribution, configure code signing certificate

#### Linux Build Issues
- **Missing dependencies**: Ensure all system dependencies are installed
- **AppImage creation fails**: Check electron-builder version compatibility
- **Solution**: Update electron-builder or add missing dependencies

### Common Issues

1. **npm ci fails**:
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` to regenerate lock file

2. **Build artifacts missing**:
   - Check build logs for errors
   - Verify `dist/` directory contents
   - Ensure file patterns in workflow match output files

3. **Release creation fails**:
   - Verify tag format matches `v*` pattern
   - Check GitHub token permissions
   - Ensure all build jobs completed successfully

## Security Considerations

### Secrets Required

- `GITHUB_TOKEN`: Automatically provided by Gitea/GitHub
- No additional secrets required for basic builds

### Code Signing (Optional)

For production releases, configure code signing:

**macOS**:
```json
{
  "mac": {
    "identity": "Developer ID Application: Your Name (TEAM_ID)"
  }
}
```

**Windows**:
```json
{
  "win": {
    "certificateFile": "path/to/certificate.pfx",
    "certificatePassword": "${env.CERT_PASSWORD}"
  }
}
```

Add `CERT_PASSWORD` to Gitea secrets.

## Performance Optimization

### Build Time Optimization

1. **npm cache**: Enabled in workflow
2. **Parallel builds**: Jobs run in parallel
3. **Artifact compression**: Automatic by GitHub Actions

### Typical Build Times

- macOS: 5-8 minutes
- Windows: 6-10 minutes
- Linux: 4-7 minutes
- Total (parallel): ~10 minutes

## Monitoring

### Build Status

Check build status:
1. Repository Actions tab
2. Commit status checks
3. Release page for successful releases

### Notifications

Configure Gitea notifications for:
- Build failures
- Successful releases
- Pull request build completion

## Maintenance

### Regular Updates

Update dependencies regularly:

```bash
# Check for updates
npm outdated

# Update electron
npm update electron

# Update electron-builder
npm update electron-builder
```

### Testing Builds

Before releasing:
1. Test builds locally with `build-local.sh`
2. Create a pre-release tag (e.g., `v1.0.0-beta.1`)
3. Test downloaded artifacts on target platforms
4. Create final release tag

## Support

For issues with:
- **electron-builder**: https://www.electron.build/
- **Electron**: https://www.electronjs.org/
- **Gitea Actions**: https://docs.gitea.io/

## Changelog

### v1.0.0
- Initial CI/CD pipeline
- Multi-platform builds (macOS, Windows, Linux)
- AppImage as primary Linux format
- Automatic release creation
- Artifact retention (30 days)
