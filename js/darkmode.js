window.addEventListener('load', ()=>{
    const honprodThemeMode = localStorage.getItem('HonprodThemeMode')
    if (honprodThemeMode === 'mainDarkTheme') {
        document.body.classList.add('dark-main')
    }
    if (honprodThemeMode === 'secondaryDarkTheme') {
        document.body.classList.add('dark-sub')
    }
    if (honprodThemeMode === 'mainLightTheme') {
        document.body.classList.add('ight-main')
    }
})