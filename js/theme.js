const QuizTheme = (() => {
    const themes = [
        { id: 'dark', name: 'тёмная', icon: '🌙' },
        { id: 'light', name: 'светлая', icon: '☀️' },
        { id: 'new-year', name: 'новогодняя', icon: '❄️' }
    ];

    function update(storageKey, button, advance = false) {
        const saved = QuizStorage.getItem(storageKey);
        const savedIndex = Math.max(0, themes.findIndex(theme => theme.id === saved));
        const index = advance ? (savedIndex + 1) % themes.length : savedIndex;
        const current = themes[index];
        const next = themes[(index + 1) % themes.length];

        document.body.classList.toggle('light-theme', current.id === 'light');
        document.body.classList.toggle('new-year-theme', current.id === 'new-year');
        if (advance) QuizStorage.setItem(storageKey, current.id);

        if (button) {
            const label = `Текущая тема — ${current.name}. Следующая — ${next.name}.`;
            const icon = button.querySelector('.theme-icon');
            if (icon) icon.textContent = current.icon;
            button.title = label;
            button.setAttribute('aria-label', label);
        }
    }

    return { update };
})();
