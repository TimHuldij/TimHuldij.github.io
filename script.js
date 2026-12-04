const themeSwitchButtons = document.querySelectorAll(".theme-switch-button");

function toggleTheme() {
  var element = document.body;
  element.classList.toggle("light-mode");
  themeSwitchButtons.forEach(function(button) {
    const themeIcon = button.querySelector("i");
    themeIcon.classList.toggle("fa-cloud-sun");
    themeIcon.classList.toggle("fa-cloud-moon");
  });
  console.log("Theme toggled");
}   

themeSwitchButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    toggleTheme();
  });
});

document.querySelector("#intro_img")?.addEventListener("mouseenter", function(event) {
  console.log("Mouse entered intro image");
});

document.querySelector("#mwHome")?.addEventListener("mouseenter", function(event) {
  console.log("Mouse entered mwHome image");
});

document.querySelector("#mw2023")?.addEventListener("mouseenter", function(event) {
  console.log("Mouse entered mw2023 image");
});

document.querySelector("#mwClicker")?.addEventListener("mouseenter", function(event) {
  console.log("Mouse entered mwClicker image");
});

const menuToggle = document.querySelector("#menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", function() {
    const isOpen = mobileMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  mobileMenu.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
      mobileMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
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

    if (!document.cookie.split('; ').find(row => row.startsWith('cookieAccepted'))) {
      if (confirm("This site uses cookies. Press OK to accept cookies and cancel to decline.") == true) {
        document.cookie = "cookieAccepted=true; path=/; max-age=" + 60 * 60 * 24 * 30;
        console.log("Cookies accepted");
      }
      else {
        console.log("Cookies declined");

        if (time < 12) {
            alert("Goedemorgen");
        }
        else if (time < 18) {
            alert("Goedemiddag");
        }
        else if (time > 18) {
            alert("Goedenavond");
        }
        else {
            alert("Goedenacht");
        }

        return;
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

