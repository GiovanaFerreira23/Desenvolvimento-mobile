// 1. Inicialização do App
const app = new Framework7({
  el: '#app',
  theme: 'auto',
});

// Array - Catálogo de filmes
const filmesCatalogo = [
  { "id": 1, "title": "Harry Potter e a Pedra Filosofal", "year": "2001", "cover": "/covers/hp1.webp" },
  { "id": 2, "title": "Harry Potter e a Câmara Secreta", "year": "2002", "cover": "/covers/hp2.webp" },
  { "id": 3, "title": "O Senhor dos Anéis: A Sociedade do Anel", "year": "2001", "cover": "/covers/lor1.webp" },
  { "id": 4, "title": "Vingadores: Ultimato", "year": "2019", "cover": "/covers/avg4.webp" },
  { "id": 5, "title": "Homem-Aranha: Sem Volta Para Casa", "year": "2021", "cover": "/covers/spider3.webp" },
  { "id": 6, "title": "De Volta para o Futuro", "year": "1985", "cover": "/covers/backfuture.webp" },
  { "id": 7, "title": "Matrix", "year": "1999", "cover": "/covers/matrix.webp" },
  { "id": 8, "title": "Jurassic Park", "year": "1993", "cover": "/covers/jurassicpark.webp" },
  { "id": 9, "title": "Star Wars: O Império Contra-Ataca", "year": "1980", "cover": "/covers/starwars.webp" },
  { "id": 10, "title": "Interestelar", "year": "2014", "cover": "/covers/interestelar.webp" }
];

const movieListElement = document.getElementById('movie-list');
let htmlList = '';

// Para percorrer nosso catálogo de filmes e criar os itens da lista dinamicamente
filmesCatalogo.forEach(movie => {
  htmlList += `
    <li>
      <a href="#" class="item-link item-content">
        <div class="item-media">
          <img src="${movie.cover}" width="44" style="border-radius: 4px; object-fit: cover; height: 60px;"/>
        </div>
        <div class="item-inner">
          <div class="item-title-row">
            <div class="item-title">${movie.title}</div>
          </div>
          <div class="item-subtitle">${movie.year}</div>
        </div>
      </a>
    </li>
  `;
});

// Injeta o HTML gerado na tela
movieListElement.innerHTML = htmlList;

// Lógica da tela de login

// Lógica do Modo Escuro

// Lógica do Botão Sair