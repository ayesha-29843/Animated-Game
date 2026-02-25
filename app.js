alert("Press these keys for Chris: A, W, D");
alert("Press these keys for Chun-Li: Left Arrow, Right Arrow, Spacebar");

var character1 = document.getElementById('char1'); // CHRIS
var character2 = document.getElementById('char2'); // Chun-Li

var left1 = 50;  // CHRIS position
var right2 = 50; // Chun-Li position

document.addEventListener('keydown', function (event) 
{
  console.log("Key pressed:", event.key);

  // === CHRIS (Character 1) === //
  
  if (event.key === "a" || event.key === "A") {
    character1.src = "images/chris-running.gif"; 
    left1 += 20;
    character1.style.left = left1 + "px";
    setTimeout(function ()
     {
      character1.src = "images/chris-mooon.gif";
      character1.style.height = "250px";
    },1000);
  }

  if (event.key === "w" || event.key === "W") {
    character1.src = "images/chris-roundhouse.gif"; 
    left1 -= 20;
    character1.style.left = left1 + "px";
    setTimeout(function ()
     {
      character1.src = "images/chris-mooon.gif";
      character1.style.height = "250px";
    },1000);
  }

  if (event.key === "d" || event.key === "D") {
    character1.src = "images/chris-intoorochi-2k2.gif"; 
    character1.style.height = "300px";
    setTimeout(function ()
     {
      character1.src = "images/chris-mooon.gif";
      character1.style.height = "250px";
    }, 1500);
  }

  // === CHUN-LI (Character 2) === //
  if (event.keyCode === 37) 
    { 
    character2.src = "images/punch2.gif"; 
    right2 += 20;
    character2.style.right = right2 + "px";
    setTimeout(function ()
    {
      character2.src = "images/character 1.gif";
      character2.style.height = "250px";
    }, 1000);
  }

  if (event.keyCode === 39)
     { 
    character2.src = "images/walk2.gif"; 
    right2 -= 20;
    character2.style.right = right2 + "px";
    setTimeout(function ()
     {
      character2.src = "images/character 1.gif";
      character2.style.height = "250px";
    },
     1000);
  }

  if (event.keyCode === 32) 
    { 
    character2.src = "images/kicks.gif"; 
    character2.style.height = "300px";
    setTimeout(function () 
    {
      character2.src = "images/character 1.gif";
      character2.style.height = "250px";
    },
     1500);
  }
});