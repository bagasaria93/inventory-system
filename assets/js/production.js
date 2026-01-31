let currentPage = 1;
let itemsPerPage = 10;
let filteredOrders = [];
let allOrders = [];
let currentStatus = '';
let deleteId = null;
let materialRows = [];

function initProductionPage() {
    loadProductionOrders();
    setupEventListeners();
    filterByStatus('');
}

function loadProductionOrders() {
    allOrders = getProductionOrders();
    filteredOrders = [...allOrders];
}

function setupEventListeners() {
    document.getElementById('productionForm').addEventListener('submit', saveProductionOrder);
}

function filterByStatus(status) {
    currentStatus = status;
    
    document.querySelectorAll('.status-tab').forEach(tab => {
        if (tab.getAttribute('data-status') === status) {
            tab.className = 'status-tab px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition bg-green-700 text-white';
        } else {
            tab.className = 'status-tab px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition bg-gray-100 text-gray-700 hover:bg-gray-200';
        }
    });
    
    if (status) {
        filteredOrders = allOrders.filter(order => order.status === status);
    } else {
        filteredOrders = [...allOrders];
    }
    
    currentPage = 1;
    renderOrders();
}

function renderOrders() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedOrders = filteredOrders.slice(start, end).reverse();
    
    const tbody = document.getElementById('productionTable');
    
    if (paginatedOrders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="px-6 py-12 text-center text-gray-500">No production orders found</td></tr>';
    } else {
        tbody.innerHTML = paginatedOrders.map(order => `
            <tr class="hover:bg-gray-50 transition">
                <td class="px-6 py-4 text-sm font-medium text-gray-900">${order.orderNumber}</td>
                <td class="px-6 py-4 text-sm text-gray-600">${formatDate(order.orderDate)}</td>
                <td class="px-6 py-4 text-center">${getProductionStatusBadge(order.status)}</td>
                <td class="px-6 py-4 text-center">
                    <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                        ${order.materials.length} items
                    </span>
                </td>
                <td class="px-6 py-4 text-sm text-gray-600">${order.startDate ? formatDate(order.startDate) : '-'}</td>
                <td class="px-6 py-4 text-sm text-gray-600">${order.completionDate ? formatDate(order.completionDate) : '-'}</td>
                <td class="px-6 py-4 text-sm text-gray-600">${order.createdBy}</td>
                <td class="px-6 py-4 text-center">
                    <div class="flex items-center justify-center space-x-2">
                        <button onclick="viewOrderDetails(${order.id})" class="text-blue-600 hover:text-blue-800">
                            <i data-lucide="eye" class="w-4 h-4"></i>
                        </button>
                        <button onclick="editProductionOrder(${order.id})" class="text-green-600 hover:text-green-800">
                            <i data-lucide="edit" class="w-4 h-4"></i>
                        </button>
                        <button onclick="openDeleteModal(${order.id})" class="text-red-600 hover:text-red-800">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
    
    document.getElementById('showingStart').textContent = filteredOrders.length > 0 ? start + 1 : 0;
    document.getElementById('showingEnd').textContent = Math.min(end, filteredOrders.length);
    document.getElementById('totalItems').textContent = filteredOrders.length;
    
    renderPagination();
    setTimeout(() => lucide.createIcons(), 100);
}

function renderPagination() {
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    
    pageNumbers.innerHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            const button = document.createElement('button');
            button.textContent = i;
            button.className = i === currentPage 
                ? 'px-3 py-1 bg-green-700 text-white rounded-lg text-sm font-medium'
                : 'px-3 py-1 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100';
            button.onclick = () => goToPage(i);
            pageNumbers.appendChild(button);
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            const dots = document.createElement('span');
            dots.textContent = '...';
            dots.className = 'px-2 text-gray-500';
            pageNumbers.appendChild(dots);
        }
    }
    
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages || totalPages === 0;
}

function goToPage(page) {
    currentPage = page;
    renderOrders();
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderOrders();
    }
}

function nextPage() {
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderOrders();
    }
}

function openAddProductionModal() {
    document.getElementById('productionModalTitle').textContent = 'Create Production Order';
    document.getElementById('productionForm').reset();
    document.getElementById('productionId').value = '';
    document.getElementById('orderNumber').value = generateOrderNumber();
    document.getElementById('orderDate').value = getTodayDate();
    materialRows = [];
    renderMaterialRows();
    document.getElementById('productionModal').classList.remove('hidden');
    setTimeout(() => lucide.createIcons(), 100);
}

function editProductionOrder(id) {
    const orders = getProductionOrders();
    const order = orders.find(o => o.id === id);
    
    if (order) {
        document.getElementById('productionModalTitle').textContent = 'Edit Production Order';
        document.getElementById('productionId').value = order.id;
        document.getElementById('orderNumber').value = order.orderNumber;
        document.getElementById('orderDate').value = order.orderDate;
        document.getElementById('orderStatus').value = order.status;
        document.getElementById('startDate').value = order.startDate || '';
        document.getElementById('completionDate').value = order.completionDate || '';
        document.getElementById('productionNotes').value = order.notes;
        
        materialRows = order.materials.map(m => ({
            materialId: m.materialId,
            materialName: m.materialName,
            quantity: m.quantity,
            unit: m.unit
        }));
        
        renderMaterialRows();
        document.getElementById('productionModal').classList.remove('hidden');
        setTimeout(() => lucide.createIcons(), 100);
    }
}

function closeProductionModal() {
    document.getElementById('productionModal').classList.add('hidden');
}

function generateOrderNumber() {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0].replace(/-/g, '');
    const orders = getProductionOrders();
    const todayOrders = orders.filter(o => o.orderNumber.includes(dateStr));
    const nextNum = String(todayOrders.length + 1).padStart(3, '0');
    return `PO-${dateStr}-${nextNum}`;
}

function addMaterialRow() {
    materialRows.push({
        materialId: '',
        materialName: '',
        quantity: 0,
        unit: ''
    });
    renderMaterialRows();
}

function removeMaterialRow(index) {
    materialRows.splice(index, 1);
    renderMaterialRows();
}

function renderMaterialRows() {
    const container = document.getElementById('materialsContainer');
    const noMessage = document.getElementById('noMaterialsMessage');
    const materials = getMaterials();
    
    if (materialRows.length === 0) {
        container.innerHTML = '';
        noMessage.classList.remove('hidden');
    } else {
        noMessage.classList.add('hidden');
        container.innerHTML = materialRows.map((row, index) => `
            <div class="flex items-center space-x-3 bg-white p-3 rounded-lg border border-gray-200">
                <div class="flex-1">
                    <select onchange="updateMaterialRow(${index}, this.value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent">
                        <option value="">Select Material</option>
                        ${materials.map(m => `
                            <option value="${m.id}" ${row.materialId === m.id ? 'selected' : ''} data-name="${m.name}" data-unit="${m.unit}" data-stock="${m.currentStock}">
                                ${m.code} - ${m.name} (Stock: ${m.currentStock})
                            </option>
                        `).join('')}
                    </select>
                </div>
                <div class="w-32">
                    <input type="number" min="1" value="${row.quantity || ''}" onchange="materialRows[${index}].quantity = parseInt(this.value)" 
                        placeholder="Qty" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent">
                </div>
                <div class="w-20">
                    <input type="text" value="${row.unit}" readonly 
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50">
                </div>
                <button type="button" onclick="removeMaterialRow(${index})" class="text-red-600 hover:text-red-800">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
        `).join('');
    }
    
    setTimeout(() => lucide.createIcons(), 100);
}

function updateMaterialRow(index, materialId) {
    if (materialId) {
        const materials = getMaterials();
        const material = materials.find(m => m.id === parseInt(materialId));
        if (material) {
            materialRows[index].materialId = material.id;
            materialRows[index].materialName = material.name;
            materialRows[index].unit = material.unit;
            renderMaterialRows();
        }
    }
}

function saveProductionOrder(e) {
    e.preventDefault();
    
    if (materialRows.length === 0) {
        showToast('Please add at least one material!', 'error');
        return;
    }
    
    const hasInvalidMaterials = materialRows.some(row => !row.materialId || !row.quantity || row.quantity <= 0);
    if (hasInvalidMaterials) {
        showToast('Please fill all material fields correctly!', 'error');
        return;
    }
    
    const orders = getProductionOrders();
    const id = document.getElementById('productionId').value;
    const user = getCurrentUser();
    
    const order = {
        orderNumber: document.getElementById('orderNumber').value,
        orderDate: document.getElementById('orderDate').value,
        status: document.getElementById('orderStatus').value,
        startDate: document.getElementById('startDate').value || null,
        completionDate: document.getElementById('completionDate').value || null,
        notes: document.getElementById('productionNotes').value,
        materials: materialRows.map(row => ({
            materialId: row.materialId,
            materialName: row.materialName,
            quantity: row.quantity,
            unit: row.unit
        }))
    };
    
    if (id) {
        const index = orders.findIndex(o => o.id === parseInt(id));
        orders[index] = { ...orders[index], ...order };
        showToast('Production order updated successfully!');
    } else {
        order.id = getNextId('productionOrders');
        order.createdBy = user.fullName;
        order.createdAt = new Date().toISOString();
        orders.push(order);
        showToast('Production order created successfully!');
    }
    
    saveProductionOrders(orders);
    closeProductionModal();
    loadProductionOrders();
    filterByStatus(currentStatus);
}

function viewOrderDetails(id) {
    const orders = getProductionOrders();
    const order = orders.find(o => o.id === id);
    
    if (order) {
        const content = `
            <div class="space-y-6">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Order Number</p>
                        <p class="font-semibold text-gray-900">${order.orderNumber}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Status</p>
                        ${getProductionStatusBadge(order.status)}
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Order Date</p>
                        <p class="text-gray-900">${formatDate(order.orderDate)}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Start Date</p>
                        <p class="text-gray-900">${order.startDate ? formatDate(order.startDate) : '-'}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Completion Date</p>
                        <p class="text-gray-900">${order.completionDate ? formatDate(order.completionDate) : '-'}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Created By</p>
                        <p class="text-gray-900">${order.createdBy}</p>
                    </div>
                </div>
                
                ${order.notes ? `
                    <div>
                        <p class="text-sm text-gray-600 mb-2">Notes</p>
                        <p class="text-gray-900 bg-gray-50 p-3 rounded-lg">${order.notes}</p>
                    </div>
                ` : ''}
                
                <div>
                    <p class="text-sm font-semibold text-gray-900 mb-3">Materials Used</p>
                    <div class="border border-gray-200 rounded-lg overflow-hidden">
                        <table class="w-full">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Material</th>
                                    <th class="px-4 py-2 text-right text-xs font-semibold text-gray-600 uppercase">Quantity</th>
                                    <th class="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Unit</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                ${order.materials.map(m => `
                                    <tr>
                                        <td class="px-4 py-3 text-sm text-gray-900">${m.materialName}</td>
                                        <td class="px-4 py-3 text-sm text-right font-semibold text-gray-900">${formatNumber(m.quantity)}</td>
                                        <td class="px-4 py-3 text-sm text-gray-600">${m.unit}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div class="bg-gray-50 p-4 rounded-lg">
                    <p class="text-xs text-gray-600">Created: ${formatDateTime(order.createdAt)}</p>
                </div>
            </div>
        `;
        
        document.getElementById('detailsContent').innerHTML = content;
        document.getElementById('detailsModal').classList.remove('hidden');
        setTimeout(() => lucide.createIcons(), 100);
    }
}

function closeDetailsModal() {
    document.getElementById('detailsModal').classList.add('hidden');
}

function openDeleteModal(id) {
    deleteId = id;
    const orders = getProductionOrders();
    const order = orders.find(o => o.id === id);
    
    if (order) {
        document.getElementById('deleteOrderNumber').textContent = order.orderNumber;
        document.getElementById('deleteModal').classList.remove('hidden');
        setTimeout(() => lucide.createIcons(), 100);
    }
}

function closeDeleteModal() {
    deleteId = null;
    document.getElementById('deleteModal').classList.add('hidden');
}

function confirmDelete() {
    if (deleteId) {
        const orders = getProductionOrders();
        const filtered = orders.filter(o => o.id !== deleteId);
        saveProductionOrders(filtered);
        closeDeleteModal();
        loadProductionOrders();
        filterByStatus(currentStatus);
        showToast('Production order deleted successfully!');
    }
}