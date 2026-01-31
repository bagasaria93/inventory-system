let currentTab = 'stock-movement';
let smChart = null;
let prStatusChart = null;
let msCategoryChart = null;
let msValueChart = null;

function initReportsPage() {
    switchTab('stock-movement');
    populateReportFilters();
}

function populateReportFilters() {
    const materials = getMaterials();
    const categories = [...new Set(materials.map(m => m.category))];
    
    const lsCategory = document.getElementById('lsCategory');
    const msCategory = document.getElementById('msCategory');
    
    categories.forEach(cat => {
        const option1 = document.createElement('option');
        option1.value = cat;
        option1.textContent = cat;
        lsCategory.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = cat;
        option2.textContent = cat;
        msCategory.appendChild(option2);
    });
    
    const today = getTodayDate();
    const firstDay = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const firstDayStr = firstDay.toISOString().split('T')[0];
    
    document.getElementById('smDateFrom').value = firstDayStr;
    document.getElementById('smDateTo').value = today;
    document.getElementById('prDateFrom').value = firstDayStr;
    document.getElementById('prDateTo').value = today;
}

function switchTab(tab) {
    currentTab = tab;
    
    document.querySelectorAll('.report-tab').forEach(btn => {
        if (btn.getAttribute('data-tab') === tab) {
            btn.className = 'report-tab px-6 py-3 rounded-lg font-medium text-sm whitespace-nowrap transition bg-green-700 text-white';
        } else {
            btn.className = 'report-tab px-6 py-3 rounded-lg font-medium text-sm whitespace-nowrap transition bg-gray-100 text-gray-700 hover:bg-gray-200';
        }
    });
    
    document.querySelectorAll('.report-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    const contentMap = {
        'stock-movement': 'stockMovementReport',
        'low-stock': 'lowStockReport',
        'production': 'productionReport',
        'material-stock': 'materialStockReport'
    };
    
    document.getElementById(contentMap[tab]).classList.remove('hidden');
}

function generateStockMovementReport() {
    const dateFrom = document.getElementById('smDateFrom').value;
    const dateTo = document.getElementById('smDateTo').value;
    const type = document.getElementById('smType').value;
    
    const movements = getStockMovements().filter(m => {
        const matchesDate = (!dateFrom || m.date >= dateFrom) && (!dateTo || m.date <= dateTo);
        const matchesType = !type || m.type === type;
        return matchesDate && matchesType;
    });
    
    const totalIn = movements.filter(m => m.type === 'in').reduce((sum, m) => sum + m.quantity, 0);
    const totalOut = movements.filter(m => m.type === 'out').reduce((sum, m) => sum + m.quantity, 0);
    const netMovement = totalIn - totalOut;
    
    document.getElementById('smTotalIn').textContent = formatNumber(totalIn);
    document.getElementById('smTotalOut').textContent = formatNumber(totalOut);
    document.getElementById('smNetMovement').textContent = formatNumber(netMovement);
    
    const tableBody = document.getElementById('smTableBody');
    tableBody.innerHTML = movements.map(m => `
        <tr class="hover:bg-gray-50">
            <td class="px-6 py-4 text-sm text-gray-600">${formatDate(m.date)}</td>
            <td class="px-6 py-4 text-sm text-gray-900">${m.materialName}</td>
            <td class="px-6 py-4 text-center">
                <span class="px-2 py-1 text-xs font-semibold rounded-full ${m.type === 'in' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${m.type === 'in' ? 'Stock In' : 'Stock Out'}
                </span>
            </td>
            <td class="px-6 py-4 text-sm text-right font-semibold ${m.type === 'in' ? 'text-green-600' : 'text-red-600'}">
                ${m.type === 'in' ? '+' : '-'}${formatNumber(m.quantity)}
            </td>
            <td class="px-6 py-4 text-sm text-gray-600">${m.referenceNumber || '-'}</td>
        </tr>
    `).join('');
    
    renderStockMovementChart(movements, dateFrom, dateTo);
    
    document.getElementById('smResults').classList.remove('hidden');
    setTimeout(() => lucide.createIcons(), 100);
}

function renderStockMovementChart(movements, dateFrom, dateTo) {
    const ctx = document.getElementById('smChart');
    
    if (smChart) {
        smChart.destroy();
    }
    
    const dates = [];
    const currentDate = new Date(dateFrom);
    const endDate = new Date(dateTo);
    
    while (currentDate <= endDate) {
        dates.push(new Date(currentDate).toISOString().split('T')[0]);
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    const stockIn = dates.map(date => {
        return movements.filter(m => m.date === date && m.type === 'in')
            .reduce((sum, m) => sum + m.quantity, 0);
    });
    
    const stockOut = dates.map(date => {
        return movements.filter(m => m.date === date && m.type === 'out')
            .reduce((sum, m) => sum + m.quantity, 0);
    });
    
    smChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates.map(d => formatDate(d)),
            datasets: [
                {
                    label: 'Stock In',
                    data: stockIn,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Stock Out',
                    data: stockOut,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function exportStockMovementReport() {
    const dateFrom = document.getElementById('smDateFrom').value;
    const dateTo = document.getElementById('smDateTo').value;
    const type = document.getElementById('smType').value;
    
    const movements = getStockMovements().filter(m => {
        const matchesDate = (!dateFrom || m.date >= dateFrom) && (!dateTo || m.date <= dateTo);
        const matchesType = !type || m.type === type;
        return matchesDate && matchesType;
    });
    
    const data = movements.map(m => ({
        'Date': formatDate(m.date),
        'Material Code': m.materialCode,
        'Material Name': m.materialName,
        'Type': m.type === 'in' ? 'Stock In' : 'Stock Out',
        'Quantity': m.quantity,
        'Reference': m.referenceNumber || '',
        'Notes': m.notes || '',
        'User': m.userName
    }));
    
    exportToCSV(data, `stock-movement-report-${getTodayDate()}.csv`);
}

function generateLowStockReport() {
    const category = document.getElementById('lsCategory').value;
    
    let materials = getMaterials().filter(m => m.currentStock < m.minStock);
    
    if (category) {
        materials = materials.filter(m => m.category === category);
    }
    
    const tableBody = document.getElementById('lsTableBody');
    
    if (materials.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="px-6 py-12 text-center text-gray-500">No low stock materials found</td></tr>';
    } else {
        tableBody.innerHTML = materials.map(m => {
            const deficit = m.minStock - m.currentStock;
            const reorder = Math.ceil(deficit * 1.5);
            return `
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4 text-sm font-medium text-gray-900">${m.code}</td>
                    <td class="px-6 py-4 text-sm text-gray-900">${m.name}</td>
                    <td class="px-6 py-4 text-sm text-gray-600">${m.category}</td>
                    <td class="px-6 py-4 text-sm text-right text-red-600 font-semibold">${formatNumber(m.currentStock)}</td>
                    <td class="px-6 py-4 text-sm text-right text-gray-600">${formatNumber(m.minStock)}</td>
                    <td class="px-6 py-4 text-sm text-right text-red-600 font-semibold">${formatNumber(deficit)}</td>
                    <td class="px-6 py-4 text-sm text-gray-900">Reorder ${formatNumber(reorder)} ${m.unit}</td>
                </tr>
            `;
        }).join('');
    }
    
    document.getElementById('lsResults').classList.remove('hidden');
}

function generateProductionReport() {
    const dateFrom = document.getElementById('prDateFrom').value;
    const dateTo = document.getElementById('prDateTo').value;
    const status = document.getElementById('prStatus').value;
    
    const orders = getProductionOrders().filter(o => {
        const matchesDate = (!dateFrom || o.orderDate >= dateFrom) && (!dateTo || o.orderDate <= dateTo);
        const matchesStatus = !status || o.status === status;
        return matchesDate && matchesStatus;
    });
    
    const statusCounts = {
        draft: orders.filter(o => o.status === 'draft').length,
        'in-progress': orders.filter(o => o.status === 'in-progress').length,
        completed: orders.filter(o => o.status === 'completed').length,
        closed: orders.filter(o => o.status === 'closed').length
    };
    
    document.getElementById('prDraft').textContent = statusCounts.draft;
    document.getElementById('prInProgress').textContent = statusCounts['in-progress'];
    document.getElementById('prCompleted').textContent = statusCounts.completed;
    document.getElementById('prClosed').textContent = statusCounts.closed;
    
    renderProductionStatusChart(statusCounts);
    renderTopMaterials(orders);
    
    document.getElementById('prResults').classList.remove('hidden');
}

function renderProductionStatusChart(statusCounts) {
    const ctx = document.getElementById('prStatusChart');
    
    if (prStatusChart) {
        prStatusChart.destroy();
    }
    
    prStatusChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Draft', 'In Progress', 'Completed', 'Closed'],
            datasets: [{
                data: [statusCounts.draft, statusCounts['in-progress'], statusCounts.completed, statusCounts.closed],
                backgroundColor: ['#9ca3af', '#3b82f6', '#10b981', '#1e293b']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function renderTopMaterials(orders) {
    const materialUsage = {};
    
    orders.forEach(order => {
        order.materials.forEach(m => {
            if (!materialUsage[m.materialName]) {
                materialUsage[m.materialName] = 0;
            }
            materialUsage[m.materialName] += m.quantity;
        });
    });
    
    const topMaterials = Object.entries(materialUsage)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const container = document.getElementById('prTopMaterials');
    
    if (topMaterials.length === 0) {
        container.innerHTML = '<p class="text-sm text-gray-500 text-center py-4">No materials used</p>';
    } else {
        const maxUsage = topMaterials[0][1];
        container.innerHTML = topMaterials.map(([name, usage]) => {
            const percentage = (usage / maxUsage) * 100;
            return `
                <div>
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm font-medium text-gray-900">${name}</span>
                        <span class="text-sm font-semibold text-green-700">${formatNumber(usage)}</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-green-600 h-2 rounded-full" style="width: ${percentage}%"></div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function generateMaterialStockReport() {
    const category = document.getElementById('msCategory').value;
    const status = document.getElementById('msStatus').value;
    
    let materials = getMaterials();
    
    if (category) {
        materials = materials.filter(m => m.category === category);
    }
    
    if (status) {
        materials = materials.filter(m => {
            const stockStatus = getStockStatus(m.currentStock, m.minStock);
            if (status === 'normal') return stockStatus === 'normal' || stockStatus === 'warning';
            if (status === 'low') return stockStatus === 'low';
            if (status === 'out') return stockStatus === 'out';
            return true;
        });
    }
    
    const totalMaterials = materials.length;
    const totalValue = materials.reduce((sum, m) => sum + (m.currentStock * m.price), 0);
    const lowStock = materials.filter(m => m.currentStock < m.minStock).length;
    
    document.getElementById('msTotalMaterials').textContent = totalMaterials;
    document.getElementById('msTotalValue').textContent = formatCurrency(totalValue);
    document.getElementById('msLowStock').textContent = lowStock;
    
    const tableBody = document.getElementById('msTableBody');
    
    if (materials.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="px-6 py-12 text-center text-gray-500">No materials found</td></tr>';
    } else {
        tableBody.innerHTML = materials.map(m => {
            const totalValue = m.currentStock * m.price;
            const stockStatus = getStockStatus(m.currentStock, m.minStock);
            return `
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4 text-sm font-medium text-gray-900">${m.code}</td>
                    <td class="px-6 py-4 text-sm text-gray-900">${m.name}</td>
                    <td class="px-6 py-4 text-sm text-gray-600">${m.category}</td>
                    <td class="px-6 py-4 text-sm text-right text-gray-900">${formatNumber(m.currentStock)}</td>
                    <td class="px-6 py-4 text-sm text-right text-gray-600">${formatCurrency(m.price)}</td>
                    <td class="px-6 py-4 text-sm text-right font-semibold text-green-700">${formatCurrency(totalValue)}</td>
                    <td class="px-6 py-4 text-center">${getStockStatusBadge(stockStatus)}</td>
                </tr>
            `;
        }).join('');
    }
    
    renderMaterialStockCharts(materials);
    
    document.getElementById('msResults').classList.remove('hidden');
    setTimeout(() => lucide.createIcons(), 100);
}

function renderMaterialStockCharts(materials) {
    const categoryData = {};
    const categoryValue = {};
    
    materials.forEach(m => {
        if (!categoryData[m.category]) {
            categoryData[m.category] = 0;
            categoryValue[m.category] = 0;
        }
        categoryData[m.category] += 1;
        categoryValue[m.category] += m.currentStock * m.price;
    });
    
    const ctxCategory = document.getElementById('msCategoryChart');
    const ctxValue = document.getElementById('msValueChart');
    
    if (msCategoryChart) {
        msCategoryChart.destroy();
    }
    if (msValueChart) {
        msValueChart.destroy();
    }
    
    const categories = Object.keys(categoryData);
    const colors = ['#15803d', '#16a34a', '#22c55e', '#4ade80', '#86efac'];
    
    msCategoryChart = new Chart(ctxCategory, {
        type: 'pie',
        data: {
            labels: categories,
            datasets: [{
                data: Object.values(categoryData),
                backgroundColor: colors.slice(0, categories.length)
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    msValueChart = new Chart(ctxValue, {
        type: 'bar',
        data: {
            labels: categories,
            datasets: [{
                label: 'Total Value',
                data: Object.values(categoryValue),
                backgroundColor: '#15803d'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'Rp ' + value.toLocaleString('id-ID');
                        }
                    }
                }
            }
        }
    });
}