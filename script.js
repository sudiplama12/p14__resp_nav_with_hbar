const bar = document.getElementById('bar');
const menu = document.getElementById('menu');

bar.addEventListener('click', () => {
    setTimeout(() => {
        
        menu.classList.toggle('active');
    },500);
});
