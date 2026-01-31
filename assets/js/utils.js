function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    const dateOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit' };
    return date.toLocaleDateString('id-ID', dateOptions) + ' ' + date.toLocaleTimeString('id-ID', timeOptions);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function formatNumber(number) {
    return new Intl.NumberFormat('id-ID').format(number);
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (type === 'success') {
        toast.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300';
    } else if (type === 'error') {
        toast.className = 'fixed top-4 right-4 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300';
    }
    
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
    
    setTimeout(() => {
        lucide.createIcons();
    }, 100);
}

function getStockStatus(currentStock, minStock) {
    if (currentStock === 0) return 'out';
    if (currentStock < minStock) return 'low';
    if (currentStock < minStock * 1.2) return 'warning';
    return 'normal';
}

function getStockStatusBadge(status) {
    const badges = {
        'normal': '<span class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Normal</span>',
        'warning': '<span class="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">Low Soon</span>',
        'low': '<span class="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Low Stock</span>',
        'out': '<span class="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">Out of Stock</span>'
    };
    return badges[status] || badges['normal'];
}

function getProductionStatusBadge(status) {
    const badges = {
        'draft': '<span class="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">Draft</span>',
        'in-progress': '<span class="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">In Progress</span>',
        'completed': '<span class="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">Completed</span>',
        'closed': '<span class="px-3 py-1 text-xs font-semibold rounded-full bg-gray-200 text-gray-800">Closed</span>'
    };
    return badges[status] || badges['draft'];
}

function generateCode(prefix, number) {
    return `${prefix}${String(number).padStart(3, '0')}`;
}

function exportToCSV(data, filename) {
    if (data.length === 0) {
        showToast('No data to export', 'error');
        return;
    }
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
            const value = row[header];
            if (typeof value === 'string' && value.includes(',')) {
                return `"${value}"`;
            }
            return value;
        }).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast('Export successful!', 'success');
}

function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function toggleNotifications() {
    const menu = document.getElementById('notificationDropdown');
    const overlay = document.getElementById('dropdownOverlay');
    const profileMenu = document.getElementById('profileDropdown');
    
    if (profileMenu && profileMenu.classList.contains('show')) {
        profileMenu.classList.remove('show');
    }
    
    menu.classList.toggle('show');
    overlay.classList.toggle('show');
    
    if (menu.classList.contains('show')) {
        document.getElementById('notificationBadge').textContent = '0';
    }
}

function toggleProfile() {
    const menu = document.getElementById('profileDropdown');
    const overlay = document.getElementById('dropdownOverlay');
    const notifMenu = document.getElementById('notificationDropdown');
    
    if (notifMenu && notifMenu.classList.contains('show')) {
        notifMenu.classList.remove('show');
    }
    
    menu.classList.toggle('show');
    overlay.classList.toggle('show');
}

function closeAllDropdowns() {
    const notifMenu = document.getElementById('notificationDropdown');
    const profileMenu = document.getElementById('profileDropdown');
    const overlay = document.getElementById('dropdownOverlay');
    
    if (notifMenu) notifMenu.classList.remove('show');
    if (profileMenu) profileMenu.classList.remove('show');
    if (overlay) overlay.classList.remove('show');
}

function markAllAsRead() {
    showToast('All notifications marked as read', 'success');
    document.getElementById('notificationBadge').textContent = '0';
}