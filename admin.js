import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-app.js";
import { getDatabase, ref, push, get, child, remove } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-database.js";

const firebaseConfig = {
//Put Your Firebase Config
};

// Initializing Firebase Database
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", add);
window.addEventListener('load', builTable);

const nameInp = document.getElementById("nameInp");
const priceInp = document.getElementById("priceInp");
const categoryInp = document.getElementById("categoryInp");
const imageInp = document.getElementById("imageInp");

const tBody = document.getElementById("tablebody");

// Adding Item
function add() {
    let nameVal = nameInp.value.trim();
    let priceVal = priceInp.value;
    let category = categoryInp.value;
    let imageURL = imageInp.value.trim();

    if (!nameVal || !priceVal || !imageURL) {
        alert("Please fill out all required fields.");
    } else {
        addData(nameVal, priceVal, category, imageURL);
    }
}

// Adding Item To Database
function addData(name, price, category, imageURL) {
    push(ref(db, 'products'), {
        Productname: name,
        Price: price,
        Category: category,
        ImageURL: imageURL
    });

    nameInp.value = "";
    priceInp.value = "";
    imageInp.value = "";

    alert("Item Added");

    nameInp.focus();
    builTable();
}

// Building Table UI
function builTable() {
    get(child(ref(db), 'products')).then(snapshot => {
        if (snapshot.exists()) {
            tBody.innerHTML = "";
            let data = snapshot.val();
            Object.keys(data).forEach(key => {
                let value = data[key];
                let Category = value.Category;
                let Price = value.Price;
                let Productname = value.Productname;

                let tRow = document.createElement("tr");

                tRow.innerHTML = `
                    <td>${Productname}</td>
                    <td>${Price}</td>
                    <td>${Category}</td>
                    <td><i data-key="${key}" class="bi bi-cart-x text-danger"></i></td>
                `;
                tBody.appendChild(tRow);
            });

            attachDeleteListeners();
        }
    });
}

//Delete Event Listeners
function attachDeleteListeners() {
    const deleteButtons = document.querySelectorAll(".bi-cart-x");
    deleteButtons.forEach(btn => {
        btn.addEventListener("click", (event) => {
            const itemID = event.target.getAttribute("data-key");
            remove(ref(db, 'products/' + itemID)).then(() => {
                alert("Item deleted successfully");

                
                const row = event.target.closest("tr");
                row.remove();

            }).catch((error) => {
                alert("Error deleting item: " + error.message);
            });
        });
    });
}