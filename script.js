document.addEventListener("DOMContentLoaded", function () {
  const nameInput = document.getElementById("nameInput");
  const greetButton = document.getElementById("greetButton");
  const header = document.getElementById("greetingHeader");
  const boxes = document.querySelectorAll(".box");

  boxes.forEach(box => {
    box.addEventListener("click", function () {
      const color = box.getAttribute("data-color");
      box.classList.add("highlight", color); 
    });
  });

  greetButton.addEventListener("click", function () {
    const name = nameInput.value.trim();
    header.textContent = name ? `Hello, ${name}!` : "Hello";
  });
});
