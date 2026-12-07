document.addEventListener("DOMContentLoaded", (event) => {
  const btn = document.querySelector('button');
  const image = document.querySelector('.img');
  const image2 = document.querySelector('.img2');
  let darkMode = getCookie("darkMode");

  function getCookie(darkMode) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${darkMode}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  }

  function ChangeTheme() {
    let theme = document.documentElement.style.colorScheme;
    let darkMode = getCookie("darkMode");
      if(theme == 'light' || darkMode == "false"){
        document.documentElement.style.colorScheme = "dark";
        image.src = 'https://cdn-icons-png.flaticon.com/512/9580/9580328.png';
        image2.src = 'https://raw.githubusercontent.com/Schoolproject211/site-web/58816fe411e7911afa6d15ab2e22751b31161a38/images/GitHub_Invertocat_Black.svg';
        document.cookie = "darkMode=true; max-age=31536000";
      }
      else{
        document.documentElement.style.colorScheme = "light";
        image.src = "https://cdn-icons-png.flaticon.com/512/9580/9580357.png";
        image2.src = 'https://raw.githubusercontent.com/Schoolproject211/site-web/58816fe411e7911afa6d15ab2e22751b31161a38/images/GitHub_Invertocat_White.svg';
        document.cookie = "darkMode=false; max-age=31536000";
      }
  };

  function cookieTheme() {
    let darkMode = getCookie("darkMode");
    if (darkMode == "true"){
      document.documentElement.style.colorScheme = "dark";
      image.src = 'https://cdn-icons-png.flaticon.com/512/9580/9580328.png';
      image2.src = 'https://raw.githubusercontent.com/Schoolproject211/site-web/58816fe411e7911afa6d15ab2e22751b31161a38/images/GitHub_Invertocat_Black.svg';
    }else{
      document.documentElement.style.colorScheme = "light";
      image.src = "https://cdn-icons-png.flaticon.com/512/9580/9580357.png";
      image2.src = 'https://raw.githubusercontent.com/Schoolproject211/site-web/58816fe411e7911afa6d15ab2e22751b31161a38/images/GitHub_Invertocat_White.svg';
    }
  };

  document.addEventListener("loading", getCookie(darkMode))
  window.addEventListener("load", myInit, true); function myInit(){  getCookie(darkMode), cookieTheme() };
  btn.addEventListener("click", ChangeTheme);
});
