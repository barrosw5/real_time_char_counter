let text = document.querySelector("#text-input");
let charcount = document.querySelector("#char-count");

text.addEventListener("input", () => {

  if (text.value.length > 50) {
    text.value = text.value.substring(0, 50);
  }

  let len = text.value.length;
  charcount.innerText = `Character Count: ${len}/50`;

  if (len >= 50) {
    charcount.style.color = "red";
  } else {
    charcount.style.color = "darkslategray";
  }
});