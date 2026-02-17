export const MENU_DATA = {
    beverages: [
        {
            id: 'cubana',
            name: 'Miche Cubana',
            description: 'Tradicional con salsas',
            prices: {
                large: 90, // 947ml
                medium: 50 // 473ml
            },
            hasSizes: true
        },
        {
            id: 'sal-limon',
            name: 'Miche Sal Limón',
            description: 'Cerveza con limón y sal',
            prices: {
                large: 90,
                medium: 50
            },
            hasSizes: true
        },
        {
            id: 'clamato',
            name: 'Clamato',
            description: 'Preparado con Clamato',
            prices: {
                large: 95,
                medium: 55
            },
            hasSizes: true
        },
        {
            id: 'mango-chela',
            name: 'Mango Chela',
            description: 'Cerveza con sabor mango',
            prices: {
                large: 95,
                medium: 55
            },
            hasSizes: true
        },
        {
            id: 'sandia',
            name: 'Miche Sandía',
            description: 'Cerveza con sabor sandía',
            prices: {
                large: 90,
                medium: 50
            },
            hasSizes: true
        },
        {
            id: 'dark-caribena',
            name: 'Dark Caribeña',
            description: 'Caribe Cooler y Cheve',
            prices: {
                large: 90
            },
            hasSizes: false,
            singleSizeLabel: '947 ML'
        },
        {
            id: 'romana',
            name: 'Romana',
            description: 'Gatorade y Cheve',
            prices: {
                large: 75
            },
            hasSizes: false,
            singleSizeLabel: '947 ML'
        },
        {
            id: 'electrolit',
            name: 'Electrolit Preparado',
            description: 'Pa la cruda (625 ML)',
            prices: {
                medium: 45
            },
            hasSizes: false,
            singleSizeLabel: '625 ML'
        },
        {
            id: 'rusa',
            name: 'Rusa',
            description: 'Mineral o Sangría',
            prices: {
                large: 70,
                medium: 40
            },
            hasSizes: true,
            options: [
                { id: 'mineral', name: 'Agua Mineral' },
                { id: 'sangria', name: 'Sangría' }
            ]
        }
    ],
    escarchados: {
        chamoy: [
            { id: 'chamoy-mango', name: 'Mango' },
            { id: 'chamoy-tradicional', name: 'Tradicional' },
            { id: 'chamoy-sandia', name: 'Sandía' },
            { id: 'chamoy-fuego', name: 'Fuego' },
            { id: 'chamoy-none', name: 'Sin Chamoy' }
        ],
        polvo: [
            { id: 'ajonjoli', name: 'Ajonjolí Garapiñado' },
            { id: 'miguelito-mango', name: 'Miguelito Mango' },
            { id: 'miguelito-mora', name: 'Miguelito Mora Azul' },
            { id: 'miguelito-tradicional', name: 'Miguelito Tradicional' },
            { id: 'tajin', name: 'Tajín' },
            { id: 'polvo-none', name: 'Sin Polvo' }
        ]
    },
    // Options that apply per-beverage
    modifiers: [
        { id: 'modelo', name: 'Cambia tu cerveza por Modelo', price: 5 },
        { id: 'doble-escarchado', name: 'Doble Escarchado', price: 5 }
    ],
    // Standalone items that can be added to cart directly
    snacks: [
        { id: 'latones', name: 'Latones', price: 40, description: 'Preparados' },
        { id: 'papas', name: 'Chidas (Papas)', price: 25, description: 'Preparadas' }
    ]
};
