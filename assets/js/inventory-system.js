// Inventory Management System
class InventorySystem {
    constructor() {
        this.products = [];
        this.stockMovements = [];
        this.init();
    }

    init() {
        this.loadProducts();
        this.loadStockMovements();
        this.renderInventoryTable();
        this.renderMovementsTable();
        this.updateStatistics();
        this.populateProductSelects();
        this.initializeEventListeners();
    }

    loadProducts() {
        // Load products from localStorage or use default data
        const savedProducts = localStorage.getItem('pos_products');
        if (savedProducts) {
            this.products = JSON.parse(savedProducts);
        } else {
            // Default products data
            this.products = [
                {
                    id: 1,
                    name: "لابتوب ديل",
                    nameEn: "Dell Laptop",
                    price: 2500.00,
                    stock: 15,
                    minStock: 5,
                    category: "electronics",
                    barcode: "1234567890123",
                    image: "assets/img/products/laptop.svg",
                    supplier: "Dell Inc",
                    lastUpdated: new Date().toISOString()
                },
                {
                    id: 2,
                    name: "قميص قطني",
                    nameEn: "Cotton Shirt",
                    price: 85.00,
                    stock: 50,
                    minStock: 10,
                    category: "clothing",
                    barcode: "2345678901234",
                    image: "assets/img/products/shirt.svg",
                    supplier: "Fashion Co",
                    lastUpdated: new Date().toISOString()
                },
                {
                    id: 3,
                    name: "هاتف ذكي",
                    nameEn: "Smartphone",
                    price: 1200.00,
                    stock: 8,
                    minStock: 5,
                    category: "electronics",
                    barcode: "3456789012345",
                    image: "assets/img/products/smartphone.svg",
                    supplier: "Tech Corp",
                    lastUpdated: new Date().toISOString()
                },
                {
                    id: 4,
                    name: "كتاب البرمجة",
                    nameEn: "Programming Book",
                    price: 45.00,
                    stock: 25,
                    minStock: 5,
                    category: "books",
                    barcode: "4567890123456",
                    image: "assets/img/products/book.svg",
                    supplier: "Book Publisher",
                    lastUpdated: new Date().toISOString()
                },
                {
                    id: 5,
                    name: "ساعة يد",
                    nameEn: "Wrist Watch",
                    price: 350.00,
                    stock: 3,
                    minStock: 5,
                    category: "accessories",
                    barcode: "5678901234567",
                    image: "assets/img/products/watch.svg",
                    supplier: "Watch Maker",
                    lastUpdated: new Date().toISOString()
                },
                {
                    id: 6,
                    name: "قهوة عربية",
                    nameEn: "Arabic Coffee",
                    price: 25.00,
                    stock: 100,
                    minStock: 20,
                    category: "food",
                    barcode: "6789012345678",
                    image: "assets/img/products/coffee.svg",
                    supplier: "Coffee Roasters",
                    lastUpdated: new Date().toISOString()
                }
            ];
        }
    }

    loadStockMovements() {
        // Load stock movements from localStorage or use default data
        const savedMovements = localStorage.getItem('pos_stock_movements');
        if (savedMovements) {
            this.stockMovements = JSON.parse(savedMovements);
        } else {
            // Default stock movements data
            this.stockMovements = [
                {
                    id: 1,
                    productId: 1,
                    type: 'in',
                    quantity: 10,
                    reason: 'purchase',
                    notes: 'شراء دفعة جديدة',
                    user: 'Admin',
                    date: new Date(Date.now() - 86400000).toISOString() // Yesterday
                },
                {
                    id: 2,
                    productId: 2,
                    type: 'out',
                    quantity: 5,
                    reason: 'sale',
                    notes: 'بيع للعميل أحمد',
                    user: 'Cashier',
                    date: new Date(Date.now() - 43200000).toISOString() // 12 hours ago
                },
                {
                    id: 3,
                    productId: 5,
                    type: 'out',
                    quantity: 2,
                    reason: 'damage',
                    notes: 'تلف أثناء النقل',
                    user: 'Admin',
                    date: new Date(Date.now() - 21600000).toISOString() // 6 hours ago
                }
            ];
        }
    }

    saveProducts() {
        localStorage.setItem('pos_products', JSON.stringify(this.products));
    }

    saveStockMovements() {
        localStorage.setItem('pos_stock_movements', JSON.stringify(this.stockMovements));
    }

    renderInventoryTable() {
        const tbody = document.getElementById('inventoryTableBody');
        if (!tbody) return;

        const isRTL = document.documentElement.dir === 'rtl';
        
        tbody.innerHTML = this.products.map(product => {
            const productName = isRTL ? product.name : product.nameEn;
            const stockStatus = this.getStockStatus(product);
            const categoryName = this.getCategoryName(product.category, isRTL);
            const stockValue = product.stock * product.price;
            const lastUpdated = new Date(product.lastUpdated).toLocaleDateString();

            return `
                <tr>
                    <td>
                        <div class="d-flex align-items-center">
                            <img src="${product.image || 'assets/img/products/default.svg'}" 
                                 alt="${productName}" 
                                 style="width: 50px; height: 50px; object-fit: contain; border-radius: 8px; margin-right: 12px; border: 1px solid #dee2e6; background: #f8f9fa; padding: 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);"
                                 onerror="this.src='assets/img/products/default.svg'">
                            <div>
                                <strong>${productName}</strong>
                                <br>
                                <small class="text-muted">${product.barcode}</small>
                            </div>
                        </div>
                    </td>
                    <td>${categoryName}</td>
                    <td>
                        <span class="badge ${stockStatus.badgeClass} fs-6">${product.stock}</span>
                    </td>
                    <td>${product.minStock}</td>
                    <td>${this.formatCurrency(stockValue)}</td>
                    <td>
                        <span class="stock-status ${stockStatus.class}">${stockStatus.text}</span>
                    </td>
                    <td>${lastUpdated}</td>
                    <td>
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-primary" onclick="inventorySystem.adjustProductStock(${product.id})" title="تعديل المخزون">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-info" onclick="inventorySystem.viewStockHistory(${product.id})" title="تاريخ المخزون">
                                <i class="fas fa-history"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    renderMovementsTable() {
        const tbody = document.getElementById('movementsTableBody');
        if (!tbody) return;

        const isRTL = document.documentElement.dir === 'rtl';
        
        // Sort movements by date (newest first)
        const sortedMovements = [...this.stockMovements].sort((a, b) => new Date(b.date) - new Date(a.date));

        tbody.innerHTML = sortedMovements.map(movement => {
            const product = this.products.find(p => p.id === movement.productId);
            const productName = product ? (isRTL ? product.name : product.nameEn) : 'منتج محذوف';
            const date = new Date(movement.date).toLocaleString();
            const typeText = movement.type === 'in' ? 'إدخال' : 'إخراج';
            const typeClass = movement.type === 'in' ? 'text-success' : 'text-danger';
            const reasonText = this.getReasonText(movement.reason, isRTL);

            return `
                <tr>
                    <td>${date}</td>
                    <td>${productName}</td>
                    <td>
                        <span class="${typeClass}">
                            <i class="fas fa-${movement.type === 'in' ? 'plus' : 'minus'}"></i>
                            ${typeText}
                        </span>
                    </td>
                    <td>
                        <span class="${typeClass}">${movement.type === 'in' ? '+' : '-'}${movement.quantity}</span>
                    </td>
                    <td>${reasonText}</td>
                    <td>${movement.user}</td>
                </tr>
            `;
        }).join('');
    }

    updateStatistics() {
        const totalItems = this.products.length;
        const inStock = this.products.filter(p => p.stock > p.minStock).length;
        const lowStock = this.products.filter(p => p.stock <= p.minStock && p.stock > 0).length;
        const outOfStock = this.products.filter(p => p.stock === 0).length;

        document.getElementById('totalItemsCount').textContent = totalItems;
        document.getElementById('inStockCount').textContent = inStock;
        document.getElementById('lowStockCount').textContent = lowStock;
        document.getElementById('outOfStockCount').textContent = outOfStock;
    }

    populateProductSelects() {
        const stockInSelect = document.getElementById('stockInProduct');
        const stockOutSelect = document.getElementById('stockOutProduct');
        
        if (!stockInSelect || !stockOutSelect) return;

        const isRTL = document.documentElement.dir === 'rtl';
        const options = this.products.map(product => {
            const productName = isRTL ? product.name : product.nameEn;
            return `<option value="${product.id}">${productName} (${product.stock})</option>`;
        }).join('');

        stockInSelect.innerHTML = '<option value="">اختر المنتج</option>' + options;
        stockOutSelect.innerHTML = '<option value="">اختر المنتج</option>' + options;
    }

    initializeEventListeners() {
        // Stock filter
        const stockFilter = document.getElementById('stockFilter');
        if (stockFilter) {
            stockFilter.addEventListener('change', (e) => {
                this.filterInventory(e.target.value);
            });
        }

        // Search inventory
        const searchInventory = document.getElementById('searchInventory');
        if (searchInventory) {
            searchInventory.addEventListener('input', (e) => {
                this.searchInventory(e.target.value);
            });
        }

        // Stock out product selection
        const stockOutProduct = document.getElementById('stockOutProduct');
        if (stockOutProduct) {
            stockOutProduct.addEventListener('change', (e) => {
                this.updateAvailableStock(e.target.value);
            });
        }
    }

    getStockStatus(product) {
        if (product.stock === 0) {
            return {
                class: 'out-of-stock',
                text: window.translate ? window.translate('outOfStock') : 'نفد المخزون',
                badgeClass: 'badge-danger'
            };
        } else if (product.stock <= product.minStock) {
            return {
                class: 'low-stock',
                text: window.translate ? window.translate('lowStock') : 'مخزون منخفض',
                badgeClass: 'badge-warning'
            };
        } else {
            return {
                class: 'in-stock',
                text: window.translate ? window.translate('inStock') : 'متوفر',
                badgeClass: 'badge-success'
            };
        }
    }

    getCategoryName(categoryId, isRTL) {
        const categories = {
            electronics: { ar: 'إلكترونيات', en: 'Electronics' },
            clothing: { ar: 'ملابس', en: 'Clothing' },
            books: { ar: 'كتب', en: 'Books' },
            accessories: { ar: 'إكسسوارات', en: 'Accessories' },
            food: { ar: 'طعام ومشروبات', en: 'Food & Beverages' }
        };

        return categories[categoryId] ? categories[categoryId][isRTL ? 'ar' : 'en'] : categoryId;
    }

    getReasonText(reason, isRTL) {
        const reasons = {
            purchase: { ar: 'شراء', en: 'Purchase' },
            sale: { ar: 'بيع', en: 'Sale' },
            return: { ar: 'مرتجع', en: 'Return' },
            damage: { ar: 'تلف', en: 'Damage' },
            expired: { ar: 'منتهي الصلاحية', en: 'Expired' },
            adjustment: { ar: 'تعديل', en: 'Adjustment' },
            transfer: { ar: 'تحويل', en: 'Transfer' }
        };

        return reasons[reason] ? reasons[reason][isRTL ? 'ar' : 'en'] : reason;
    }

    formatCurrency(amount) {
        const isRTL = document.documentElement.dir === 'rtl';
        const currency = isRTL ? 'ر.س' : 'SAR';
        const formattedAmount = amount.toFixed(2);
        
        return isRTL ? `${formattedAmount} ${currency}` : `${currency} ${formattedAmount}`;
    }

    filterInventory(filter) {
        let filteredProducts = [...this.products];

        switch (filter) {
            case 'inStock':
                filteredProducts = this.products.filter(p => p.stock > p.minStock);
                break;
            case 'lowStock':
                filteredProducts = this.products.filter(p => p.stock <= p.minStock && p.stock > 0);
                break;
            case 'outOfStock':
                filteredProducts = this.products.filter(p => p.stock === 0);
                break;
            default:
                filteredProducts = this.products;
        }

        this.renderFilteredInventory(filteredProducts);
    }

    searchInventory(searchTerm) {
        const filteredProducts = this.products.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.barcode.includes(searchTerm) ||
            product.supplier.toLowerCase().includes(searchTerm.toLowerCase())
        );

        this.renderFilteredInventory(filteredProducts);
    }

    renderFilteredInventory(products) {
        const tbody = document.getElementById('inventoryTableBody');
        if (!tbody) return;

        const isRTL = document.documentElement.dir === 'rtl';
        
        tbody.innerHTML = products.map(product => {
            const productName = isRTL ? product.name : product.nameEn;
            const stockStatus = this.getStockStatus(product);
            const categoryName = this.getCategoryName(product.category, isRTL);
            const stockValue = product.stock * product.price;
            const lastUpdated = new Date(product.lastUpdated).toLocaleDateString();

            return `
                <tr>
                    <td>
                        <div class="d-flex align-items-center">
                            <img src="${product.image || 'assets/img/products/default.svg'}" 
                                 alt="${productName}" 
                                 style="width: 50px; height: 50px; object-fit: contain; border-radius: 8px; margin-right: 12px; border: 1px solid #dee2e6; background: #f8f9fa; padding: 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);"
                                 onerror="this.src='assets/img/products/default.svg'">
                            <div>
                                <strong>${productName}</strong>
                                <br>
                                <small class="text-muted">${product.barcode}</small>
                            </div>
                        </div>
                    </td>
                    <td>${categoryName}</td>
                    <td>
                        <span class="badge ${stockStatus.badgeClass} fs-6">${product.stock}</span>
                    </td>
                    <td>${product.minStock}</td>
                    <td>${this.formatCurrency(stockValue)}</td>
                    <td>
                        <span class="stock-status ${stockStatus.class}">${stockStatus.text}</span>
                    </td>
                    <td>${lastUpdated}</td>
                    <td>
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-primary" onclick="inventorySystem.adjustProductStock(${product.id})" title="تعديل المخزون">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-info" onclick="inventorySystem.viewStockHistory(${product.id})" title="تاريخ المخزون">
                                <i class="fas fa-history"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    updateAvailableStock(productId) {
        const availableStockElement = document.getElementById('availableStock');
        if (!availableStockElement || !productId) return;

        const product = this.products.find(p => p.id == productId);
        if (product) {
            availableStockElement.textContent = `المتوفر: ${product.stock}`;
        }
    }

    processStockIn() {
        const productId = parseInt(document.getElementById('stockInProduct').value);
        const quantity = parseInt(document.getElementById('stockInQuantity').value);
        const reason = document.getElementById('stockInReason').value;
        const notes = document.getElementById('stockInNotes').value;

        if (!productId || !quantity || !reason) {
            this.showAlert('error', 'يرجى ملء جميع الحقول المطلوبة');
            return;
        }

        // Update product stock
        const productIndex = this.products.findIndex(p => p.id === productId);
        if (productIndex !== -1) {
            this.products[productIndex].stock += quantity;
            this.products[productIndex].lastUpdated = new Date().toISOString();
        }

        // Add stock movement record
        const movement = {
            id: Date.now(),
            productId: productId,
            type: 'in',
            quantity: quantity,
            reason: reason,
            notes: notes,
            user: 'Admin', // In real app, get from current user
            date: new Date().toISOString()
        };

        this.stockMovements.push(movement);

        // Save to localStorage
        this.saveProducts();
        this.saveStockMovements();

        // Update UI
        this.renderInventoryTable();
        this.renderMovementsTable();
        this.updateStatistics();
        this.populateProductSelects();

        // Close modal and reset form
        const modal = bootstrap.Modal.getInstance(document.getElementById('stockInModal'));
        modal.hide();
        document.getElementById('stockInForm').reset();

        this.showAlert('success', 'تم إضافة المخزون بنجاح');
    }

    processStockOut() {
        const productId = parseInt(document.getElementById('stockOutProduct').value);
        const quantity = parseInt(document.getElementById('stockOutQuantity').value);
        const reason = document.getElementById('stockOutReason').value;
        const notes = document.getElementById('stockOutNotes').value;

        if (!productId || !quantity || !reason) {
            this.showAlert('error', 'يرجى ملء جميع الحقول المطلوبة');
            return;
        }

        // Check if enough stock available
        const product = this.products.find(p => p.id === productId);
        if (!product || product.stock < quantity) {
            this.showAlert('error', 'الكمية المطلوبة غير متوفرة في المخزون');
            return;
        }

        // Update product stock
        const productIndex = this.products.findIndex(p => p.id === productId);
        if (productIndex !== -1) {
            this.products[productIndex].stock -= quantity;
            this.products[productIndex].lastUpdated = new Date().toISOString();
        }

        // Add stock movement record
        const movement = {
            id: Date.now(),
            productId: productId,
            type: 'out',
            quantity: quantity,
            reason: reason,
            notes: notes,
            user: 'Admin', // In real app, get from current user
            date: new Date().toISOString()
        };

        this.stockMovements.push(movement);

        // Save to localStorage
        this.saveProducts();
        this.saveStockMovements();

        // Update UI
        this.renderInventoryTable();
        this.renderMovementsTable();
        this.updateStatistics();
        this.populateProductSelects();

        // Close modal and reset form
        const modal = bootstrap.Modal.getInstance(document.getElementById('stockOutModal'));
        modal.hide();
        document.getElementById('stockOutForm').reset();

        this.showAlert('success', 'تم إخراج المخزون بنجاح');
    }

    adjustProductStock(productId) {
        // This would open a modal for individual product stock adjustment
        // For now, we'll use the general stock adjustment modal
        this.openStockAdjustmentModal();
    }

    openStockAdjustmentModal() {
        const tbody = document.getElementById('adjustmentTableBody');
        if (!tbody) return;

        const isRTL = document.documentElement.dir === 'rtl';

        tbody.innerHTML = this.products.map(product => {
            const productName = isRTL ? product.name : product.nameEn;
            return `
                <tr>
                    <td>${productName}</td>
                    <td>${product.stock}</td>
                    <td>
                        <input type="number" class="form-control" value="${product.stock}" 
                               id="newStock_${product.id}" min="0">
                    </td>
                    <td>
                        <span id="difference_${product.id}">0</span>
                    </td>
                </tr>
            `;
        }).join('');

        // Add event listeners for difference calculation
        this.products.forEach(product => {
            const input = document.getElementById(`newStock_${product.id}`);
            if (input) {
                input.addEventListener('input', () => {
                    const newStock = parseInt(input.value) || 0;
                    const difference = newStock - product.stock;
                    const diffElement = document.getElementById(`difference_${product.id}`);
                    if (diffElement) {
                        diffElement.textContent = difference > 0 ? `+${difference}` : difference.toString();
                        diffElement.className = difference > 0 ? 'text-success' : difference < 0 ? 'text-danger' : '';
                    }
                });
            }
        });

        const modal = new bootstrap.Modal(document.getElementById('stockAdjustmentModal'));
        modal.show();
    }

    processStockAdjustment() {
        const adjustments = [];
        
        this.products.forEach(product => {
            const input = document.getElementById(`newStock_${product.id}`);
            if (input) {
                const newStock = parseInt(input.value) || 0;
                if (newStock !== product.stock) {
                    adjustments.push({
                        productId: product.id,
                        oldStock: product.stock,
                        newStock: newStock,
                        difference: newStock - product.stock
                    });
                }
            }
        });

        if (adjustments.length === 0) {
            this.showAlert('info', 'لا توجد تعديلات للتطبيق');
            return;
        }

        // Apply adjustments
        adjustments.forEach(adj => {
            const productIndex = this.products.findIndex(p => p.id === adj.productId);
            if (productIndex !== -1) {
                this.products[productIndex].stock = adj.newStock;
                this.products[productIndex].lastUpdated = new Date().toISOString();

                // Add stock movement record
                const movement = {
                    id: Date.now() + adj.productId, // Ensure unique ID
                    productId: adj.productId,
                    type: adj.difference > 0 ? 'in' : 'out',
                    quantity: Math.abs(adj.difference),
                    reason: 'adjustment',
                    notes: `تعديل المخزون من ${adj.oldStock} إلى ${adj.newStock}`,
                    user: 'Admin',
                    date: new Date().toISOString()
                };

                this.stockMovements.push(movement);
            }
        });

        // Save to localStorage
        this.saveProducts();
        this.saveStockMovements();

        // Update UI
        this.renderInventoryTable();
        this.renderMovementsTable();
        this.updateStatistics();
        this.populateProductSelects();

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('stockAdjustmentModal'));
        modal.hide();

        this.showAlert('success', `تم تطبيق ${adjustments.length} تعديل على المخزون`);
    }

    viewStockHistory(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const productMovements = this.stockMovements.filter(m => m.productId === productId);
        const isRTL = document.documentElement.dir === 'rtl';
        const productName = isRTL ? product.name : product.nameEn;

        let historyHtml = `
            <div class="modal fade" id="stockHistoryModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">تاريخ مخزون: ${productName}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="table-responsive">
                                <table class="table table-striped">
                                    <thead>
                                        <tr>
                                            <th>التاريخ</th>
                                            <th>النوع</th>
                                            <th>الكمية</th>
                                            <th>السبب</th>
                                            <th>المستخدم</th>
                                            <th>ملاحظات</th>
                                        </tr>
                                    </thead>
                                    <tbody>
        `;

        productMovements.forEach(movement => {
            const date = new Date(movement.date).toLocaleString();
            const typeText = movement.type === 'in' ? 'إدخال' : 'إخراج';
            const typeClass = movement.type === 'in' ? 'text-success' : 'text-danger';
            const reasonText = this.getReasonText(movement.reason, isRTL);

            historyHtml += `
                <tr>
                    <td>${date}</td>
                    <td>
                        <span class="${typeClass}">
                            <i class="fas fa-${movement.type === 'in' ? 'plus' : 'minus'}"></i>
                            ${typeText}
                        </span>
                    </td>
                    <td>
                        <span class="${typeClass}">${movement.type === 'in' ? '+' : '-'}${movement.quantity}</span>
                    </td>
                    <td>${reasonText}</td>
                    <td>${movement.user}</td>
                    <td>${movement.notes || '-'}</td>
                </tr>
            `;
        });

        historyHtml += `
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove existing modal if any
        const existingModal = document.getElementById('stockHistoryModal');
        if (existingModal) {
            existingModal.remove();
        }

        // Add new modal to body
        document.body.insertAdjacentHTML('beforeend', historyHtml);

        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('stockHistoryModal'));
        modal.show();

        // Remove modal from DOM when hidden
        modal._element.addEventListener('hidden.bs.modal', () => {
            modal._element.remove();
        });
    }

    showAlert(type, message) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type === 'error' ? 'danger' : type} alert-floating alert-dismissible fade show`;
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(alertDiv);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 3000);
    }
}

// Global functions for HTML onclick events
window.processStockIn = function() {
    if (window.inventorySystem) {
        window.inventorySystem.processStockIn();
    }
};

window.processStockOut = function() {
    if (window.inventorySystem) {
        window.inventorySystem.processStockOut();
    }
};

window.processStockAdjustment = function() {
    if (window.inventorySystem) {
        window.inventorySystem.processStockAdjustment();
    }
};

// Initialize inventory system
window.inventorySystem = new InventorySystem();