
document.getElementById("enviar").addEventListener("click", function () {
    alert("Mensagem enviada com sucesso!");
  });
  

  const toggle = document.getElementById("modoToggle");
  const body = document.body;
  
  
  if (localStorage.getItem("modo") === "light") {
    body.classList.remove("dark");
    body.classList.add("light");
    toggle.textContent = "claro";
  }
  
  toggle.addEventListener("click", () => {
    if (body.classList.contains("dark")) {
      body.classList.replace("dark", "light");
      toggle.textContent = "claro";
      localStorage.setItem("modo", "light");
    } else {
      body.classList.replace("light", "dark");
      toggle.textContent = "escuro";
      localStorage.setItem("modo", "dark");
    }
  });
   