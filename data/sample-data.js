const SAMPLE_CATEGORIES = [
    'Metal',
    'Bearing',
    'Seal & Gasket',
    'Fastener',
    'Electronics'
];

const SAMPLE_SUPPLIERS = [
    'PT Logam Jaya Abadi',
    'CV Teknik Mandiri',
    'Toko Bearing Sejahtera',
    'PT Mitra Komponen Indonesia',
    'CV Elektro Nusantara'
];

const SAMPLE_MATERIALS = [
    {
        id: 1,
        code: 'MTL001',
        name: 'Plat Besi SS304 2mm',
        category: 'Metal',
        supplier: 'PT Logam Jaya Abadi',
        unit: 'Sheet',
        currentStock: 150,
        minStock: 50,
        maxStock: 300,
        price: 250000,
        notes: 'Stainless steel grade 304',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 2,
        code: 'MTL002',
        name: 'Plat Aluminium 3mm',
        category: 'Metal',
        supplier: 'PT Logam Jaya Abadi',
        unit: 'Sheet',
        currentStock: 80,
        minStock: 40,
        maxStock: 200,
        price: 185000,
        notes: 'Aluminum sheet 1200x2400mm',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 3,
        code: 'MTL003',
        name: 'Pipa Besi 2 inch',
        category: 'Metal',
        supplier: 'PT Logam Jaya Abadi',
        unit: 'Meter',
        currentStock: 180,
        minStock: 100,
        maxStock: 400,
        price: 125000,
        notes: 'Mild steel pipe 6m',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 4,
        code: 'MTL004',
        name: 'Plat Baja Hitam 5mm',
        category: 'Metal',
        supplier: 'PT Logam Jaya Abadi',
        unit: 'Sheet',
        currentStock: 45,
        minStock: 30,
        maxStock: 150,
        price: 320000,
        notes: 'Hot rolled steel plate',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 5,
        code: 'MTL005',
        name: 'Besi Siku 40x40',
        category: 'Metal',
        supplier: 'PT Logam Jaya Abadi',
        unit: 'Meter',
        currentStock: 220,
        minStock: 80,
        maxStock: 350,
        price: 95000,
        notes: 'L-shaped steel angle',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 6,
        code: 'MTL006',
        name: 'Bearing 6205',
        category: 'Bearing',
        supplier: 'Toko Bearing Sejahtera',
        unit: 'Pcs',
        currentStock: 200,
        minStock: 100,
        maxStock: 500,
        price: 75000,
        notes: 'Deep groove ball bearing',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 7,
        code: 'MTL007',
        name: 'Bearing 6206',
        category: 'Bearing',
        supplier: 'Toko Bearing Sejahtera',
        unit: 'Pcs',
        currentStock: 45,
        minStock: 80,
        maxStock: 400,
        price: 95000,
        notes: 'Deep groove ball bearing',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 8,
        code: 'MTL008',
        name: 'Bearing 6207',
        category: 'Bearing',
        supplier: 'Toko Bearing Sejahtera',
        unit: 'Pcs',
        currentStock: 30,
        minStock: 60,
        maxStock: 300,
        price: 115000,
        notes: 'Deep groove ball bearing',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 9,
        code: 'MTL009',
        name: 'Bearing 6208',
        category: 'Bearing',
        supplier: 'Toko Bearing Sejahtera',
        unit: 'Pcs',
        currentStock: 120,
        minStock: 70,
        maxStock: 350,
        price: 135000,
        notes: 'Heavy duty bearing',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 10,
        code: 'MTL010',
        name: 'Seal Karet NBR',
        category: 'Seal & Gasket',
        supplier: 'CV Teknik Mandiri',
        unit: 'Pcs',
        currentStock: 350,
        minStock: 150,
        maxStock: 600,
        price: 15000,
        notes: 'Nitrile rubber seal',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 11,
        code: 'MTL011',
        name: 'O-Ring Set',
        category: 'Seal & Gasket',
        supplier: 'CV Teknik Mandiri',
        unit: 'Box',
        currentStock: 120,
        minStock: 50,
        maxStock: 250,
        price: 225000,
        notes: 'Assorted O-ring kit',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 12,
        code: 'MTL012',
        name: 'Gasket Flange',
        category: 'Seal & Gasket',
        supplier: 'CV Teknik Mandiri',
        unit: 'Pcs',
        currentStock: 95,
        minStock: 50,
        maxStock: 200,
        price: 65000,
        notes: 'Rubber gasket for flange',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 13,
        code: 'MTL013',
        name: 'Baut M8x20',
        category: 'Fastener',
        supplier: 'PT Mitra Komponen Indonesia',
        unit: 'Pcs',
        currentStock: 800,
        minStock: 500,
        maxStock: 2000,
        price: 2500,
        notes: 'Hex bolt with nut',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 14,
        code: 'MTL014',
        name: 'Baut M12x30',
        category: 'Fastener',
        supplier: 'PT Mitra Komponen Indonesia',
        unit: 'Pcs',
        currentStock: 650,
        minStock: 400,
        maxStock: 1500,
        price: 3500,
        notes: 'Hex bolt M12',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    },
    {
        id: 15,
        code: 'MTL015',
        name: 'Motor Listrik 3HP',
        category: 'Electronics',
        supplier: 'CV Elektro Nusantara',
        unit: 'Pcs',
        currentStock: 25,
        minStock: 10,
        maxStock: 50,
        price: 3500000,
        notes: '3 phase electric motor',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-15'
    }
];

const SAMPLE_MOVEMENTS = [
    {
        id: 1,
        materialId: 1,
        materialCode: 'MTL001',
        materialName: 'Plat Besi SS304 2mm',
        type: 'in',
        quantity: 50,
        referenceNumber: 'PO-2025-001',
        notes: 'Pembelian bulanan',
        date: '2025-01-25',
        userId: 1,
        userName: 'Budi Santoso',
        createdAt: '2025-01-25T10:30:00'
    },
    {
        id: 2,
        materialId: 5,
        materialCode: 'MTL005',
        materialName: 'Bearing 6205',
        type: 'out',
        quantity: 25,
        referenceNumber: 'PROD-001',
        notes: 'Untuk produksi mesin conveyor',
        date: '2025-01-25',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-25T14:20:00'
    },
    {
        id: 3,
        materialId: 14,
        materialCode: 'MTL014',
        materialName: 'Motor Listrik 3HP',
        type: 'in',
        quantity: 10,
        referenceNumber: 'PO-2025-002',
        notes: 'Stock maintenance',
        date: '2025-01-26',
        userId: 2,
        userName: 'Siti Nurhaliza',
        createdAt: '2025-01-26T09:15:00'
    },
    {
        id: 4,
        materialId: 9,
        materialCode: 'MTL009',
        materialName: 'Seal Karet NBR',
        type: 'out',
        quantity: 40,
        referenceNumber: 'PROD-002',
        notes: 'Assembly line usage',
        date: '2025-01-26',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-26T11:45:00'
    },
    {
        id: 5,
        materialId: 12,
        materialCode: 'MTL012',
        materialName: 'Baut M8x20',
        type: 'in',
        quantity: 300,
        referenceNumber: 'PO-2025-003',
        notes: 'Bulk purchase',
        date: '2025-01-26',
        userId: 2,
        userName: 'Siti Nurhaliza',
        createdAt: '2025-01-26T16:00:00'
    },
    {
        id: 6,
        materialId: 6,
        materialCode: 'MTL006',
        materialName: 'Bearing 6206',
        type: 'in',
        quantity: 30,
        referenceNumber: 'PO-2025-004',
        notes: 'Restocking low stock item',
        date: '2025-01-27',
        userId: 2,
        userName: 'Siti Nurhaliza',
        createdAt: '2025-01-27T13:30:00'
    },
    {
        id: 7,
        materialId: 2,
        materialCode: 'MTL002',
        materialName: 'Plat Aluminium 3mm',
        type: 'out',
        quantity: 20,
        referenceNumber: 'PROD-003',
        notes: 'Custom fabrication',
        date: '2025-01-27',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-27T08:00:00'
    },
    {
        id: 8,
        materialId: 13,
        materialCode: 'MTL013',
        materialName: 'Baut M12x30',
        type: 'out',
        quantity: 150,
        referenceNumber: 'PROD-003',
        notes: 'Production use',
        date: '2025-01-27',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-27T10:20:00'
    },
    {
        id: 9,
        materialId: 7,
        materialCode: 'MTL007',
        materialName: 'Bearing 6207',
        type: 'in',
        quantity: 45,
        referenceNumber: 'PO-2025-005',
        notes: 'New stock delivery',
        date: '2025-01-28',
        userId: 2,
        userName: 'Siti Nurhaliza',
        createdAt: '2025-01-28T15:10:00'
    },
    {
        id: 10,
        materialId: 3,
        materialCode: 'MTL003',
        materialName: 'Pipa Besi 2 inch',
        type: 'out',
        quantity: 60,
        referenceNumber: 'PROD-004',
        notes: 'Pipe installation project',
        date: '2025-01-28',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-28T10:25:00'
    },
    {
        id: 11,
        materialId: 10,
        materialCode: 'MTL010',
        materialName: 'O-Ring Set',
        type: 'out',
        quantity: 15,
        referenceNumber: 'PROD-004',
        notes: 'Maintenance kit',
        date: '2025-01-28',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-28T11:00:00'
    },
    {
        id: 12,
        materialId: 15,
        materialCode: 'MTL015',
        materialName: 'Sensor Proximity',
        type: 'in',
        quantity: 25,
        referenceNumber: 'PO-2025-006',
        notes: 'Automation stock',
        date: '2025-01-29',
        userId: 2,
        userName: 'Siti Nurhaliza',
        createdAt: '2025-01-29T14:40:00'
    },
    {
        id: 13,
        materialId: 1,
        materialCode: 'MTL001',
        materialName: 'Plat Besi SS304 2mm',
        type: 'out',
        quantity: 35,
        referenceNumber: 'PROD-005',
        notes: 'Fabrication work',
        date: '2025-01-29',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-29T09:30:00'
    },
    {
        id: 14,
        materialId: 8,
        materialCode: 'MTL008',
        materialName: 'Bearing 6208',
        type: 'out',
        quantity: 30,
        referenceNumber: 'PROD-005',
        notes: 'Heavy machinery repair',
        date: '2025-01-29',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-29T11:15:00'
    },
    {
        id: 15,
        materialId: 4,
        materialCode: 'MTL004',
        materialName: 'Plat Baja Hitam 5mm',
        type: 'in',
        quantity: 40,
        referenceNumber: 'PO-2025-007',
        notes: 'Project material',
        date: '2025-01-30',
        userId: 2,
        userName: 'Siti Nurhaliza',
        createdAt: '2025-01-30T11:20:00'
    },
    {
        id: 16,
        materialId: 11,
        materialCode: 'MTL011',
        materialName: 'Gasket Flange',
        type: 'out',
        quantity: 25,
        referenceNumber: 'PROD-006',
        notes: 'Pipe flange installation',
        date: '2025-01-30',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-30T16:15:00'
    },
    {
        id: 17,
        materialId: 12,
        materialCode: 'MTL012',
        materialName: 'Baut M8x20',
        type: 'out',
        quantity: 200,
        referenceNumber: 'PROD-006',
        notes: 'Assembly fasteners',
        date: '2025-01-30',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-30T16:30:00'
    },
    {
        id: 18,
        materialId: 5,
        materialCode: 'MTL005',
        materialName: 'Bearing 6205',
        type: 'in',
        quantity: 80,
        referenceNumber: 'PO-2025-008',
        notes: 'Large restock order',
        date: '2025-01-31',
        userId: 2,
        userName: 'Siti Nurhaliza',
        createdAt: '2025-01-31T08:45:00'
    },
    {
        id: 19,
        materialId: 9,
        materialCode: 'MTL009',
        materialName: 'Seal Karet NBR',
        type: 'out',
        quantity: 50,
        referenceNumber: 'PROD-007',
        notes: 'Sealing work',
        date: '2025-01-31',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-31T13:00:00'
    },
    {
        id: 20,
        materialId: 3,
        materialCode: 'MTL003',
        materialName: 'Pipa Besi 2 inch',
        type: 'in',
        quantity: 100,
        referenceNumber: 'PO-2025-009',
        notes: 'Monthly stock replenishment',
        date: '2025-01-31',
        userId: 2,
        userName: 'Siti Nurhaliza',
        createdAt: '2025-01-31T15:30:00'
    },
    {
        id: 21,
        materialId: 13,
        materialCode: 'MTL013',
        materialName: 'Baut M12x30',
        type: 'out',
        quantity: 120,
        referenceNumber: 'PROD-007',
        notes: 'Heavy duty assembly',
        date: '2025-01-31',
        userId: 3,
        userName: 'Andi Wijaya',
        createdAt: '2025-01-31T10:15:00'
    }
];

const SAMPLE_PRODUCTION_ORDERS = [
    {
        id: 1,
        orderNumber: 'PO-20250125-001',
        orderDate: '2025-01-25',
        status: 'completed',
        startDate: '2025-01-25',
        completionDate: '2025-01-28',
        notes: 'Conveyor system untuk client PT ABC',
        materials: [
            { materialId: 5, materialName: 'Bearing 6205', quantity: 12, unit: 'Pcs' },
            { materialId: 12, materialName: 'Baut M8x20', quantity: 150, unit: 'Pcs' },
            { materialId: 14, materialName: 'Motor Listrik 3HP', quantity: 2, unit: 'Pcs' }
        ],
        createdBy: 'Budi Santoso',
        createdAt: '2025-01-25T09:00:00'
    },
    {
        id: 2,
        orderNumber: 'PO-20250126-001',
        orderDate: '2025-01-26',
        status: 'in-progress',
        startDate: '2025-01-26',
        completionDate: null,
        notes: 'Custom machinery parts',
        materials: [
            { materialId: 1, materialName: 'Plat Besi SS304 2mm', quantity: 25, unit: 'Sheet' },
            { materialId: 6, materialName: 'Bearing 6206', quantity: 8, unit: 'Pcs' },
            { materialId: 9, materialName: 'Seal Karet NBR', quantity: 30, unit: 'Pcs' }
        ],
        createdBy: 'Andi Wijaya',
        createdAt: '2025-01-26T10:30:00'
    },
    {
        id: 3,
        orderNumber: 'PO-20250127-001',
        orderDate: '2025-01-27',
        status: 'draft',
        startDate: null,
        completionDate: null,
        notes: 'Planned production untuk bulan depan',
        materials: [
            { materialId: 2, materialName: 'Plat Aluminium 3mm', quantity: 20, unit: 'Sheet' },
            { materialId: 13, materialName: 'Baut M12x30', quantity: 200, unit: 'Pcs' }
        ],
        createdBy: 'Andi Wijaya',
        createdAt: '2025-01-27T14:15:00'
    },
    {
        id: 4,
        orderNumber: 'PO-20250128-001',
        orderDate: '2025-01-28',
        status: 'in-progress',
        startDate: '2025-01-28',
        completionDate: null,
        notes: 'Pipe installation project',
        materials: [
            { materialId: 3, materialName: 'Pipa Besi 2 inch', quantity: 60, unit: 'Meter' },
            { materialId: 11, materialName: 'Gasket Flange', quantity: 15, unit: 'Pcs' },
            { materialId: 10, materialName: 'O-Ring Set', quantity: 5, unit: 'Box' }
        ],
        createdBy: 'Budi Santoso',
        createdAt: '2025-01-28T11:00:00'
    },
    {
        id: 5,
        orderNumber: 'PO-20250129-001',
        orderDate: '2025-01-29',
        status: 'completed',
        startDate: '2025-01-29',
        completionDate: '2025-01-31',
        notes: 'Heavy machinery maintenance',
        materials: [
            { materialId: 7, materialName: 'Bearing 6207', quantity: 15, unit: 'Pcs' },
            { materialId: 8, materialName: 'Bearing 6208', quantity: 10, unit: 'Pcs' },
            { materialId: 9, materialName: 'Seal Karet NBR', quantity: 25, unit: 'Pcs' }
        ],
        createdBy: 'Andi Wijaya',
        createdAt: '2025-01-29T08:45:00'
    },
    {
        id: 6,
        orderNumber: 'PO-20250130-001',
        orderDate: '2025-01-30',
        status: 'in-progress',
        startDate: '2025-01-30',
        completionDate: null,
        notes: 'Steel fabrication project',
        materials: [
            { materialId: 4, materialName: 'Plat Baja Hitam 5mm', quantity: 30, unit: 'Sheet' },
            { materialId: 12, materialName: 'Baut M8x20', quantity: 180, unit: 'Pcs' },
            { materialId: 13, materialName: 'Baut M12x30', quantity: 100, unit: 'Pcs' }
        ],
        createdBy: 'Andi Wijaya',
        createdAt: '2025-01-30T13:20:00'
    },
    {
        id: 7,
        orderNumber: 'PO-20250131-001',
        orderDate: '2025-01-31',
        status: 'draft',
        startDate: null,
        completionDate: null,
        notes: 'Automation system upgrade',
        materials: [
            { materialId: 15, materialName: 'Sensor Proximity', quantity: 12, unit: 'Pcs' },
            { materialId: 14, materialName: 'Motor Listrik 3HP', quantity: 3, unit: 'Pcs' }
        ],
        createdBy: 'Budi Santoso',
        createdAt: '2025-01-31T16:00:00'
    },
    {
        id: 8,
        orderNumber: 'PO-20250131-002',
        orderDate: '2025-01-31',
        status: 'in-progress',
        startDate: '2025-01-31',
        completionDate: null,
        notes: 'Client special order PT XYZ',
        materials: [
            { materialId: 1, materialName: 'Plat Besi SS304 2mm', quantity: 40, unit: 'Sheet' },
            { materialId: 5, materialName: 'Bearing 6205', quantity: 20, unit: 'Pcs' },
            { materialId: 9, materialName: 'Seal Karet NBR', quantity: 35, unit: 'Pcs' }
        ],
        createdBy: 'Andi Wijaya',
        createdAt: '2025-01-31T09:30:00'
    }
];

const DEMO_USERS = [
    {
        id: 1,
        username: 'admin',
        password: 'admin123',
        fullName: 'Budi Santoso',
        role: 'Administrator'
    },
    {
        id: 2,
        username: 'warehouse',
        password: 'warehouse123',
        fullName: 'Siti Nurhaliza',
        role: 'Warehouse Staff'
    },
    {
        id: 3,
        username: 'production',
        password: 'production123',
        fullName: 'Andi Wijaya',
        role: 'Production Manager'
    }
];

function initializeSampleData() {
    localStorage.setItem('materials', JSON.stringify(SAMPLE_MATERIALS));
    localStorage.setItem('stockMovements', JSON.stringify(SAMPLE_MOVEMENTS));
    localStorage.setItem('productionOrders', JSON.stringify(SAMPLE_PRODUCTION_ORDERS));
    localStorage.setItem('demoUsers', JSON.stringify(DEMO_USERS));
}

initializeSampleData();