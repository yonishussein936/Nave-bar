const menuBnt=document.querySelector(".menu-img")
navigation=document.querySelector(".nav-links")
menuBnt.addEventListener('click',showMenu)
function showMenu(){
    navigation.classList.toggle('show-nav-links')
}

