function filtrarRegiones() {
      const input = document.getElementById("searchInput").value.toLowerCase();
      const cards = document.querySelectorAll(".card");

      cards.forEach(card => {
        const nombre = card.getAttribute("data-name");
        if (nombre.includes(input)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    }