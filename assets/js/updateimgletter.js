function autoResizeTextarea(el) {
    el.style.height = 'auto';
    el.style.height = (el.scrollHeight + 20) + 'px';
  }

  function resizeAllTextareas() {
    const textareas = document.querySelectorAll("textarea");
    textareas.forEach(autoResizeTextarea);
  }

  document.addEventListener("DOMContentLoaded", function () {
    resizeAllTextareas(); 

    document.querySelectorAll("textarea").forEach(function (textarea) {
      textarea.addEventListener("input", function () {
        autoResizeTextarea(textarea); 
      });
    });
  });


  window.addEventListener("resize", resizeAllTextareas);