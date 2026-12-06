document.addEventListener("DOMContentLoaded", (event) => {
  const btn = document.querySelector('button');
  const image = document.querySelector('.img');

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

  function switchTheme() {
    if (document.documentElement.style.colorScheme = "light") {
      image.src = 'https://cdn-icons-png.flaticon.com/512/9580/9580328.png';
    } else {
      image.src = 'https://cdn-icons-png.flaticon.com/512/9580/9580357.png';
    }
  }

  btn.addEventListener("click",() => { ChangeTheme(); switchTheme(); });
});
