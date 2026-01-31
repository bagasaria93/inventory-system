function getMaterials() {
    const materials = localStorage.getItem('materials');
    return materials ? JSON.parse(materials) : [];
}

function saveMaterials(materials) {
    localStorage.setItem('materials', JSON.stringify(materials));
}

function getStockMovements() {
    const movements = localStorage.getItem('stockMovements');
    return movements ? JSON.parse(movements) : [];
}

function saveStockMovements(movements) {
    localStorage.setItem('stockMovements', JSON.stringify(movements));
}

function getProductionOrders() {
    const orders = localStorage.getItem('productionOrders');
    return orders ? JSON.parse(orders) : [];
}

function saveProductionOrders(orders) {
    localStorage.setItem('productionOrders', JSON.stringify(orders));
}

function getDemoUsers() {
    const users = localStorage.getItem('demoUsers');
    return users ? JSON.parse(users) : [];
}

function getNextId(arrayName) {
    const items = JSON.parse(localStorage.getItem(arrayName) || '[]');
    if (items.length === 0) return 1;
    return Math.max(...items.map(item => item.id)) + 1;
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function clearCurrentUser() {
    localStorage.removeItem('currentUser');
}