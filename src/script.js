let groceryList = new Array();
let main = document.getElementById("grocery-list");

class item {
    constructor(img, name, quantity, bought = false, comm = '') {
        this.img = img;
        this.name = name;
        this.quantity = quantity;
        this.bought = bought;
        this.tags = new Array();
        this.comm = comm;
    }

    addTag(name, color) {
        if(this){
            this.tags.push(new tag(name, color));
        }
        else return;
    }
}
function getAllTags(){
    let tags = groceryList.map(item => item.tags.map(t => t.name)).flat();
    let uniTags = [...new Set(tags)];
    return uniTags;
}

function tag(name, color) {
    this.name = name;
    this.color = color;
}

function addItem(img, name, quantity, bought, comm) {
    if(isItemExist(name)){
        return null;
    }
    else{
        let newItem = new item(img, name, quantity, bought, comm);   
        groceryList.push(newItem);
        return newItem;
    }
    
}
function showList() {
    /*let msg = document.getElementById('firstMsg');
    msg.classList.toggle('hidden', groceryList.length > 0);*/
    main.innerHTML = '';
    switch(main.dataset.sortMode){
        case 'default': {
            let boughtItems = groceryList.filter(item => item.bought === true);
            let unboughtItems = groceryList.filter(item => item.bought === false);
            const unboughtContainer = document.createElement('div');
            const boughtContainer = document.createElement('div');
            unboughtContainer.className = 'itemsContainer';
            boughtContainer.className = 'itemsContainer';

            if(main.dataset.sortDir === 'asc'){
                main.append(unboughtContainer);
                main.append(boughtContainer);
            }
            else{
                main.append(boughtContainer);
                main.append(unboughtContainer);
            }
            
            boughtContainer.innerHTML = '';
            unboughtContainer.innerHTML = '';
            
            boughtItems.forEach(boughtItem => {
                boughtContainer.append(createItem(boughtItem));
            });
            unboughtItems.forEach(unboughtItem => {
                unboughtContainer.append(createItem(unboughtItem));
            });
            break;
        }
        case 'quantity': {
            let list = groceryList.slice(0, groceryList.length);
            if(main.dataset.sortDir === 'asc'){
                list.sort((a,b) => a.quantity - b.quantity);
            }
            else{
                list.sort((a,b) => b.quantity - a.quantity);
            }
            
            list.forEach(item => main.append(createItem(item)));
            break;
        }
        case 'alphabet': {
            let list = groceryList.slice(0, groceryList.length);
            if(main.dataset.sortDir === 'asc'){
                list.sort((a,b) => (a.name).localeCompare(b.name));
            }
            else {
                list.sort((a,b) => (b.name).localeCompare(a.name));
            }
            
            list.forEach(item => main.append(createItem(item)));
            break;
        }
    }
    let totalItemsInfo = document.getElementById('totalItemsInfo');
    totalItemsInfo.textContent = `Всього ${groceryList.length} товарів`;
}
    
function isItemExist(name){
    return groceryList.includes(
        groceryList.find(item => item.name === name), 0
    )
}
function createItem(item) {
    let itemDiv = document.createElement("div");
    itemDiv.className = `itemCard ${item.bought ? 'bought' : ''}`;
    itemDiv.dataset.name = item.name;
    itemDiv.innerHTML = `
    <div>
        <img src="./icons/${item.img}" alt="${item.name}" class="itemImg">
        <button class="cardButton addButton ${item.bought ? 'hidden' : ''}">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="10" fill="#DEDCD5"/>
            <path d="M20 9.5C20.8284 9.5 21.5 10.1716 21.5 11V18.5H29C29.8284 18.5 30.5 19.1716 30.5 20C30.4997 20.8282 29.8283 21.5 29 21.5H21.5V29C21.4997 29.8282 20.8283 30.5 20 30.5C19.172 30.4997 18.5003 29.828 18.5 29V21.5H11C10.172 21.4997 9.50026 20.828 9.5 20C9.5 19.1717 10.1718 18.5003 11 18.5H18.5V11C18.5 10.1717 19.1718 9.50026 20 9.5Z" fill="white"/>
            </svg>
        </button>
        <button class="cardButton removeButton ${item.bought ? '' : 'hidden'}">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="10" fill="white"/>
            <path d="M28.5105 11.0908C28.9672 10.3997 29.8975 10.2093 30.5886 10.666C31.2796 11.1227 31.4699 12.0531 31.0134 12.7442L20.6463 28.4326C20.5731 28.7379 20.4069 29.0239 20.1463 29.2393C19.5076 29.7669 18.5616 29.6767 18.034 29.0381L9.08181 18.2022C8.55432 17.5637 8.6438 16.6186 9.282 16.0908C9.92059 15.5632 10.8666 15.6525 11.3943 16.291L18.9939 25.4902L28.5105 11.0908Z" fill="#DEDCD5"/>
            </svg>
        </button>
    </div>
    
    <div>
        <strong>${item.name}</strong>
        <small>${item.quantity} шт.</small>
    </div>
    <small class='comm'>${item.comm}</small> 
    <div class = 'tags'>
        ${item.tags.map(t => `<span class='tag' style = "background-color: ${t.color}">${t.name}</span>`).join('')}
    </div>`;
    return itemDiv;
}
function findItem(name) {
    for (let item of groceryList) {
        if (item.name === name) {
            return item;
        }
    }
    return null;
}
function removeItem(name) {
    let item = findItem(name);
    let index = groceryList.indexOf(item);
    if(item) {
        groceryList.splice(index, 1);
    }
}
function totalItems() {
    let sum = groceryList.reduce((sum, cur) => sum += cur, 0);
    return sum;
}
let manageContainer = document.getElementById('manage-buttons');
function createFilter(name, id) {
    let select = document.createElement('select');
    let icon = `<svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 1L6 6.1347L11 1" stroke="#2F2F2F" stroke-width="2" stroke-linecap="round"/>
    </svg>`;

    let defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = `${name}`;

    select.className = `manageButton filter`;
    select.id = id;

    manageContainer.append(select);
    select.appendChild(defaultOption);
}


function createSort(name, id){
    let button = document.createElement('button');
    let div = document.createElement('div');
    let icon = `<svg class='arrow' width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 8.55434L5 12.3845L9 8.55434M9 5.21471L5 1.38452L1 5.21471" stroke="#2F2F2F" stroke-width="2" stroke-linecap="round"/>
    </svg>

    <svg class='arrow down hidden' width="10" height="15" viewBox="0 0 10 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 9.16982L5 13L1 9.16982M5 13V3" stroke="#2F2F2F" stroke-width="2" stroke-linecap="round"/>
    </svg>

    <svg class='arrow up hidden' width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 6.83018L5 3L1 6.83018M5 3V13" stroke="#2F2F2F" stroke-width="2" stroke-linecap="round"/>
    </svg>`;

    button.className = `manageButton sort`;
    button.id = id;
    div.innerHTML = `${name} ${icon}`;

    manageContainer.append(button);
    button.appendChild(div);
}

/*Шапка*/
let viewMode = 'list';
main.classList.toggle('list-view', viewMode === 'list');
let cardViewBtn = document.getElementById('view-cards-button');
let listViewBtn = document.getElementById('view-list-button');
updateViewButton();

function updateViewButton() {
    cardViewBtn.classList.toggle('hidden', viewMode === 'cards')
    listViewBtn.classList.toggle('hidden', viewMode === 'list')
}

main.dataset.sortMode = 'default';
main.dataset.sortDir = 'asc';
createFilter("Категорія", 'category');
createSort("Некуплені-Куплені", 'default');
createSort("Кількість", 'quantity');
createSort("А-Я", 'alphabet');
let currentSortBtn = document.getElementById(main.dataset.sortMode);
currentSortBtn.classList.add('btnDown');

/*Додавання елементів*/
let newItem = addItem("w_milk.png", "Молоко", 2, false, '1л. або 2л.');
let newItem2 = addItem("w_eggs.png", "Яйця", 12, false, 'Курячі');
let newItem3 = addItem("w_flour.png", "Хліб", 1, false, 'Білий');
let newItem4 = addItem("w_apple.png", "Яблука", 6, false, 'Солодкі');
let newItem5 = addItem("w_banana.png", "Банани", 4, false, 'Жовті');
let newItem6 = addItem("w_orange.png", "Апельсини", 3, false, 'Свіжі');
let newItem7 = addItem("w_grape.png", "Виноград", 1, false, 'Чорний');

let newItem8 = addItem("w_apple.png", "Яблука", 6, false, 'Солодкі');
let newItem9 = addItem("w_banana.png", "Банани", 4, false, 'Жовті');
newItem.addTag("Молочні", "#2f365a");
newItem.addTag("Улюблені", "#516eff");
newItem3.addTag("Випічка", "#ff6f61");
newItem3.addTag("Улюблені", "#516eff");
newItem3.addTag("Безглютенові", "#ffb347");
newItem4.addTag("Фрукти", "#ffb347");

showList();

/*Обробники*/
cardViewBtn.addEventListener('click', function() {
    viewMode = 'cards';
    main.classList.toggle('list-view', false);
    updateViewButton();
});

listViewBtn.addEventListener('click', function() {
    viewMode = 'list';
    main.classList.toggle('list-view', true);
    updateViewButton();
});
main.addEventListener('click', function(event) {
    let button = event.target.closest('.addButton, .removeButton');
    let ItemCard = event.target.closest('.itemCard');
    if(!button) return;

    let item = findItem(ItemCard.dataset.name);
    item.bought = !item.bought;
    ItemCard.classList.toggle('bought', item.bought);
    showList();
});
let manageBtn = document.getElementById('manage-buttons');
manageBtn.addEventListener('click', function(event){
    let sortBtn = event.target.closest('.sort');
    if(!sortBtn) return;

    let allSortBtns = document.querySelectorAll('.sort');
    
    if(main.dataset.sortMode === sortBtn.id){ //та сама кнопка
        main.dataset.sortDir = (main.dataset.sortDir === 'asc' ? 'desc' : 'asc');
    }
    else{ //нова кнопка
        main.dataset.sortDir = 'asc';

        allSortBtns.forEach(btn => {
            btn.classList.remove('btnDown');

            let allArrowsAllBtns = btn.querySelectorAll('.arrow');
            allArrowsAllBtns.forEach(arrow => arrow.classList.add('hidden'));
            
            let defaultArrow = btn.querySelector('.arrow');
            defaultArrow.classList.remove('hidden');
        });
        
    }
    main.dataset.sortMode = sortBtn.id;

    let allArrows = sortBtn.querySelectorAll('.arrow');
    allArrows.forEach(arrow => arrow.classList.add('hidden'));

    let arrowIcon = sortBtn.querySelector(main.dataset.sortDir === 'asc' ? '.down' : '.up')
    arrowIcon.classList.remove('hidden');
    
    sortBtn.classList.add('btnDown');
    showList();
});
let searchForm = document.forms.search;
let searchInput = searchForm.elements.searchInput;
searchForm.addEventListener('input', function(event){
    event.preventDefault();
    let query = searchInput.value.toLowerCase();
    let result = groceryList.filter(item => item.name.toLowerCase().includes(query));
    main.dataset.sortMode = 'search';
});
let addItemForm = document.forms.modalWin;
let addItemModalWin = document.getElementById('dialog');
console.log(addItemModalWin);
let addItemButton = document.getElementById('add-item-button');
addItemButton.addEventListener('click', function(){
    addItemModalWin.showModal();
});

let closeBtn = addItemForm.elements.closeDialog;
closeBtn.addEventListener('click', () => addItemModalWin.close());

let plusBtn = addItemForm.elements.plusBtn;
let minusBtn = addItemForm.elements.minusBtn;
let itemQuantity = addItemForm.elements.itemQuantity;
itemQuantity.valueAsNumber = 0;
plusBtn.addEventListener('click', function(){
    itemQuantity.stepUp();
});
minusBtn.addEventListener('click', function(){
    itemQuantity.stepDown();
});