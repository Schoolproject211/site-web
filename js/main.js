document.addEventListener("DOMContentLoaded", (event) => {
  const btn = document.querySelector('button');
  const image = document.querySelector('.img');
  const image2 = document.querySelector('.img2');

  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    console.log("gotit")
  }

  function ChangeTheme() {
    let theme = document.documentElement.style.colorScheme;
    let darkMode = getCookie("darkMode");
      if(theme == 'light' || darkMode == "false"){
        document.documentElement.style.colorScheme = "dark";
        image.src = 'https://cdn-icons-png.flaticon.com/512/9580/9580328.png';
        image2.src = '/images/GitHub_Invertocat_Black.svg';
        document.cookie = "darkMode=true; max-age=31536000";
        console.log("1")
      }
      else{
        document.documentElement.style.colorScheme = "light";
        image.src = "https://cdn-icons-png.flaticon.com/512/9580/9580357.png";
        image2.src = '/images/GitHub_Invertocat_White.svg';
        document.cookie = "darkMode=false; max-age=31536000";
        console.log("2")
      }
  };
  document.addEventListener("loading", getCookie(name));
  btn.addEventListener("click", ChangeTheme);
});
