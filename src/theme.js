const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if(document.body.classList.contains('dark')){
        themeToggle.textContent = '⋆.𖤓₊°࿔';
    }else{
        themeToggle.textContent = '⋆.˚ ☾ .⭒˚'
    }
})