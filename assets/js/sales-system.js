// Sales Management System
class SalesSystem {
    constructor() {
        this.sales = [];
        this.currentSale = null;
        this.salesChart = null;
    }

    init() {
        this.loadSales();
        this.renderSalesTable();
        this.updateStatistics();
        this.initializeSalesChart();
        this.initializeEventListeners();
        this.setDefaultDateRange();
    }

    loadSales() {
        // Load sales from localStorage or use default data
        const savedSales = localStorage.getItem('pos_sales');
        if (savedSales) {
            this.sales = JSON.parse(savedSales);
        } else {
            // Generate sample sales data
            this.generateSampleSales();
        }
    }

    generateSampleSales() {
        const sampleSales = [];
        const customers = ['أحمد محمد', 'فاطمة علي', 'محمد عبدالله', 'نورا سعد', 'خالد الأحمد'];
        const paymentMethods = ['cash', 'card', 'digital'];
        const cashiers = ['Admin', 'Cashier1', 'Cashier2'];

        // Generate sales for the last 30 days
        for (let i = 0; i < 50; i++) {
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * 30));
            
            const items = this.generateRandomItems();
            const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.15; // 15% VAT
            const discount = Math.random() > 0.7 ? subtotal * 0.1 : 0; // 10% discount sometimes
            const total = subtotal + tax - discount;

            const sale = {
                id: Date.now() + i,
                invoiceNumber: `INV-${String(1000 + i).padStart(6, '0')}`,
                date: date.toISOString(),
                customer: customers[Math.floor(Math.random() * customers.length)],
                customerId: Math.floor(Math.random() * 5) + 1,
                items: items,
                subtotal: subtotal,
                tax: tax,
                discount: discount,
                total: total,
                paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
                cashier: cashiers[Math.floor(Math.random() * cashiers.length)],
                status: 'completed',
                notes: ''
            };

            sampleSales.push(sale);
        }

        this.sales = sampleSales.sort((a, b) => new Date(b.date) - new Date(a.date));
        this.saveSales();
    }

    generateRandomItems() {
        const products = [
            { id: 1, name: "لابتوب ديل", nameEn: "Dell Laptop", price: 2500.00 },
            { id: 2, name: "قميص قطني", nameEn: "Cotton Shirt", price: 85.00 },
            { id: 3, name: "هاتف ذكي", nameEn: "Smartphone", price: 1200.00 },
            { id: 4, name: "كتاب البرمجة", nameEn: "Programming Book", price: 45.00 },
            { id: 5, name: "ساعة يد", nameEn: "Wrist Watch", price: 350.00 },
            { id: 6, name: "قهوة عربية", nameEn: "Arabic Coffee", price: 25.00 }
        ];

        const itemCount = Math.floor(Math.random() * 4) + 1; // 1-4 items
        const selectedItems = [];

        for (let i = 0; i < itemCount; i++) {
            const product = products[Math.floor(Math.random() * products.length)];
            const quantity = Math.floor(Math.random() * 3) + 1; // 1-3 quantity

            selectedItems.push({
                productId: product.id,
                name: product.name,
                nameEn: product.nameEn,
                price: product.price,
                quantity: quantity
            });
        }

        return selectedItems;
    }

    saveSales() {
        localStorage.setItem('pos_sales', JSON.stringify(this.sales));
    }

    renderSalesTable() {
        const tbody = document.getElementById('salesTableBody');
        if (!tbody) return;

        const isRTL = document.documentElement.dir === 'rtl';
        
        tbody.innerHTML = this.sales.map(sale => {
            const date = new Date(sale.date).toLocaleDateString();
            const time = new Date(sale.date).toLocaleTimeString();
            const paymentMethodText = this.getPaymentMethodText(sale.paymentMethod, isRTL);

            return `
                <tr>
                    <td>
                        <strong>${sale.invoiceNumber}</strong>
                    </td>
                    <td>
                        <div>
                            ${date}
                            <br>
                            <small class="text-muted">${time}</small>
                        </div>
                    </td>
                    <td>${sale.customer || 'عميل نقدي'}</td>
                    <td>
                        <span class="badge badge-info">${sale.items.length}</span>
                    </td>
                    <td>${this.formatCurrency(sale.subtotal)}</td>
                    <td>${this.formatCurrency(sale.tax)}</td>
                    <td>
                        <strong>${this.formatCurrency(sale.total)}</strong>
                    </td>
                    <td>
                        <span class="payment-method-badge badge-${sale.paymentMethod === 'cash' ? 'success' : sale.paymentMethod === 'card' ? 'primary' : 'purple'}">
                            <i class="fas fa-${this.getPaymentIcon(sale.paymentMethod)}"></i>
                            ${paymentMethodText}
                        </span>
                    </td>
                    <td>${sale.cashier}</td>
                    <td>
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-info" onclick="salesSystem.viewSaleDetails(${sale.id})" title="عرض التفاصيل">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-sm btn-primary" onclick="salesSystem.printInvoice(${sale.id})" title="طباعة">
                                <i class="fas fa-print"></i>
                            </button>
                            <button class="btn btn-sm btn-warning" onclick="salesSystem.refundSale(${sale.id})" title="استرداد">
                                <i class="fas fa-undo"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    updateStatistics() {
        const totalSalesAmount = this.sales.reduce((sum, sale) => sum + sale.total, 0);
        const totalTransactions = this.sales.length;
        const averageTransaction = totalTransactions > 0 ? totalSalesAmount / totalTransactions : 0;
        const totalTax = this.sales.reduce((sum, sale) => sum + sale.tax, 0);

        document.getElementById('totalSalesAmount').textContent = this.formatCurrency(totalSalesAmount);
        document.getElementById('totalTransactions').textContent = totalTransactions;
        document.getElementById('averageTransaction').textContent = this.formatCurrency(averageTransaction);
        document.getElementById('totalTax').textContent = this.formatCurrency(totalTax);
    }

    initializeSalesChart() {
        const ctx = document.getElementById('salesChart');
        if (!ctx) return;

        // Group sales by date
        const salesByDate = this.groupSalesByDate();
        const dates = Object.keys(salesByDate).sort();
        const amounts = dates.map(date => salesByDate[date]);

        this.salesChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates.map(date => new Date(date).toLocaleDateString()),
                datasets: [{
                    label: 'المبيعات اليومية',
                    data: amounts,
                    borderColor: 'rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'المبيعات اليومية'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value.toFixed(2) + ' ر.س';
                            }
                        }
                    }
                }
            }
        });
    }

    groupSalesByDate() {
        const salesByDate = {};
        
        this.sales.forEach(sale => {
            const date = new Date(sale.date).toISOString().split('T')[0];
            if (!salesByDate[date]) {
                salesByDate[date] = 0;
            }
            salesByDate[date] += sale.total;
        });

        return salesByDate;
    }

    initializeEventListeners() {
        // Payment method filter
        const paymentMethodFilter = document.getElementById('paymentMethodFilter');
        if (paymentMethodFilter) {
            paymentMethodFilter.addEventListener('change', (e) => {
                this.filterByPaymentMethod(e.target.value);
            });
        }

        // Search sales
        const searchSales = document.getElementById('searchSales');
        if (searchSales) {
            searchSales.addEventListener('input', (e) => {
                this.searchSales(e.target.value);
            });
        }
    }

    setDefaultDateRange() {
        const today = new Date();
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(today.getDate() - 30);

        const startDateInput = document.getElementById('startDate');
        const endDateInput = document.getElementById('endDate');

        if (startDateInput) {
            startDateInput.value = thirtyDaysAgo.toISOString().split('T')[0];
        }
        if (endDateInput) {
            endDateInput.value = today.toISOString().split('T')[0];
        }
    }

    filterByDateRange() {
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        if (!startDate || !endDate) {
            this.showAlert('error', 'يرجى تحديد تاريخ البداية والنهاية');
            return;
        }

        const filteredSales = this.sales.filter(sale => {
            const saleDate = new Date(sale.date).toISOString().split('T')[0];
            return saleDate >= startDate && saleDate <= endDate;
        });

        this.renderFilteredSales(filteredSales);
        this.updateFilteredStatistics(filteredSales);
    }

    filterByPaymentMethod(paymentMethod) {
        let filteredSales = [...this.sales];

        if (paymentMethod !== 'all') {
            filteredSales = this.sales.filter(sale => sale.paymentMethod === paymentMethod);
        }

        this.renderFilteredSales(filteredSales);
    }

    searchSales(searchTerm) {
        const filteredSales = this.sales.filter(sale => 
            sale.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
            sale.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
            sale.cashier.toLowerCase().includes(searchTerm.toLowerCase())
        );

        this.renderFilteredSales(filteredSales);
    }

    renderFilteredSales(sales) {
        const tbody = document.getElementById('salesTableBody');
        if (!tbody) return;

        const isRTL = document.documentElement.dir === 'rtl';
        
        tbody.innerHTML = sales.map(sale => {
            const date = new Date(sale.date).toLocaleDateString();
            const time = new Date(sale.date).toLocaleTimeString();
            const paymentMethodText = this.getPaymentMethodText(sale.paymentMethod, isRTL);

            return `
                <tr>
                    <td>
                        <strong>${sale.invoiceNumber}</strong>
                    </td>
                    <td>
                        <div>
                            ${date}
                            <br>
                            <small class="text-muted">${time}</small>
                        </div>
                    </td>
                    <td>${sale.customer || 'عميل نقدي'}</td>
                    <td>
                        <span class="badge badge-info">${sale.items.length}</span>
                    </td>
                    <td>${this.formatCurrency(sale.subtotal)}</td>
                    <td>${this.formatCurrency(sale.tax)}</td>
                    <td>
                        <strong>${this.formatCurrency(sale.total)}</strong>
                    </td>
                    <td>
                        <span class="payment-method-badge badge-${sale.paymentMethod === 'cash' ? 'success' : sale.paymentMethod === 'card' ? 'primary' : 'purple'}">
                            <i class="fas fa-${this.getPaymentIcon(sale.paymentMethod)}"></i>
                            ${paymentMethodText}
                        </span>
                    </td>
                    <td>${sale.cashier}</td>
                    <td>
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-info" onclick="salesSystem.viewSaleDetails(${sale.id})" title="عرض التفاصيل">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-sm btn-primary" onclick="salesSystem.printInvoice(${sale.id})" title="طباعة">
                                <i class="fas fa-print"></i>
                            </button>
                            <button class="btn btn-sm btn-warning" onclick="salesSystem.refundSale(${sale.id})" title="استرداد">
                                <i class="fas fa-undo"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    updateFilteredStatistics(sales) {
        const totalSalesAmount = sales.reduce((sum, sale) => sum + sale.total, 0);
        const totalTransactions = sales.length;
        const averageTransaction = totalTransactions > 0 ? totalSalesAmount / totalTransactions : 0;
        const totalTax = sales.reduce((sum, sale) => sum + sale.tax, 0);

        document.getElementById('totalSalesAmount').textContent = this.formatCurrency(totalSalesAmount);
        document.getElementById('totalTransactions').textContent = totalTransactions;
        document.getElementById('averageTransaction').textContent = this.formatCurrency(averageTransaction);
        document.getElementById('totalTax').textContent = this.formatCurrency(totalTax);
    }

    viewSaleDetails(saleId) {
        const sale = this.sales.find(s => s.id === saleId);
        if (!sale) return;

        this.currentSale = sale;
        const isRTL = document.documentElement.dir === 'rtl';
        const date = new Date(sale.date).toLocaleString();
        const paymentMethodText = this.getPaymentMethodText(sale.paymentMethod, isRTL);

        const content = `
            <div class="invoice-details">
                <div class="row mb-4">
                    <div class="col-md-6">
                        <h5>معلومات الفاتورة</h5>
                        <div class="info-item mb-2">
                            <strong>رقم الفاتورة:</strong> ${sale.invoiceNumber}
                        </div>
                        <div class="info-item mb-2">
                            <strong>التاريخ:</strong> ${date}
                        </div>
                        <div class="info-item mb-2">
                            <strong>العميل:</strong> ${sale.customer || 'عميل نقدي'}
                        </div>
                        <div class="info-item mb-2">
                            <strong>الكاشير:</strong> ${sale.cashier}
                        </div>
                    </div>
                    <div class="col-md-6">
                        <h5>معلومات الدفع</h5>
                        <div class="info-item mb-2">
                            <strong>طريقة الدفع:</strong> 
                            <span class="payment-method ${sale.paymentMethod}">
                                <i class="fas fa-${this.getPaymentIcon(sale.paymentMethod)}"></i>
                                ${paymentMethodText}
                            </span>
                        </div>
                        <div class="info-item mb-2">
                            <strong>الحالة:</strong> 
                            <span class="badge badge-success">مكتملة</span>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-12">
                        <h5>تفاصيل الأصناف</h5>
                        <div class="table-responsive">
                            <table class="table table-striped">
                                <thead>
                                    <tr>
                                        <th>الصنف</th>
                                        <th>السعر</th>
                                        <th>الكمية</th>
                                        <th>الإجمالي</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${sale.items.map(item => {
                                        const itemName = isRTL ? item.name : item.nameEn;
                                        const itemTotal = item.price * item.quantity;
                                        return `
                                            <tr>
                                                <td>${itemName}</td>
                                                <td>${this.formatCurrency(item.price)}</td>
                                                <td>${item.quantity}</td>
                                                <td>${this.formatCurrency(itemTotal)}</td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="row mt-4">
                    <div class="col-md-6 offset-md-6">
                        <div class="invoice-summary">
                            <div class="summary-row d-flex justify-content-between mb-2">
                                <span>المجموع الفرعي:</span>
                                <span>${this.formatCurrency(sale.subtotal)}</span>
                            </div>
                            <div class="summary-row d-flex justify-content-between mb-2">
                                <span>الضريبة (15%):</span>
                                <span>${this.formatCurrency(sale.tax)}</span>
                            </div>
                            ${sale.discount > 0 ? `
                                <div class="summary-row d-flex justify-content-between mb-2">
                                    <span>الخصم:</span>
                                    <span class="text-success">-${this.formatCurrency(sale.discount)}</span>
                                </div>
                            ` : ''}
                            <hr>
                            <div class="summary-row d-flex justify-content-between">
                                <strong>الإجمالي:</strong>
                                <strong>${this.formatCurrency(sale.total)}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('saleDetailsContent').innerHTML = content;
        
        const modal = new bootstrap.Modal(document.getElementById('saleDetailsModal'));
        modal.show();
    }

    printInvoice(saleId) {
        const sale = saleId ? this.sales.find(s => s.id === saleId) : this.currentSale;
        if (!sale) return;

        // Create a new window for printing
        const printWindow = window.open('', '_blank');
        const isRTL = document.documentElement.dir === 'rtl';
        const date = new Date(sale.date).toLocaleString();
        const paymentMethodText = this.getPaymentMethodText(sale.paymentMethod, isRTL);

        const printContent = `
            <!DOCTYPE html>
            <html dir="${isRTL ? 'rtl' : 'ltr'}">
            <head>
                <meta charset="UTF-8">
                <title>فاتورة ${sale.invoiceNumber}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .invoice-header { text-align: center; margin-bottom: 30px; }
                    .invoice-info { margin-bottom: 20px; }
                    .invoice-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                    .invoice-table th, .invoice-table td { border: 1px solid #ddd; padding: 8px; text-align: ${isRTL ? 'right' : 'left'}; }
                    .invoice-table th { background-color: #f2f2f2; }
                    .invoice-summary { margin-top: 20px; }
                    .total-row { font-weight: bold; font-size: 1.2em; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="invoice-header">
                    <h1>نظام نقطة البيع</h1>
                    <h2>فاتورة رقم: ${sale.invoiceNumber}</h2>
                </div>

                <div class="invoice-info">
                    <div style="display: flex; justify-content: space-between;">
                        <div>
                            <strong>العميل:</strong> ${sale.customer || 'عميل نقدي'}<br>
                            <strong>التاريخ:</strong> ${date}
                        </div>
                        <div>
                            <strong>الكاشير:</strong> ${sale.cashier}<br>
                            <strong>طريقة الدفع:</strong> ${paymentMethodText}
                        </div>
                    </div>
                </div>

                <table class="invoice-table">
                    <thead>
                        <tr>
                            <th>الصنف</th>
                            <th>السعر</th>
                            <th>الكمية</th>
                            <th>الإجمالي</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${sale.items.map(item => {
                            const itemName = isRTL ? item.name : item.nameEn;
                            const itemTotal = item.price * item.quantity;
                            return `
                                <tr>
                                    <td>${itemName}</td>
                                    <td>${this.formatCurrency(item.price)}</td>
                                    <td>${item.quantity}</td>
                                    <td>${this.formatCurrency(itemTotal)}</td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>

                <div class="invoice-summary">
                    <div style="text-align: ${isRTL ? 'left' : 'right'};">
                        <div>المجموع الفرعي: ${this.formatCurrency(sale.subtotal)}</div>
                        <div>الضريبة (15%): ${this.formatCurrency(sale.tax)}</div>
                        ${sale.discount > 0 ? `<div>الخصم: -${this.formatCurrency(sale.discount)}</div>` : ''}
                        <div class="total-row">الإجمالي: ${this.formatCurrency(sale.total)}</div>
                    </div>
                </div>

                <div style="text-align: center; margin-top: 40px;">
                    <p>شكراً لتسوقكم معنا</p>
                </div>
            </body>
            </html>
        `;

        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.print();
    }

    refundSale(saleId) {
        const sale = this.sales.find(s => s.id === saleId);
        if (!sale) return;

        swal({
            title: 'تأكيد الاسترداد',
            text: `هل أنت متأكد من استرداد الفاتورة ${sale.invoiceNumber}؟`,
            type: 'warning',
            buttons: {
                cancel: {
                    visible: true,
                    text: 'إلغاء',
                    className: 'btn btn-danger'
                },
                confirm: {
                    text: 'تأكيد الاسترداد',
                    className: 'btn btn-success'
                }
            }
        }).then((willRefund) => {
            if (willRefund) {
                // Mark sale as refunded
                const saleIndex = this.sales.findIndex(s => s.id === saleId);
                if (saleIndex !== -1) {
                    this.sales[saleIndex].status = 'refunded';
                    this.sales[saleIndex].refundDate = new Date().toISOString();
                }

                // In a real system, you would also:
                // 1. Return items to inventory
                // 2. Process refund payment
                // 3. Update customer loyalty points

                this.saveSales();
                this.renderSalesTable();
                this.updateStatistics();
                
                this.showAlert('success', 'تم استرداد الفاتورة بنجاح');
            }
        });
    }

    exportSales() {
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        let salesToExport = [...this.sales];

        if (startDate && endDate) {
            salesToExport = this.sales.filter(sale => {
                const saleDate = new Date(sale.date).toISOString().split('T')[0];
                return saleDate >= startDate && saleDate <= endDate;
            });
        }

        // Convert to CSV
        const csvContent = this.convertToCSV(salesToExport);
        
        // Download CSV file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `sales_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showAlert('success', 'تم تصدير البيانات بنجاح');
    }

    convertToCSV(sales) {
        const headers = ['رقم الفاتورة', 'التاريخ', 'العميل', 'المجموع الفرعي', 'الضريبة', 'الإجمالي', 'طريقة الدفع', 'الكاشير'];
        const csvRows = [headers.join(',')];

        sales.forEach(sale => {
            const row = [
                sale.invoiceNumber,
                new Date(sale.date).toLocaleString(),
                sale.customer || 'عميل نقدي',
                sale.subtotal.toFixed(2),
                sale.tax.toFixed(2),
                sale.total.toFixed(2),
                this.getPaymentMethodText(sale.paymentMethod, true),
                sale.cashier
            ];
            csvRows.push(row.join(','));
        });

        return csvRows.join('\n');
    }

    getPaymentMethodText(method, isRTL) {
        const methods = {
            cash: { ar: 'نقدي', en: 'Cash' },
            card: { ar: 'بطاقة', en: 'Card' },
            digital: { ar: 'محفظة رقمية', en: 'Digital Wallet' }
        };

        return methods[method] ? methods[method][isRTL ? 'ar' : 'en'] : method;
    }

    getPaymentIcon(method) {
        const icons = {
            cash: 'money-bill-wave',
            card: 'credit-card',
            digital: 'mobile-alt'
        };

        return icons[method] || 'money-bill-wave';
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
}

// Global functions for HTML onclick events
window.filterByDateRange = function() {
    if (window.salesSystem) {
        window.salesSystem.filterByDateRange();
    }
};

window.exportSales = function() {
    if (window.salesSystem) {
        window.salesSystem.exportSales();
    }
};

window.printInvoice = function() {
    if (window.salesSystem) {
        window.salesSystem.printInvoice();
    }
};

// Initialize sales system
window.salesSystem = new SalesSystem();