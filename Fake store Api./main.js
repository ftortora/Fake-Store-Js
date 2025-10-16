document.addEventListener("DOMContentLoaded", () => {
  const productContainer = document.getElementById("product-container");

  // Funzione per recuperare e visualizzare i prodotti
  async function fetchAndDisplayProducts() {
    // Mostra un messaggio di caricamento
    productContainer.innerHTML =
      '<p class="loading-message">Caricamento prodotti in corso...</p>';

    try {
      // Esegui la chiamata all'API
      const response = await fetch("https://fakestoreapi.com/products");

      // Controlla se la risposta è andata a buon fine
      if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
      }

      const products = await response.json();

      // Pulisci il contenitore dal messaggio di caricamento
      productContainer.innerHTML = "";

      // Per ogni prodotto, crea una scheda HTML
      products.forEach((product) => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";

        productCard.innerHTML = `
                    <img src="${product.image}" alt="${
          product.title
        }" class="product-image">
                    <h2 class="product-title">${product.title}</h2>
                    <p class="product-price">${product.price.toFixed(2)} €</p>
                    <button class="add-to-cart-btn">Aggiungi al carrello</button>
                `;

        // Aggiungi la scheda creata al contenitore
        productContainer.appendChild(productCard);
      });
    } catch (error) {
      // In caso di errore, mostra un messaggio all'utente
      productContainer.innerHTML =
        '<p class="loading-message">Impossibile caricare i prodotti. Riprova più tardi.</p>';
      console.error("Errore nel recupero dei prodotti:", error);
    }
  }

  // Avvia la funzione quando la pagina è pronta
  fetchAndDisplayProducts();
});
