function toggleTheme() {
  var element = document.body;
  element.classList.toggle("light-mode");
  const themeIcon = document.querySelector("#themeSwitch i");
  themeIcon.classList.toggle("fa-cloud-moon");
  themeIcon.classList.toggle("fa-cloud-sun");
}   

document.getElementById("themeSwitch").addEventListener("click", function(event) {
  toggleTheme();
  console.log("Theme toggled");
});

function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*30));
    let expires = "expires="+ d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');
  for(let i = 0; i <ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function checkCookie() {
    const time = new Date().getHours();
    let username = getCookie("username");

    // const cookieAccepted = window.confirm("This site uses cookies, Accept?");
    // if (cookieAccepted) {
    //     document.cookie = "cookieAccepted=true; path=/; max-age=" + 60 * 60 * 24 * 30;
    // }
    // else {
    //     return;
    // }


    if (!document.cookie.split('; ').find(row => row.startsWith('cookieAccepted'))) {
      if (confirm("You need to accept cookies to use this site. Press OK to accept cookies and cancel to decline.") == true) {
        document.cookie = "cookieAccepted=true; path=/; max-age=" + 60 * 60 * 24 * 30;
      }
      else {
        alert("You declined cookies.");
      }
    }

    if (username != "") {
        if (time < 12) {
            alert("Goedemorgen " + username);
        }
        else if (time < 18) {
            alert("Goedemiddag " + username);
        }
        else if (time > 18) {
            alert("Goedenavond " + username);
        }
        else {
            alert("Goedenacht " + username);
        }
    }
    else {
        username = prompt("Please enter your name:", "");
        if (username != "" && username != null) {
          if (document.cookie.split('; ').find(row => row.startsWith('cookieAccepted'))) {
            setCookie("username", username, 365);
          }
        checkCookie();
        }
    }
}