let currentPage = 1;
let itemsPerPage = 10;
let filteredMaterials = [];
let allMaterials = [];
let sortColumn = '';
let sortDirection = 'asc';
let deleteId = null;

function initMaterialsPage() {
    loadMaterials();
    populateFilters();
    setupEventListeners();
}

function loadMaterials() {
    allMaterials = getMaterials();
    filteredMaterials = [...allMaterials];
    renderMaterials();
}

function populateFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const categories = [...new Set(allMaterials.map(m => m.category))];
    
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categoryFilter.appendChild(option);
    });
    
    const modalCategory = document.getElementById('materialCategory');
    SAMPLE_CATEGORIES.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        modalCategory.appendChild(option);
    });
    
    const modalSupplier = document.getElementById('materialSupplier');
    SAMPLE_SUPPLIERS.forEach(sup => {
        const option = document.createElement('option');
        option.value = sup;
        option.textContent = sup;
        modalSupplier.appendChild(option);
    });
}

function setupEventListeners() {
    document.getElementById('searchInput').addEventListener('input', filterMaterials);
    document.getElementById('categoryFilter').addEventListener('change', filterMaterials);
    document.getElementById('materialForm').addEventListener('submit', saveMaterial);
}

function filterMaterials() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    
    filteredMaterials = allMaterials.filter(material => {
        const matchesSearch = material.name.toLowerCase().includes(searchTerm) || 
                            material.code.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || material.category === category;
        return matchesSearch && matchesCategory;
    });
    
    currentPage = 1;
    renderMaterials();
}

function sortTable(column) {
    if (sortColumn === column) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        sortColumn = column;
        sortDirection = 'asc';
    }
    
    filteredMaterials.sort((a, b) => {
        let aVal = a[column];
        let bVal = b[column];
        
        if (typeof aVal === 'string') {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
        }
        
        if (sortDirection === 'asc') {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
    
    renderMaterials();
}

function renderMaterials() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedMaterials = filteredMaterials.slice(start, end);
    
    const tbody = document.getElementById('materialsTable');
    
    if (paginatedMaterials.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="px-6 py-12 text-center text-gray-500">No materials found</td></tr>';
    } else {
        tbody.innerHTML = paginatedMaterials.map(material => {
            const status = getStockStatus(material.currentStock, material.minStock);
            return `
                <tr class="hover:bg-gray-50 transition">
                    <td class="px-6 py-4 text-sm font-medium text-gray-900">${material.code}</td>
                    <td class="px-6 py-4 text-sm font-semibold text-gray-900">${material.name}</td>
                    <td class="px-6 py-4 text-sm text-gray-600">${material.category}</td>
                    <td class="px-6 py-4 text-sm text-gray-600">${material.unit}</td>
                    <td class="px-6 py-4 text-center">
                        <span class="text-sm font-semibold ${status === 'low' || status === 'out' ? 'text-red-600' : status === 'warning' ? 'text-yellow-600' : 'text-green-600'}">
                            ${material.currentStock}
                        </span>
                    </td>
                    <td class="px-6 py-4 text-center text-sm text-gray-600">${material.minStock} / ${material.maxStock}</td>
                    <td class="px-6 py-4 text-center">${getStockStatusBadge(status)}</td>
                    <td class="px-6 py-4 text-center">
                        <div class="flex items-center justify-center space-x-2">
                            <button onclick="editMaterial(${material.id})" class="text-blue-600 hover:text-blue-800">
                                <i data-lucide="edit" class="w-4 h-4"></i>
                            </button>
                            <button onclick="openDeleteModal(${material.id})" class="text-red-600 hover:text-red-800">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    document.getElementById('showingStart').textContent = filteredMaterials.length > 0 ? start + 1 : 0;
    document.getElementById('showingEnd').textContent = Math.min(end, filteredMaterials.length);
    document.getElementById('totalItems').textContent = filteredMaterials.length;
    
    renderPagination();
    setTimeout(() => lucide.createIcons(), 100);
}

function renderPagination() {
    const totalPages = Math.ceil(filteredMaterials.length / itemsPerPage);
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
    renderMaterials();
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderMaterials();
    }
}

function nextPage() {
    const totalPages = Math.ceil(filteredMaterials.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderMaterials();
    }
}

function openAddMaterialModal() {
    document.getElementById('modalTitle').textContent = 'Add New Material';
    document.getElementById('materialForm').reset();
    document.getElementById('materialId').value = '';
    document.getElementById('materialCode').value = generateMaterialCode();
    document.getElementById('materialModal').classList.remove('hidden');
    setTimeout(() => lucide.createIcons(), 100);
}

function editMaterial(id) {
    const materials = getMaterials();
    const material = materials.find(m => m.id === id);
    
    if (material) {
        document.getElementById('modalTitle').textContent = 'Edit Material';
        document.getElementById('materialId').value = material.id;
        document.getElementById('materialCode').value = material.code;
        document.getElementById('materialName').value = material.name;
        document.getElementById('materialCategory').value = material.category;
        document.getElementById('materialSupplier').value = material.supplier;
        document.getElementById('materialUnit').value = material.unit;
        document.getElementById('currentStock').value = material.currentStock;
        document.getElementById('minStock').value = material.minStock;
        document.getElementById('maxStock').value = material.maxStock;
        document.getElementById('unitPrice').value = material.price;
        document.getElementById('materialNotes').value = material.notes;
        
        document.getElementById('materialModal').classList.remove('hidden');
        setTimeout(() => lucide.createIcons(), 100);
    }
}

function closeMaterialModal() {
    document.getElementById('materialModal').classList.add('hidden');
}

function generateMaterialCode() {
    const materials = getMaterials();
    const nextNumber = materials.length + 1;
    return generateCode('MTL', nextNumber);
}

function saveMaterial(e) {
    e.preventDefault();
    
    const materials = getMaterials();
    const id = document.getElementById('materialId').value;
    
    const material = {
        code: document.getElementById('materialCode').value,
        name: document.getElementById('materialName').value,
        category: document.getElementById('materialCategory').value,
        supplier: document.getElementById('materialSupplier').value,
        unit: document.getElementById('materialUnit').value,
        currentStock: parseInt(document.getElementById('currentStock').value),
        minStock: parseInt(document.getElementById('minStock').value),
        maxStock: parseInt(document.getElementById('maxStock').value),
        price: parseInt(document.getElementById('unitPrice').value),
        notes: document.getElementById('materialNotes').value,
        updatedAt: new Date().toISOString().split('T')[0]
    };
    
    if (id) {
        const index = materials.findIndex(m => m.id === parseInt(id));
        materials[index] = { ...materials[index], ...material };
        showToast('Material updated successfully!');
    } else {
        material.id = getNextId('materials');
        material.createdAt = new Date().toISOString().split('T')[0];
        materials.push(material);
        showToast('Material added successfully!');
    }
    
    saveMaterials(materials);
    closeMaterialModal();
    loadMaterials();
}

function openDeleteModal(id) {
    deleteId = id;
    const materials = getMaterials();
    const material = materials.find(m => m.id === id);
    
    if (material) {
        document.getElementById('deleteCode').textContent = material.code;
        document.getElementById('deleteName').textContent = material.name;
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
        const materials = getMaterials();
        const filtered = materials.filter(m => m.id !== deleteId);
        saveMaterials(filtered);
        closeDeleteModal();
        loadMaterials();
        showToast('Material deleted successfully!');
    }
}