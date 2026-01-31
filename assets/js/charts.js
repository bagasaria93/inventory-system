function renderStockTrendChart(movements) {
    const ctx = document.getElementById('stockTrendChart');
    
    const last7Days = [
        '2025-01-25',
        '2025-01-26',
        '2025-01-27',
        '2025-01-28',
        '2025-01-29',
        '2025-01-30',
        '2025-01-31'
    ];
    
    const stockIn = last7Days.map(date => {
        return movements.filter(m => m.date === date && m.type === 'in')
            .reduce((sum, m) => sum + m.quantity, 0);
    });
    
    const stockOut = last7Days.map(date => {
        return movements.filter(m => m.date === date && m.type === 'out')
            .reduce((sum, m) => sum + m.quantity, 0);
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['25 Jan', '26 Jan', '27 Jan', '28 Jan', '29 Jan', '30 Jan', '31 Jan'],
            datasets: [
                {
                    label: 'Stock In',
                    data: stockIn,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Stock Out',
                    data: stockOut,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

function renderCategoryChart(materials) {
    const ctx = document.getElementById('categoryChart');
    
    const categoryCount = {};
    materials.forEach(m => {
        if (!categoryCount[m.category]) {
            categoryCount[m.category] = 0;
        }
        categoryCount[m.category]++;
    });
    
    const categories = Object.keys(categoryCount);
    const counts = Object.values(categoryCount);
    
    const colors = {
        'Metal': '#15803d',
        'Bearing': '#3b82f6',
        'Seal & Gasket': '#f97316',
        'Fastener': '#a855f7',
        'Electronics': '#eab308'
    };
    
    const backgroundColors = categories.map(cat => colors[cat] || '#6b7280');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: counts,
                backgroundColor: backgroundColors,
                borderWidth: 3,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}