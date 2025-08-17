let cancel= document.querySelector('.cancel');
let form=document.querySelector('form');
cancel.addEventListener('click',()=>{
 let confirm_cancel=confirm('Are you sure you want to cancel? All unsaved changes will be lost.');
if(confirm_cancel){
    window.location.href="index.html";
}
})
let bold_btn=document.querySelector('.bold');
let italic_btn=document.querySelector('.italic');
let underline_btn=document.querySelector('.underline');
let message_box=document.querySelector('.textarea-of-message');
let color=document.querySelector('.color')

isBold=false;
isItalic=false;
isUnderline=false;

bold_btn.addEventListener('click',()=>{
  if(!isBold){
    message_box.style.fontWeight="bold";
    isBold=true;
  }
  else{
message_box.style.fontWeight="500";
isBold=false;
  }
})
italic_btn.addEventListener('click',()=>{
    if(!isItalic){
      message_box.style.fontStyle="italic";
      isItalic=true;
    }
    else{
  message_box.style.fontStyle="normal";
  isItalic=false;
    }
  })
underline_btn.addEventListener('click',()=>{
    color.addEventListener('change',()=>{
        message_box.style.textDecoration=`underline 1px solid ${color.value}`;
    })
    if(!isUnderline){
      message_box.style.textDecoration=" underline 1px solid #000";
      isUnderline=true;
    }
    else{
  message_box.style.textDecoration="none";
  isUnderline=false;
color.value="#000000";
    }
  })
  let code_box=document.querySelector('.code-textarea')
  let file_box=document.querySelector('.create-vault .new-legacy-item .form form .message .file-box')
  let select=document.querySelector('.create-vault .new-legacy-item .form form .label select ');
let label=document.querySelector('.message label')
let editing_tools=document.querySelectorAll('.create-vault .new-legacy-item .form form .message .editing-tools')
select.addEventListener('change',()=>{
if(select.value == 'personalletter'){
  editing_tools.forEach((editing_tool)=>{
    editing_tool.style.display="flex";
  
   })
  label.textContent = "Your Message"
  file_box.style.display="none";
  code_box.style.display="none"
  message_box.style.display="flex";
  word_count.style.display="flex";
}
else if(select.value == 'secretfile'){
  label.textContent = "Upload File (Max 5 MB)";
  message_box.style.display="none";
  file_box.style.display="flex";
  word_count.style.display="none";
 editing_tools.forEach((editing_tool)=>{
  editing_tool.style.display="none";

 })

}
else if(select.value == 'password&codes'){
    label.textContent = "Passwords & Codes"
    editing_tools.forEach((editing_tool)=>{
      editing_tool.style.display="none";
      word_count.style.display="flex";
    
     })
  file_box.style.display="none";
  code_box.style.display="flex"
  message_box.style.display="none";
}
})
let word_count=document.querySelector('.word-count')
message_box.addEventListener('keyup',()=>{
  let input_value=message_box.value.length;
  word_count.textContent=`${input_value} / 300`

})
let file_name=document.querySelectorAll('.create-vault .new-legacy-item .form form .message .file-box p')
let file=document.querySelector('.create-vault .new-legacy-item .form form .message .file-box input')
file.addEventListener('change',(event)=>{
let files= event.target.files;
if(files.length>0){
file_name[0].textContent=`You Have Selected The File ${files[0].name}`;
file_name[1].textContent="";
}
})
 