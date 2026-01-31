let currentPage = 1;
let itemsPerPage = 15;
let filteredMovements = [];
let allMovements = [];

function initMovementsPage() {
    loadMovements();
    populateFilters();
    setupEventListeners();
    setDefaultDates();
}

function setDefaultDates() {
    const today = getTodayDate();
    const firstDay = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const firstDayStr = firstDay.toISOString().split('T')[0];
    
    document.getElementById('dateFrom').value = firstDayStr;
    document.getElementById('dateTo').value = today;
    document.getElementById('movementDate').value = today;
}

function loadMovements() {
    allMovements = getStockMovements();
    filteredMovements = [...allMovements];
    filterMovements();
}

function populateFilters() {
    const materials = getMaterials();
    const materialFilter = document.getElementById('materialFilter');
    const movementMaterial = document.getElementById('movementMaterial');
    
    materials.forEach(material => {
        const option1 = document.createElement('option');
        option1.value = material.id;
        option1.textContent = `${material.code} - ${material.name}`;
        materialFilter.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = material.id;
        option2.textContent = `${material.code} - ${material.name}`;
        option2.setAttribute('data-stock', material.currentStock);
        option2.setAttribute('data-unit', material.unit);
        movementMaterial.appendChild(option2);
    });
}

function setupEventListeners() {
    document.getElementById('dateFrom').addEventListener('change', filterMovements);
    document.getElementById('dateTo').addEventListener('change', filterMovements);
    document.getElementById('typeFilter').addEventListener('change', filterMovements);
    document.getElementById('materialFilter').addEventListener('change', filterMovements);
    document.getElementById('movementForm').addEventListener('submit', saveMovement);
}

function filterMovements() {
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;
    const type = document.getElementById('typeFilter').value;
    const materialId = document.getElementById('materialFilter').value;
    
    filteredMovements = allMovements.filter(movement => {
        const matchesDate = (!dateFrom || movement.date >= dateFrom) && (!dateTo || movement.date <= dateTo);
        const matchesType = !type || movement.type === type;
        const matchesMaterial = !materialId || movement.materialId === parseInt(materialId);
        return matchesDate && matchesType && matchesMaterial;
    });
    
    currentPage = 1;
    renderMovements();
}

function renderMovements() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedMovements = filteredMovements.slice(start, end).reverse();
    
    const tbody = document.getElementById('movementsTable');
    
    if (paginatedMovements.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="px-6 py-12 text-center text-gray-500">No movements found</td></tr>';
    } else {
        tbody.innerHTML = paginatedMovements.map(movement => `
            <tr class="hover:bg-gray-50 transition">
                <td class="px-6 py-4 text-sm text-gray-600">${formatDateTime(movement.createdAt)}</td>
                <td class="px-6 py-4 text-sm font-medium text-gray-900">${movement.materialCode}</td>
                <td class="px-6 py-4 text-sm text-gray-900">${movement.materialName}</td>
                <td class="px-6 py-4 text-center">
                    <span class="px-2 py-1 text-xs font-semibold rounded-full ${movement.type === 'in' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                        ${movement.type === 'in' ? 'Stock In' : 'Stock Out'}
                    </span>
                </td>
                <td class="px-6 py-4 text-sm text-right font-semibold ${movement.type === 'in' ? 'text-green-600' : 'text-red-600'}">
                    ${movement.type === 'in' ? '+' : '-'}${formatNumber(movement.quantity)}
                </td>
                <td class="px-6 py-4 text-sm text-gray-600">${movement.referenceNumber || '-'}</td>
                <td class="px-6 py-4 text-sm text-gray-600">${movement.userName}</td>
                <td class="px-6 py-4 text-center">
                    <button onclick="viewMovementDetails(${movement.id})" class="text-blue-600 hover:text-blue-800">
                        <i data-lucide="eye" class="w-4 h-4"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
    
    document.getElementById('showingStart').textContent = filteredMovements.length > 0 ? start + 1 : 0;
    document.getElementById('showingEnd').textContent = Math.min(end, filteredMovements.length);
    document.getElementById('totalItems').textContent = filteredMovements.length;
    
    renderPagination();
    setTimeout(() => lucide.createIcons(), 100);
}

function renderPagination() {
    const totalPages = Math.ceil(filteredMovements.length / itemsPerPage);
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
    renderMovements();
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderMovements();
    }
}

function nextPage() {
    const totalPages = Math.ceil(filteredMovements.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderMovements();
    }
}

function openAddMovementModal() {
    document.getElementById('movementForm').reset();
    document.getElementById('movementDate').value = getTodayDate();
    document.getElementById('availableStock').classList.add('hidden');
    document.getElementById('quantityError').classList.add('hidden');
    document.getElementById('movementModal').classList.remove('hidden');
    setTimeout(() => lucide.createIcons(), 100);
}

function closeMovementModal() {
    document.getElementById('movementModal').classList.add('hidden');
}

function updateAvailableStock() {
    const materialSelect = document.getElementById('movementMaterial');
    const selectedOption = materialSelect.options[materialSelect.selectedIndex];
    const type = document.querySelector('input[name="movementType"]:checked').value;
    
    if (selectedOption && selectedOption.value) {
        const stock = selectedOption.getAttribute('data-stock');
        document.getElementById('availableStockAmount').textContent = formatNumber(stock);
        
        if (type === 'out') {
            document.getElementById('availableStock').classList.remove('hidden');
        } else {
            document.getElementById('availableStock').classList.add('hidden');
        }
    } else {
        document.getElementById('availableStock').classList.add('hidden');
    }
    
    document.getElementById('quantityError').classList.add('hidden');
}

function saveMovement(e) {
    e.preventDefault();
    
    const type = document.querySelector('input[name="movementType"]:checked').value;
    const materialId = parseInt(document.getElementById('movementMaterial').value);
    const quantity = parseInt(document.getElementById('movementQuantity').value);
    const referenceNumber = document.getElementById('referenceNumber').value;
    const date = document.getElementById('movementDate').value;
    const notes = document.getElementById('movementNotes').value;
    
    const materials = getMaterials();
    const material = materials.find(m => m.id === materialId);
    
    if (!material) {
        showToast('Material not found!', 'error');
        return;
    }
    
    if (type === 'out' && material.currentStock < quantity) {
        document.getElementById('quantityError').classList.remove('hidden');
        showToast('Insufficient stock!', 'error');
        return;
    }
    
    if (type === 'in') {
        material.currentStock += quantity;
    } else {
        material.currentStock -= quantity;
    }
    
    material.updatedAt = new Date().toISOString().split('T')[0];
    saveMaterials(materials);
    
    const movements = getStockMovements();
    const user = getCurrentUser();
    
    const movement = {
        id: getNextId('stockMovements'),
        materialId: material.id,
        materialCode: material.code,
        materialName: material.name,
        type: type,
        quantity: quantity,
        referenceNumber: referenceNumber,
        notes: notes,
        date: date,
        userId: user.id,
        userName: user.fullName,
        createdAt: new Date().toISOString()
    };
    
    movements.push(movement);
    saveStockMovements(movements);
    
    closeMovementModal();
    loadMovements();
    showToast('Stock movement recorded successfully!');
}

function viewMovementDetails(id) {
    const movements = getStockMovements();
    const movement = movements.find(m => m.id === id);
    
    if (movement) {
        const content = `
            <div class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Date & Time</p>
                        <p class="font-semibold text-gray-900">${formatDateTime(movement.createdAt)}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Movement Type</p>
                        <span class="px-3 py-1 text-sm font-semibold rounded-full ${movement.type === 'in' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                            ${movement.type === 'in' ? 'Stock In' : 'Stock Out'}
                        </span>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Material Code</p>
                        <p class="font-semibold text-gray-900">${movement.materialCode}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Material Name</p>
                        <p class="font-semibold text-gray-900">${movement.materialName}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Quantity</p>
                        <p class="font-semibold ${movement.type === 'in' ? 'text-green-600' : 'text-red-600'}">
                            ${movement.type === 'in' ? '+' : '-'}${formatNumber(movement.quantity)}
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 mb-1">Reference Number</p>
                        <p class="font-semibold text-gray-900">${movement.referenceNumber || '-'}</p>
                    </div>
                    <div class="col-span-2">
                        <p class="text-sm text-gray-600 mb-1">Performed By</p>
                        <p class="font-semibold text-gray-900">${movement.userName}</p>
                    </div>
                    ${movement.notes ? `
                        <div class="col-span-2">
                            <p class="text-sm text-gray-600 mb-1">Notes</p>
                            <p class="text-gray-900">${movement.notes}</p>
                        </div>
                    ` : ''}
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

function exportMovements() {
    if (filteredMovements.length === 0) {
        showToast('No data to export', 'error');
        return;
    }
    
    const data = filteredMovements.map(m => ({
        'Date': formatDate(m.date),
        'Time': new Date(m.createdAt).toLocaleTimeString('id-ID'),
        'Material Code': m.materialCode,
        'Material Name': m.materialName,
        'Type': m.type === 'in' ? 'Stock In' : 'Stock Out',
        'Quantity': m.quantity,
        'Reference': m.referenceNumber || '',
        'Notes': m.notes || '',
        'User': m.userName
    }));
    
    exportToCSV(data, `stock-movements-${getTodayDate()}.csv`);
}