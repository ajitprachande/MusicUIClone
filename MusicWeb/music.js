const menubar = document.getElementById("menubar");
const menuMobile = document.querySelector('.menuMobile');
const onClose = () =>{
    menuMobile.classList.toggle('show-menu');
}
menubar.addEventListener("click", ()=>{
    onClose();
});


