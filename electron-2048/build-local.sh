#!/bin/bash

# Local build script for testing builds on different platforms
# Usage: ./build-local.sh [mac|win|linux|all]

set -e

echo "🚀 2048 Industrial Edition - Local Build Script"
echo "================================================"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed. Please install Node.js and npm first.${NC}"
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo -e "${BLUE}📦 Installing dependencies...${NC}"
    npm install
fi

# Function to build for macOS
build_mac() {
    echo -e "${BLUE}🍎 Building for macOS...${NC}"
    npm run build:mac
    echo -e "${GREEN}✅ macOS build complete!${NC}"
    echo -e "   Output: dist/*.dmg, dist/*.zip"
}

# Function to build for Windows
build_win() {
    echo -e "${BLUE}🪟 Building for Windows...${NC}"
    npm run build:win
    echo -e "${GREEN}✅ Windows build complete!${NC}"
    echo -e "   Output: dist/*.exe"
}

# Function to build for Linux
build_linux() {
    echo -e "${BLUE}🐧 Building for Linux (AppImage)...${NC}"
    npm run build:linux
    echo -e "${GREEN}✅ Linux build complete!${NC}"
    echo -e "   Output: dist/*.AppImage, dist/*.deb"
}

# Parse command line argument
case "${1:-all}" in
    mac|macos)
        build_mac
        ;;
    win|windows)
        build_win
        ;;
    linux)
        build_linux
        ;;
    all)
        echo -e "${BLUE}🌍 Building for all platforms...${NC}"
        build_mac
        build_win
        build_linux
        echo -e "${GREEN}✅ All builds complete!${NC}"
        ;;
    *)
        echo -e "${RED}❌ Unknown platform: $1${NC}"
        echo "Usage: $0 [mac|win|linux|all]"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}🎉 Build process finished!${NC}"
echo "Check the 'dist/' directory for the built applications."
