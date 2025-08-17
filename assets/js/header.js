let anchors=document.querySelectorAll('header nav ul li a');
anchors.forEach((anchor)=>{
    anchor.addEventListener('click',()=>{
      let currents=  document.querySelectorAll('.active');
currents.forEach((current)=>{
  current.classList.remove('active');
})
        
 
   
        anchor.classList.add('active');
    })
})
let cross=document.querySelector('  header nav.small-screen-nav .cross')
let menu=document.querySelector('header nav.small-screen-nav .menu')
let menu_bar=document.querySelector('header nav.small-screen-nav .menu-bar');
menu_bar.addEventListener('click',()=>{

    menu.style.right="0%";
    document.body.style.overflow="hidden";

})
cross.addEventListener('click',()=>{

      menu.style.right="100%";
          document.body.style.overflow="auto";
          

})