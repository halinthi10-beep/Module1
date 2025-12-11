const navToggle = document.getElementById('nav-toggle');
const navBar = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');

navToggle.addEventListener('click', () => {
    navBar.classList.add('show_menu')
})

navClose.addEventListener('click', () => {
    navBar.classList.remove('show_menu')
})
