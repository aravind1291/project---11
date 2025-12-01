let username
document.getElementById("regis").onclick = function(){
   Name = document.getElementById("text").value;
   document.getElementById("myH2").textContent = `Happy birthday ${Name}`
   document.getElementById("myH2").style.color = "#0b2585";
   document.getElementById("myH2").style.fontSize = "30px";
   document.getElementById("myH2").style.fontFamily = "Courier New";
   let audio = new Audio('birthday.mp3');
   audio.loop = true;
audio.play();
}


