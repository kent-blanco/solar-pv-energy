function mouseOver() {
	document.getElementById("kcolor").style.color = "pink";
}

function mouseOut() {
	document.getElementById("kcolor").style.color = "purple";
}

function openWeblink() {
	window.open("https://www.youtube.com/watch?v=0elhIcPVtKE");
}

setInterval(kTimer, 1000)

function kTimer() {
	let k = new Date();
	document.getElementById("time").innerHTML = 
	k.getHours() + ":" +
	k.getMinutes() + ":" +
	k.getSeconds();
}

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("demo");
  let captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
  captionText.innerHTML = dots[slideIndex-1].alt;
}

function openForm() {
  document.getElementById("myForm").style.display = "block";
}

function closeForm() {
  document.getElementById("myForm").style.display = "none";
}