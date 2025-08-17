let vault_btn=document.querySelector('.dashboard .button-vault');
let menu_bar2=document.querySelector('header nav.small-screen-nav .menu-bar');
 cross=document.querySelector('  header nav.small-screen-nav .cross')
menu_bar2.addEventListener('click',()=>{


  setTimeout(()=>{
      vault_btn.style.display="none";
  },100)
})
cross.addEventListener('click',()=>{

   
  setTimeout(()=>{
          vault_btn.style.display="flex";
            },100)
})
let recipients_link=document.querySelector('.dashboard  .container .box.recipients');
recipients_link.addEventListener('click', ()=>{
 window.location.href="recipients.html"
})
let trigger_link=document.querySelector('.dashboard  .container .box.trigger');
trigger_link.addEventListener('click', ()=>{
 window.location.href="triggersetup.html"
})
let letters_link=document.querySelector('.dashboard  .container .box.letters');
letters_link.addEventListener('click', ()=>{
 window.location.href="letters.html"
})
let files_link=document.querySelector('.dashboard  .container .box.files');
files_link.addEventListener('click', ()=>{
 window.location.href="files.html"
})
let history_boxes=document.querySelectorAll('.dashboard .recent-activity .wrapper .history');
history_boxes.forEach((history_box)=>{
  history_box.addEventListener('click',()=>{
     window.location.href="allitemspreview.html"
  })
})