document.addEventListener("DOMContentLoaded", (event) => {
  const btn = document.querySelector('button');

  function ChangeTheme() {
    let theme = document.documentElement.style.colorScheme;
      if(theme == null){
          if(window.matchMedia("(prefers-color-scheme:dark)").matches){
              document.documentElement.style.colorScheme = "light"; 
          }
          document.documentElement.style.colorScheme = "dark";
      }
      else{
          document.documentElement.style.colorScheme = (theme == "light")? "dark": "light";
      }
  };
  btn.addEventListener("click", ChangeTheme);
});
