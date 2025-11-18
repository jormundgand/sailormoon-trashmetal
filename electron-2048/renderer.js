// Listen for new game command from menu
if (window.electron) {
    window.electron.onNewGame(() => {
        if (typeof newGame === 'function') {
            newGame();
        }
    });
}

// Auto-start music on load
window.addEventListener('load', () => {
    // Give the page a moment to fully load
    setTimeout(() => {
        if (typeof playMusic === 'function' && !musicPlaying) {
            playMusic();
        }
    }, 500);
});
