import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-app.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-database.js";

const firebaseConfig = {
//Put Your Firebase Config
};

// Initializing Firebase Database
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


window.addEventListener("load", () => {
  getUi().then(setupTabs);
});

function setupTabs() {
  console.log("aaaaa")
  const tabs = document.querySelectorAll('.tab');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelector('.tab.active').classList.remove('active');
      tab.classList.add('active');
      const category = tab.getAttribute('data-category');

      const cards = document.querySelectorAll('.card');
      cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}



function getUi() {
  const cardContainer = document.getElementById("cardContainer");

  return get(ref(db, 'products')).then(snapshot => {
    if (snapshot.exists()) {
      let data = snapshot.val();
      Object.keys(data).forEach((key) => {
        let name = data[key].Productname;
        let price = data[key].Price;
        let category = data[key].Category;
        let imageURL = data[key].ImageURL;

        let card = document.createElement("div");

        card.innerHTML = `<div class="card" data-category="${category}">
                                 <img src="${imageURL}" alt="${name}" />
                                 <h2>${name}</h2>
                                 <p class="price">₹ ${price}</p>
                              </div>`
        cardContainer.appendChild(card);

      });
    }
  })
}