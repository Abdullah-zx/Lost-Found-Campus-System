function saveItem(type) {
    let name = document.getElementById("itemName").value;
    let desc = document.getElementById("description").value;
    let imageInput = document.getElementById("itemImage");

    if (!name || !desc) {
        alert("Please fill all fields");
        return;
    }

    let reader = new FileReader();

    reader.onload = function () {
        let items = JSON.parse(localStorage.getItem("items")) || [];

        items.push({
            type: type,
            name: name,
            desc: desc,
            date: new Date().toLocaleString(),
            image: reader.result   // image save
        });

        localStorage.setItem("items", JSON.stringify(items));
        alert(type + " item added!");
        document.getElementById("itemName").value = "";
document.getElementById("description").value = "";
document.getElementById("itemImage").value = "";
    };

    if (imageInput.files[0]) {
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        reader.onload(); // no image case
    }
}

function addLost() {
    saveItem("Lost");
}

function addFound() {
    saveItem("Found");
}

function displayItems() {
    let items = JSON.parse(localStorage.getItem("items")) || [];
    let list = document.getElementById("itemsList");

    let search = document.getElementById("search").value.toLowerCase();
    let filter = document.getElementById("filter").value;

    list.innerHTML = "";

    items.forEach((item, index) => {
        if (
            (filter === "All" || item.type === filter) &&
            (item.name.toLowerCase().includes(search) ||
             item.desc.toLowerCase().includes(search))
        ) {
            list.innerHTML += `
                <div class="card">
                    
                    <img src="${item.image || 'images/default.jpg'}" alt="item">
       
                    
                    <div class="card-content">
                        <h3>${item.type}</h3>
                        <p><b>${item.name}</b></p>
                        <p>${item.desc}</p>
                        <small>${item.date}</small>
                                     ${item.type === "Found" 
    ? `<button onclick="claimItem(${index})">Claim Item</button>` 
    : `<button onclick="contactOwner()">Contact Owner</button>`
}
                        <button onclick="deleteItem(${index})">Delete</button>
                
                    </div>
                </div>
            `;
        }
    });
}

function claimItem(index) {
    alert("Item claimed! Contact the owner.");
}
function contactOwner() {
    alert("Contact the person who found your item.");
}

function deleteItem(index) {
    let items = JSON.parse(localStorage.getItem("items")) || [];
    items.splice(index, 1);
    localStorage.setItem("items", JSON.stringify(items));
    displayItems();
}
function goTopostlost() {
    window.location.href="post-lost.html";
}

function goTopostfound() {
    window.location.href="post-found.html";
}