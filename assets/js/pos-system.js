// POS System JavaScript
class POSSystem {
    constructor() {
        this.cart = [];
        this.products = [];
        this.customers = [];
        this.categories = [];
        this.currentCustomer = null;
        this.taxRate = 0.15; // 15% tax
        this.discountRate = 0;
        
        this.init();
    }
    
    init() {
        this.loadSampleData();
        this.loadCustomers();
        this.bindEvents();
        this.renderProducts();
        this.updateCartDisplay();
        this.updateCustomerDisplay();
        this.updateCheckoutButton();
    }
    
    loadSampleData() {
        // Sample products data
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
                supplier: "Dell Inc"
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
                supplier: "Fashion Co"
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
                supplier: "Tech Corp"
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
                supplier: "Book Publisher"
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
                supplier: "Watch Maker"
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
                supplier: "Coffee Roasters"
            }
        ];
        
        // Sample categories
        this.categories = [
            { id: "all", name: "الكل", nameEn: "All" },
            { id: "electronics", name: "إلكترونيات", nameEn: "Electronics" },
            { id: "clothing", name: "ملابس", nameEn: "Clothing" },
            { id: "books", name: "كتب", nameEn: "Books" },
            { id: "accessories", name: "إكسسوارات", nameEn: "Accessories" },
            { id: "food", name: "طعام ومشروبات", nameEn: "Food & Beverages" }
        ];
        
        // Sample customers
        this.customers = [
            {
                id: 1,
                name: "أحمد محمد",
                nameEn: "Ahmed Mohammed",
                phone: "+966501234567",
                email: "ahmed@example.com",
                loyaltyPoints: 150,
                totalPurchases: 2500.00
            },
            {
                id: 2,
                name: "فاطمة علي",
                nameEn: "Fatima Ali",
                phone: "+966507654321",
                email: "fatima@example.com",
                loyaltyPoints: 75,
                totalPurchases: 1200.00
            }
        ];
    }
    
    bindEvents() {
        // Search functionality
        const searchInput = document.getElementById('productSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchProducts(e.target.value);
            });
        }
        
        // Category filter
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('category-btn')) {
                this.filterByCategory(e.target.dataset.category);
                // Update active category
                document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
            }
        });
        
        // Barcode scanner
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'b') {
                e.preventDefault();
                this.openBarcodeScanner();
            }
        });
        
        // Payment modal events
        const paymentModal = document.getElementById('paymentModal');
        if (paymentModal) {
            paymentModal.addEventListener('show.bs.modal', () => {
                this.updatePaymentModal();
            });
        }
    }
    
    renderProducts(productsToRender = null) {
        const container = document.getElementById('productsContainer');
        if (!container) return;
        
        const products = productsToRender || this.products;
        const isRTL = document.documentElement.dir === 'rtl';
        
        container.innerHTML = products.map(product => {
            const productName = isRTL ? product.name : product.nameEn;
            const stockStatus = this.getStockStatus(product);
            
            return `
                <div class="col-md-4 col-lg-3 mb-3">
                    <div class="product-card card h-100" onclick="posSystem.addToCart(${product.id})">
                        <div class="card-body">
                            <img src="${product.image || 'assets/img/products/default.jpg'}" 
                                 alt="${productName}" class="product-image" 
                                 onerror="this.src='assets/img/products/default.jpg'">
                            <div class="product-name">${productName}</div>
                            <div class="product-price">${this.formatCurrency(product.price)}</div>
                            <div class="product-stock ${stockStatus.class}">
                                <span data-translate="stock">المخزون</span>: ${product.stock}
                                <span class="stock-status ${stockStatus.class}">${stockStatus.text}</span>
                            </div>
                            <small class="text-muted">${product.barcode}</small>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Re-translate if language manager is available
        if (window.langManager) {
            window.langManager.translatePage();
        }
    }
    
    renderCategories() {
        const container = document.getElementById('categoriesContainer');
        if (!container) return;
        
        const isRTL = document.documentElement.dir === 'rtl';
        
        container.innerHTML = this.categories.map(category => {
            const categoryName = isRTL ? category.name : category.nameEn;
            const activeClass = category.id === 'all' ? 'active' : '';
            
            return `
                <button class="category-btn ${activeClass}" data-category="${category.id}">
                    ${categoryName}
                </button>
            `;
        }).join('');
    }
    
    getStockStatus(product) {
        if (product.stock === 0) {
            return {
                class: 'out-of-stock',
                text: window.translate ? window.translate('outOfStock') : 'نفد المخزون'
            };
        } else if (product.stock <= product.minStock) {
            return {
                class: 'low-stock',
                text: window.translate ? window.translate('lowStock') : 'مخزون منخفض'
            };
        } else {
            return {
                class: 'in-stock',
                text: window.translate ? window.translate('inStock') : 'متوفر'
            };
        }
    }
    
    searchProducts(query) {
        if (!query.trim()) {
            this.renderProducts();
            return;
        }
        
        const filteredProducts = this.products.filter(product => {
            return product.name.toLowerCase().includes(query.toLowerCase()) ||
                   product.nameEn.toLowerCase().includes(query.toLowerCase()) ||
                   product.barcode.includes(query);
        });
        
        this.renderProducts(filteredProducts);
    }
    
    filterByCategory(categoryId) {
        if (categoryId === 'all') {
            this.renderProducts();
            return;
        }
        
        const filteredProducts = this.products.filter(product => 
            product.category === categoryId
        );
        
        this.renderProducts(filteredProducts);
    }
    
    addToCart(productId, quantity = 1) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;
        
        if (product.stock < quantity) {
            this.showAlert('error', window.translate('insufficientStock'));
            return;
        }
        
        const existingItem = this.cart.find(item => item.productId === productId);
        
        if (existingItem) {
            if (existingItem.quantity + quantity > product.stock) {
                this.showAlert('error', window.translate('insufficientStock'));
                return;
            }
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                productId: productId,
                product: product,
                quantity: quantity,
                price: product.price
            });
        }
        
        // Visual feedback
        const productCard = document.querySelector(`[onclick="posSystem.addToCart(${productId})"]`);
        if (productCard) {
            productCard.classList.add('adding');
            setTimeout(() => productCard.classList.remove('adding'), 300);
        }
        
        this.updateCartDisplay();
        this.showAlert('success', window.translate('productAdded'));
    }
    
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.productId !== productId);
        this.updateCartDisplay();
    }
    
    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.productId === productId);
        if (!item) return;
        
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }
        
        if (quantity > item.product.stock) {
            this.showAlert('error', window.translate('insufficientStock'));
            return;
        }
        
        item.quantity = quantity;
        this.updateCartDisplay();
    }
    
    clearCart() {
        this.cart = [];
        this.updateCartDisplay();
    }
    
    updateCartDisplay() {
        const cartContainer = document.getElementById('cartItems');
        const cartSummary = document.getElementById('cartSummary');
        
        if (!cartContainer || !cartSummary) return;
        
        // Render cart items
        if (this.cart.length === 0) {
            cartContainer.innerHTML = `
                <div class="text-center text-muted py-4">
                    <i class="fas fa-shopping-cart fa-3x mb-3"></i>
                    <p data-translate="emptyCart">السلة فارغة</p>
                </div>
            `;
        } else {
            const isRTL = document.documentElement.dir === 'rtl';
            cartContainer.innerHTML = this.cart.map(item => {
                const productName = isRTL ? item.product.name : item.product.nameEn;
                return `
                    <div class="cart-item">
                        <img src="${item.product.image || 'assets/img/products/default.jpg'}" 
                             alt="${productName}" class="cart-item-image"
                             onerror="this.src='assets/img/products/default.jpg'">
                        <div class="cart-item-details">
                            <div class="cart-item-name">${productName}</div>
                            <div class="cart-item-price">${this.formatCurrency(item.price)}</div>
                        </div>
                        <div class="cart-item-controls">
                            <div class="quantity-control">
                                <button onclick="posSystem.updateCartQuantity(${item.productId}, ${item.quantity - 1})">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <input type="number" value="${item.quantity}" min="1" max="${item.product.stock}"
                                       onchange="posSystem.updateCartQuantity(${item.productId}, parseInt(this.value))">
                                <button onclick="posSystem.updateCartQuantity(${item.productId}, ${item.quantity + 1})">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                            <button class="btn btn-sm btn-danger ms-2" 
                                    onclick="posSystem.removeFromCart(${item.productId})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        // Update cart summary
        const subtotal = this.calculateSubtotal();
        const tax = this.calculateTax(subtotal);
        const discount = this.calculateDiscount(subtotal);
        const total = subtotal + tax - discount;
        
        cartSummary.innerHTML = `
            <div class="summary-row">
                <span data-translate="subtotal">المجموع الفرعي</span>
                <span>${this.formatCurrency(subtotal)}</span>
            </div>
            <div class="summary-row">
                <span data-translate="tax">الضريبة (${(this.taxRate * 100).toFixed(0)}%)</span>
                <span>${this.formatCurrency(tax)}</span>
            </div>
            <div class="summary-row">
                <span data-translate="discount">الخصم</span>
                <span>-${this.formatCurrency(discount)}</span>
            </div>
            <div class="summary-row total">
                <span data-translate="grandTotal">المجموع الإجمالي</span>
                <span>${this.formatCurrency(total)}</span>
            </div>
        `;
        
        // Update cart count in header
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            cartCount.textContent = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        }
        
        // Update checkout button state
        this.updateCheckoutButton();
        
        // Re-translate if language manager is available
        if (window.langManager) {
            window.langManager.translatePage();
        }
    }
    
    calculateSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    calculateTax(subtotal) {
        return subtotal * this.taxRate;
    }
    
    calculateDiscount(subtotal) {
        return subtotal * this.discountRate;
    }
    
    openPaymentModal() {
        if (this.cart.length === 0) {
            this.showAlert('warning', window.translate('emptyCart'));
            return;
        }
        
        const modal = new bootstrap.Modal(document.getElementById('paymentModal'));
        modal.show();
    }
    
    updatePaymentModal() {
        const total = this.calculateSubtotal() + this.calculateTax(this.calculateSubtotal()) - this.calculateDiscount(this.calculateSubtotal());
        
        document.getElementById('paymentTotal').textContent = this.formatCurrency(total);
        document.getElementById('amountPaid').value = total.toFixed(2);
        
        this.calculateChange();
    }
    
    selectPaymentMethod(method) {
        document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('active'));
        document.querySelector(`[data-method="${method}"]`).classList.add('active');
        
        // Update payment method specific fields
        const cashFields = document.getElementById('cashFields');
        const cardFields = document.getElementById('cardFields');
        
        if (cashFields && cardFields) {
            cashFields.style.display = method === 'cash' ? 'block' : 'none';
            cardFields.style.display = method === 'card' ? 'block' : 'none';
        }
    }
    
    calculateChange() {
        const total = this.calculateSubtotal() + this.calculateTax(this.calculateSubtotal()) - this.calculateDiscount(this.calculateSubtotal());
        const amountPaid = parseFloat(document.getElementById('amountPaid').value) || 0;
        const change = amountPaid - total;
        
        const changeElement = document.getElementById('changeAmount');
        if (changeElement) {
            changeElement.textContent = this.formatCurrency(Math.max(0, change));
            changeElement.className = change >= 0 ? 'text-success' : 'text-danger';
        }
    }
    
    processPayment() {
        const total = this.calculateSubtotal() + this.calculateTax(this.calculateSubtotal()) - this.calculateDiscount(this.calculateSubtotal());
        const amountPaid = parseFloat(document.getElementById('amountPaid').value) || 0;
        const selectedMethod = document.querySelector('.payment-method.active');
        
        if (!selectedMethod) {
            this.showAlert('error', window.translate('selectPaymentMethod'));
            return;
        }
        
        if (amountPaid < total) {
            this.showAlert('error', window.translate('insufficientPayment'));
            return;
        }
        
        // Create sale record
        const sale = {
            id: Date.now(),
            date: new Date(),
            items: [...this.cart],
            subtotal: this.calculateSubtotal(),
            tax: this.calculateTax(this.calculateSubtotal()),
            discount: this.calculateDiscount(this.calculateSubtotal()),
            total: total,
            amountPaid: amountPaid,
            change: amountPaid - total,
            paymentMethod: selectedMethod.dataset.method,
            customer: this.currentCustomer
        };
        
        // Update product stock
        this.cart.forEach(item => {
            const product = this.products.find(p => p.id === item.productId);
            if (product) {
                product.stock -= item.quantity;
            }
        });
        
        // Save sale (in real app, this would go to backend)
        this.saveSale(sale);
        
        // Clear cart
        this.clearCart();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('paymentModal'));
        modal.hide();
        
        // Show success message
        this.showAlert('success', window.translate('saleCompleted'));
        
        // Print receipt if requested
        if (document.getElementById('printReceipt').checked) {
            this.printReceipt(sale);
        }
        
        // Update displays
        this.renderProducts();
    }
    
    saveSale(sale) {
        // In a real application, this would save to a database
        let sales = JSON.parse(localStorage.getItem('pos_sales') || '[]');
        sales.push(sale);
        localStorage.setItem('pos_sales', JSON.stringify(sales));
    }
    
    printReceipt(sale) {
        const receiptWindow = window.open('', '_blank');
        const isRTL = document.documentElement.dir === 'rtl';
        
        receiptWindow.document.write(`
            <!DOCTYPE html>
            <html dir="${isRTL ? 'rtl' : 'ltr'}">
            <head>
                <title>Receipt</title>
                <style>
                    body { font-family: Arial, sans-serif; font-size: 12px; margin: 0; padding: 20px; }
                    .receipt { width: 300px; margin: 0 auto; }
                    .header { text-align: center; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 10px; }
                    .item { display: flex; justify-content: space-between; margin-bottom: 5px; }
                    .total { border-top: 1px solid #000; padding-top: 10px; margin-top: 10px; font-weight: bold; }
                    .footer { text-align: center; margin-top: 20px; font-size: 10px; }
                </style>
            </head>
            <body>
                <div class="receipt">
                    <div class="header">
                        <h2>POS System</h2>
                        <p>Receipt #${sale.id}</p>
                        <p>${sale.date.toLocaleString()}</p>
                    </div>
                    <div class="items">
                        ${sale.items.map(item => {
                            const productName = isRTL ? item.product.name : item.product.nameEn;
                            return `
                                <div class="item">
                                    <span>${productName} x${item.quantity}</span>
                                    <span>${this.formatCurrency(item.price * item.quantity)}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    <div class="total">
                        <div class="item">
                            <span>Subtotal:</span>
                            <span>${this.formatCurrency(sale.subtotal)}</span>
                        </div>
                        <div class="item">
                            <span>Tax:</span>
                            <span>${this.formatCurrency(sale.tax)}</span>
                        </div>
                        <div class="item">
                            <span>Discount:</span>
                            <span>-${this.formatCurrency(sale.discount)}</span>
                        </div>
                        <div class="item">
                            <span>Total:</span>
                            <span>${this.formatCurrency(sale.total)}</span>
                        </div>
                        <div class="item">
                            <span>Paid:</span>
                            <span>${this.formatCurrency(sale.amountPaid)}</span>
                        </div>
                        <div class="item">
                            <span>Change:</span>
                            <span>${this.formatCurrency(sale.change)}</span>
                        </div>
                    </div>
                    <div class="footer">
                        <p>Thank you for your business!</p>
                        <p>شكراً لتسوقكم معنا</p>
                    </div>
                </div>
            </body>
            </html>
        `);
        
        receiptWindow.document.close();
        receiptWindow.print();
    }
    
    openBarcodeScanner() {
        // In a real application, this would open camera for barcode scanning
        const barcode = prompt(window.translate('enterBarcode') || 'Enter barcode:');
        if (barcode) {
            this.searchByBarcode(barcode);
        }
    }
    
    searchByBarcode(barcode) {
        const product = this.products.find(p => p.barcode === barcode);
        if (product) {
            this.addToCart(product.id);
        } else {
            this.showAlert('error', window.translate('invalidBarcode'));
        }
    }
    
    formatCurrency(amount) {
        const isRTL = document.documentElement.dir === 'rtl';
        const currency = isRTL ? 'ر.س' : 'SAR';
        const formattedAmount = amount.toFixed(2);
        
        return isRTL ? `${formattedAmount} ${currency}` : `${currency} ${formattedAmount}`;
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
    
    // Customer management
    selectCustomer(customerId) {
        this.currentCustomer = this.customers.find(c => c.id === customerId);
        this.updateCustomerDisplay();
    }
    
    updateCustomerDisplay() {
        const customerDisplay = document.getElementById('customerDisplay');
        if (!customerDisplay) return;
        
        if (this.currentCustomer) {
            const isRTL = document.documentElement.dir === 'rtl';
            const customerName = isRTL ? this.currentCustomer.name : this.currentCustomer.nameEn;
            
            customerDisplay.innerHTML = `
                <div class="customer-info">
                    <strong>${customerName}</strong>
                    <span class="loyalty-badge">${this.currentCustomer.loyaltyPoints} pts</span>
                    <button class="btn btn-sm btn-outline-secondary ms-2" onclick="posSystem.clearCustomer()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
        } else {
            customerDisplay.innerHTML = `
                <button class="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#customerModal">
                    <i class="fas fa-user-plus"></i>
                    <span data-translate="selectCustomer">اختر عميل</span>
                </button>
            `;
        }
    }
    
    clearCustomer() {
        this.currentCustomer = null;
        this.updateCustomerDisplay();
    }

    // New enhanced functions
    showFavorites() {
        const favoriteProducts = this.products.filter(p => p.favorite);
        this.renderProducts(favoriteProducts);
        this.updateActiveFilter('favorites');
    }

    showRecentProducts() {
        // Show products added in last 30 days (simulated)
        const recentProducts = this.products.slice(-3);
        this.renderProducts(recentProducts);
        this.updateActiveFilter('recent');
    }

    showLowStock() {
        const lowStockProducts = this.products.filter(p => p.stock <= p.minStock);
        this.renderProducts(lowStockProducts);
        this.updateActiveFilter('lowStock');
    }

    updateActiveFilter(filterType) {
        // Update UI to show active filter
        document.querySelectorAll('.quick-actions .btn').forEach(btn => {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline-primary');
        });
        
        const activeBtn = document.querySelector(`[onclick="posSystem.${filterType}()"]`);
        if (activeBtn) {
            activeBtn.classList.remove('btn-outline-primary');
            activeBtn.classList.add('btn-primary');
        }
    }

    applyDiscount() {
        const modal = new bootstrap.Modal(document.getElementById('discountModal'));
        modal.show();
    }

    applyDiscountValue() {
        const discountType = document.querySelector('input[name="discountType"]:checked').value;
        const discountValue = parseFloat(document.getElementById('discountValue').value) || 0;
        const discountReason = document.getElementById('discountReason').value;

        if (discountValue <= 0) {
            this.showAlert('error', 'يرجى إدخال قيمة خصم صحيحة');
            return;
        }

        if (discountType === 'percentage') {
            if (discountValue > 100) {
                this.showAlert('error', 'نسبة الخصم لا يمكن أن تزيد عن 100%');
                return;
            }
            this.discountRate = discountValue / 100;
        } else {
            const subtotal = this.getCartSubtotal();
            if (discountValue > subtotal) {
                this.showAlert('error', 'قيمة الخصم لا يمكن أن تزيد عن المجموع الفرعي');
                return;
            }
            this.discountRate = discountValue / subtotal;
        }

        this.discountReason = discountReason;
        this.updateCartDisplay();
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('discountModal'));
        modal.hide();
        
        this.showAlert('success', 'تم تطبيق الخصم بنجاح');
    }

    addNote() {
        const note = prompt('أدخل ملاحظة للطلب:');
        if (note) {
            this.orderNote = note;
            this.showAlert('success', 'تم إضافة الملاحظة');
        }
    }

    quickPayment(method) {
        if (this.cart.length === 0) {
            this.showAlert('error', 'السلة فارغة');
            return;
        }

        const total = this.getCartTotal();
        
        // Simulate quick payment
        const sale = {
            id: Date.now(),
            date: new Date(),
            items: [...this.cart],
            subtotal: this.getCartSubtotal(),
            tax: this.getCartTax(),
            discount: this.getCartDiscount(),
            total: total,
            amountPaid: total,
            change: 0,
            paymentMethod: method,
            customer: this.currentCustomer,
            note: this.orderNote
        };

        // Update product stock
        this.cart.forEach(item => {
            const product = this.products.find(p => p.id === item.productId);
            if (product) {
                product.stock -= item.quantity;
            }
        });

        this.saveSale(sale);
        this.clearCart();
        this.showAlert('success', `تم الدفع بنجاح عبر ${this.getPaymentMethodName(method)}`);
        this.printReceipt(sale);
        this.renderProducts();
    }

    getPaymentMethodName(method) {
        const methods = {
            'cash': 'النقد',
            'card': 'البطاقة',
            'digital': 'المحفظة الرقمية'
        };
        return methods[method] || method;
    }

    selectWalkInCustomer() {
        this.currentCustomer = {
            id: 'walk-in',
            name: 'عميل عادي',
            nameEn: 'Walk-in Customer',
            loyaltyPoints: 0
        };
        this.updateCustomerDisplay();
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('customerModal'));
        modal.hide();
    }

    addNewCustomer() {
        const name = document.getElementById('customerName').value;
        const phone = document.getElementById('customerPhone').value;
        const email = document.getElementById('customerEmail').value;
        const address = document.getElementById('customerAddress').value;

        if (!name || !phone) {
            this.showAlert('error', 'يرجى إدخال الاسم ورقم الهاتف');
            return;
        }

        const newCustomer = {
            id: Date.now(),
            name: name,
            nameEn: name,
            phone: phone,
            email: email,
            address: address,
            loyaltyPoints: 0,
            totalPurchases: 0,
            joinDate: new Date()
        };

        this.customers.push(newCustomer);
        this.saveCustomers();
        
        // Clear form
        document.getElementById('addCustomerForm').reset();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('addCustomerModal'));
        modal.hide();
        
        // Select the new customer
        this.selectCustomer(newCustomer.id);
        
        this.showAlert('success', 'تم إضافة العميل بنجاح');
    }

    searchCustomers(query) {
        const customerList = document.getElementById('customerList');
        if (!customerList) return;

        let filteredCustomers = this.customers;
        
        if (query.trim()) {
            filteredCustomers = this.customers.filter(customer => 
                customer.name.toLowerCase().includes(query.toLowerCase()) ||
                customer.phone.includes(query)
            );
        }

        customerList.innerHTML = filteredCustomers.map(customer => `
            <div class="list-group-item list-group-item-action" onclick="posSystem.selectCustomer(${customer.id})">
                <div class="d-flex w-100 justify-content-between">
                    <h6 class="mb-1">${customer.name}</h6>
                    <span class="loyalty-badge">${customer.loyaltyPoints} نقطة</span>
                </div>
                <p class="mb-1">${customer.phone}</p>
                <small class="text-muted">إجمالي المشتريات: ${this.formatCurrency(customer.totalPurchases || 0)}</small>
            </div>
        `).join('');
    }

    searchByBarcode() {
        const barcode = document.getElementById('barcodeInput').value;
        if (!barcode) {
            this.showAlert('error', 'يرجى إدخال الباركود');
            return;
        }

        const product = this.products.find(p => p.barcode === barcode);
        if (product) {
            this.addToCart(product.id);
            
            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('barcodeModal'));
            modal.hide();
            
            // Clear input
            document.getElementById('barcodeInput').value = '';
        } else {
            this.showAlert('error', 'لم يتم العثور على منتج بهذا الباركود');
        }
    }

    openBarcodeScanner() {
        const modal = new bootstrap.Modal(document.getElementById('barcodeModal'));
        modal.show();
        
        // Focus on input
        setTimeout(() => {
            document.getElementById('barcodeInput').focus();
        }, 500);
    }

    saveCustomers() {
        localStorage.setItem('pos_customers', JSON.stringify(this.customers));
    }

    loadCustomers() {
        const saved = localStorage.getItem('pos_customers');
        if (saved) {
            this.customers = JSON.parse(saved);
        }
    }

    updateCheckoutButton() {
        const checkoutBtn = document.getElementById('checkoutBtn');
        const quickPaymentButtons = document.getElementById('quickPaymentButtons');
        const cartActions = document.getElementById('cartActions');
        
        if (this.cart.length > 0) {
            if (checkoutBtn) {
                checkoutBtn.disabled = false;
                checkoutBtn.classList.remove('btn-secondary');
                checkoutBtn.classList.add('btn-success');
            }
            if (quickPaymentButtons) {
                quickPaymentButtons.style.display = 'block';
            }
            if (cartActions) {
                cartActions.style.display = 'block';
            }
        } else {
            if (checkoutBtn) {
                checkoutBtn.disabled = true;
                checkoutBtn.classList.remove('btn-success');
                checkoutBtn.classList.add('btn-secondary');
            }
            if (quickPaymentButtons) {
                quickPaymentButtons.style.display = 'none';
            }
            if (cartActions) {
                cartActions.style.display = 'none';
            }
        }
    }
}

// Initialize POS System
let posSystem;
document.addEventListener('DOMContentLoaded', function() {
    posSystem = new POSSystem();
    
    // Make it globally available
    window.posSystem = posSystem;
});