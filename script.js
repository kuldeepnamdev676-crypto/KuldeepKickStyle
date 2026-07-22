document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".card button");

  button.addEventListener("click", () => {
    const phone = "91XXXXXXXXXX"; // Yahan apna WhatsApp number likho
    const message = "Hello! Mujhe Running Shoes order karne hain.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  });
});