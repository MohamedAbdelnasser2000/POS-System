// Reports System
class ReportsSystem {
    constructor() {
        this.sales = [];
        this.products = [];
        this.currentReportData = null;
        this.charts = {};
    }

    init() {
        this.loadData();
        this.setDefaultPeriod();
        this.generateReport();
    }

    loadData() {
        // Load sales data
        const savedSales = localStorage.getItem('pos_sales');
        if (savedSales) {
            this.sales = JSON.parse(savedSales);
        }

        // Load products data
        const savedProducts = localStorage.getItem('pos_products');
        if (savedProducts) {
            this.products = JSON.parse(savedProducts);
        } else {
            // Default products for category mapping
            this.products = [
                { id: 1, name: "لابتوب ديل", nameEn: "Dell Laptop", category: "electronics" },
                { id: 2, name: "قميص قطني", nameEn: "Cotton Shirt", category: "clothing" },
                { id: 3, name: "هاتف ذكي", nameEn: "Smartphone", category: "electronics" },
                { id: 4, name: "كتاب البرمجة", nameEn: "Programming Book", category: "books" },
                { id: 5, name: "ساعة يد", nameEn: "Wrist Watch", category: "accessories" },
                { id: 6, name: "قهوة عربية", nameEn: "Arabic Coffee", category: "food" }
            ];
        }
    }

    setDefaultPeriod() {
        const today = new Date();
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        
        document.getElementById('startDate').value = firstDayOfMonth.toISOString().split('T')[0];
        document.getElementById('endDate').value = today.toISOString().split('T')[0];
    }

    updateDateRange() {
        const period = document.getElementById('reportPeriod').value;
        const today = new Date();
        let startDate, endDate;

        switch (period) {
            case 'today':
                startDate = endDate = today;
                break;
            case 'yesterday':
                startDate = endDate = new Date(today.getTime() - 24 * 60 * 60 * 1000);
                break;
            case 'thisWeek':
                startDate = new Date(today.setDate(today.getDate() - today.getDay()));
                endDate = new Date();
                break;
            case 'lastWeek':
                const lastWeekStart = new Date(today.setDate(today.getDate() - today.getDay() - 7));
                const lastWeekEnd = new Date(today.setDate(today.getDate() - today.getDay() - 1));
                startDate = lastWeekStart;
                endDate = lastWeekEnd;
                break;
            case 'thisMonth':
                startDate = new Date(today.getFullYear(), today.getMonth(), 1);
                endDate = new Date();
                break;
            case 'lastMonth':
                startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                endDate = new Date(today.getFullYear(), today.getMonth(), 0);
                break;
            case 'thisYear':
                startDate = new Date(today.getFullYear(), 0, 1);
                endDate = new Date();
                break;
            case 'custom':
                // Don't update dates for custom period
                return;
            default:
                return;
        }

        document.getElementById('startDate').value = startDate.toISOString().split('T')[0];
        document.getElementById('endDate').value = endDate.toISOString().split('T')[0];
    }

    generateReport() {
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        if (!startDate || !endDate) {
            this.showAlert('error', 'يرجى تحديد تاريخ البداية والنهاية');
            return;
        }

        // Filter sales by date range
        const filteredSales = this.sales.filter(sale => {
            const saleDate = new Date(sale.date).toISOString().split('T')[0];
            return saleDate >= startDate && saleDate <= endDate;
        });

        this.currentReportData = this.processReportData(filteredSales);
        this.updateReportSummary();
        this.updateCharts();
        this.updateTopProducts();
        this.updateTopCategories();
        this.updateDetailedSalesTable();
    }

    processReportData(sales) {
        const data = {
            totalRevenue: 0,
            totalOrders: sales.length,
            totalTax: 0,
            averageOrderValue: 0,
            salesByDate: {},
            salesByHour: {},
            paymentMethods: {},
            productSales: {},
            categorySales: {}
        };

        // Initialize hourly data
        for (let i = 0; i < 24; i++) {
            data.salesByHour[i] = 0;
        }

        sales.forEach(sale => {
            // Basic totals
            data.totalRevenue += sale.total;
            data.totalTax += sale.tax;

            // Sales by date
            const saleDate = new Date(sale.date).toISOString().split('T')[0];
            if (!data.salesByDate[saleDate]) {
                data.salesByDate[saleDate] = 0;
            }
            data.salesByDate[saleDate] += sale.total;

            // Sales by hour
            const saleHour = new Date(sale.date).getHours();
            data.salesByHour[saleHour] += sale.total;

            // Payment methods
            if (!data.paymentMethods[sale.paymentMethod]) {
                data.paymentMethods[sale.paymentMethod] = 0;
            }
            data.paymentMethods[sale.paymentMethod] += sale.total;

            // Product sales
            sale.items.forEach(item => {
                if (!data.productSales[item.productId]) {
                    data.productSales[item.productId] = {
                        name: item.name,
                        nameEn: item.nameEn,
                        quantity: 0,
                        revenue: 0
                    };
                }
                data.productSales[item.productId].quantity += item.quantity;
                data.productSales[item.productId].revenue += item.price * item.quantity;

                // Category sales
                const product = this.products.find(p => p.id === item.productId);
                if (product) {
                    if (!data.categorySales[product.category]) {
                        data.categorySales[product.category] = {
                            quantity: 0,
                            revenue: 0
                        };
                    }
                    data.categorySales[product.category].quantity += item.quantity;
                    data.categorySales[product.category].revenue += item.price * item.quantity;
                }
            });
        });

        data.averageOrderValue = data.totalOrders > 0 ? data.totalRevenue / data.totalOrders : 0;

        return data;
    }

    updateReportSummary() {
        const data = this.currentReportData;
        
        document.getElementById('totalRevenue').textContent = this.formatCurrency(data.totalRevenue);
        document.getElementById('totalOrders').textContent = data.totalOrders;
        document.getElementById('averageOrderValue').textContent = this.formatCurrency(data.averageOrderValue);
        document.getElementById('taxCollected').textContent = this.formatCurrency(data.totalTax);
    }

    updateCharts() {
        this.updateSalesTrendChart();
        this.updatePaymentMethodsChart();
        this.updateHourlySalesChart();
    }

    updateSalesTrendChart() {
        const ctx = document.getElementById('salesTrendChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.salesTrend) {
            this.charts.salesTrend.destroy();
        }

        const data = this.currentReportData.salesByDate;
        const dates = Object.keys(data).sort();
        const amounts = dates.map(date => data[date]);

        this.charts.salesTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates.map(date => new Date(date).toLocaleDateString()),
                datasets: [{
                    label: 'المبيعات اليومية',
                    data: amounts,
                    borderColor: 'rgb(54, 162, 235)',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    tension: 0.1,
                    fill: true
                }]
            },
            options: {
                responsive: true,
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
                                return value.toFixed(0) + ' ر.س';
                            }
                        }
                    }
                }
            }
        });
    }

    updatePaymentMethodsChart() {
        const ctx = document.getElementById('paymentMethodsChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.paymentMethods) {
            this.charts.paymentMethods.destroy();
        }

        const data = this.currentReportData.paymentMethods;
        const isRTL = document.documentElement.dir === 'rtl';
        
        const labels = Object.keys(data).map(method => this.getPaymentMethodText(method, isRTL));
        const amounts = Object.values(data);
        const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0'];

        this.charts.paymentMethods = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: amounts,
                    backgroundColor: colors.slice(0, labels.length),
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    updateHourlySalesChart() {
        const ctx = document.getElementById('hourlySalesChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.hourlySales) {
            this.charts.hourlySales.destroy();
        }

        const data = this.currentReportData.salesByHour;
        const hours = Object.keys(data).map(hour => `${hour}:00`);
        const amounts = Object.values(data);

        this.charts.hourlySales = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: hours,
                datasets: [{
                    label: 'المبيعات بالساعة',
                    data: amounts,
                    backgroundColor: 'rgba(75, 192, 192, 0.6)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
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
                                return value.toFixed(0) + ' ر.س';
                            }
                        }
                    }
                }
            }
        });
    }

    updateTopProducts() {
        const tbody = document.getElementById('topProductsTable');
        if (!tbody) return;

        const products = Object.values(this.currentReportData.productSales)
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 10);

        const isRTL = document.documentElement.dir === 'rtl';

        tbody.innerHTML = products.map(product => {
            const productName = isRTL ? product.name : product.nameEn;
            return `
                <tr>
                    <td>${productName}</td>
                    <td>${product.quantity}</td>
                    <td>${this.formatCurrency(product.revenue)}</td>
                </tr>
            `;
        }).join('');
    }

    updateTopCategories() {
        const tbody = document.getElementById('topCategoriesTable');
        if (!tbody) return;

        const categories = Object.entries(this.currentReportData.categorySales)
            .sort((a, b) => b[1].revenue - a[1].revenue)
            .slice(0, 10);

        const isRTL = document.documentElement.dir === 'rtl';

        tbody.innerHTML = categories.map(([categoryId, data]) => {
            const categoryName = this.getCategoryName(categoryId, isRTL);
            return `
                <tr>
                    <td>${categoryName}</td>
                    <td>${data.quantity}</td>
                    <td>${this.formatCurrency(data.revenue)}</td>
                </tr>
            `;
        }).join('');
    }

    updateDetailedSalesTable() {
        const tbody = document.getElementById('detailedSalesTableBody');
        if (!tbody) return;

        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        const filteredSales = this.sales.filter(sale => {
            const saleDate = new Date(sale.date).toISOString().split('T')[0];
            return saleDate >= startDate && saleDate <= endDate;
        });

        const isRTL = document.documentElement.dir === 'rtl';

        tbody.innerHTML = filteredSales.map(sale => {
            const date = new Date(sale.date).toLocaleDateString();
            const time = new Date(sale.date).toLocaleTimeString();
            const paymentMethodText = this.getPaymentMethodText(sale.paymentMethod, isRTL);

            return `
                <tr>
                    <td>
                        <div>
                            ${date}
                            <br>
                            <small class="text-muted">${time}</small>
                        </div>
                    </td>
                    <td>${sale.invoiceNumber}</td>
                    <td>${sale.customer || 'عميل نقدي'}</td>
                    <td>
                        <span class="badge badge-info">${sale.items.length}</span>
                    </td>
                    <td>${this.formatCurrency(sale.total)}</td>
                    <td>
                        <span class="payment-method ${sale.paymentMethod}">
                            <i class="fas fa-${this.getPaymentIcon(sale.paymentMethod)}"></i>
                            ${paymentMethodText}
                        </span>
                    </td>
                    <td>${sale.cashier}</td>
                </tr>
            `;
        }).join('');

        // Initialize DataTable if not already initialized
        if (!$.fn.DataTable.isDataTable('#detailedSalesTable')) {
            $('#detailedSalesTable').DataTable({
                pageLength: 25,
                order: [[0, 'desc']]
            });
        }
    }

    printReport() {
        const printWindow = window.open('', '_blank');
        const isRTL = document.documentElement.dir === 'rtl';
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const data = this.currentReportData;

        const printContent = `
            <!DOCTYPE html>
            <html dir="${isRTL ? 'rtl' : 'ltr'}">
            <head>
                <meta charset="UTF-8">
                <title>تقرير المبيعات</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .report-header { text-align: center; margin-bottom: 30px; }
                    .report-period { text-align: center; margin-bottom: 20px; color: #666; }
                    .summary-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 30px; }
                    .summary-card { border: 1px solid #ddd; padding: 15px; border-radius: 5px; }
                    .summary-title { font-weight: bold; color: #333; margin-bottom: 10px; }
                    .summary-value { font-size: 1.5em; color: #007bff; }
                    .table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                    .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: ${isRTL ? 'right' : 'left'}; }
                    .table th { background-color: #f2f2f2; font-weight: bold; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="report-header">
                    <h1>تقرير المبيعات</h1>
                    <h2>نظام نقطة البيع</h2>
                </div>

                <div class="report-period">
                    <strong>فترة التقرير:</strong> ${new Date(startDate).toLocaleDateString()} - ${new Date(endDate).toLocaleDateString()}
                </div>

                <div class="summary-grid">
                    <div class="summary-card">
                        <div class="summary-title">إجمالي الإيرادات</div>
                        <div class="summary-value">${this.formatCurrency(data.totalRevenue)}</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-title">إجمالي الطلبات</div>
                        <div class="summary-value">${data.totalOrders}</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-title">متوسط قيمة الطلب</div>
                        <div class="summary-value">${this.formatCurrency(data.averageOrderValue)}</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-title">الضرائب المحصلة</div>
                        <div class="summary-value">${this.formatCurrency(data.totalTax)}</div>
                    </div>
                </div>

                <h3>أفضل المنتجات مبيعاً</h3>
                <table class="table">
                    <thead>
                        <tr>
                            <th>المنتج</th>
                            <th>الكمية</th>
                            <th>الإيرادات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${Object.values(data.productSales)
                            .sort((a, b) => b.revenue - a.revenue)
                            .slice(0, 10)
                            .map(product => {
                                const productName = isRTL ? product.name : product.nameEn;
                                return `
                                    <tr>
                                        <td>${productName}</td>
                                        <td>${product.quantity}</td>
                                        <td>${this.formatCurrency(product.revenue)}</td>
                                    </tr>
                                `;
                            }).join('')}
                    </tbody>
                </table>

                <div style="text-align: center; margin-top: 40px; color: #666;">
                    <p>تم إنشاء التقرير في: ${new Date().toLocaleString()}</p>
                </div>
            </body>
            </html>
        `;

        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.print();
    }

    exportReport() {
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const data = this.currentReportData;

        // Create comprehensive CSV export
        const csvContent = this.createReportCSV(data, startDate, endDate);
        
        // Download CSV file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `sales_report_${startDate}_to_${endDate}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showAlert('success', 'تم تصدير التقرير بنجاح');
    }

    createReportCSV(data, startDate, endDate) {
        const isRTL = document.documentElement.dir === 'rtl';
        let csvContent = '';

        // Report header
        csvContent += `تقرير المبيعات\n`;
        csvContent += `فترة التقرير,${new Date(startDate).toLocaleDateString()} - ${new Date(endDate).toLocaleDateString()}\n`;
        csvContent += `تاريخ الإنشاء,${new Date().toLocaleString()}\n\n`;

        // Summary
        csvContent += `الملخص\n`;
        csvContent += `إجمالي الإيرادات,${data.totalRevenue.toFixed(2)}\n`;
        csvContent += `إجمالي الطلبات,${data.totalOrders}\n`;
        csvContent += `متوسط قيمة الطلب,${data.averageOrderValue.toFixed(2)}\n`;
        csvContent += `الضرائب المحصلة,${data.totalTax.toFixed(2)}\n\n`;

        // Top products
        csvContent += `أفضل المنتجات مبيعاً\n`;
        csvContent += `المنتج,الكمية,الإيرادات\n`;
        Object.values(data.productSales)
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 10)
            .forEach(product => {
                const productName = isRTL ? product.name : product.nameEn;
                csvContent += `${productName},${product.quantity},${product.revenue.toFixed(2)}\n`;
            });

        csvContent += `\n`;

        // Top categories
        csvContent += `أفضل الفئات مبيعاً\n`;
        csvContent += `الفئة,الكمية,الإيرادات\n`;
        Object.entries(data.categorySales)
            .sort((a, b) => b[1].revenue - a[1].revenue)
            .slice(0, 10)
            .forEach(([categoryId, categoryData]) => {
                const categoryName = this.getCategoryName(categoryId, isRTL);
                csvContent += `${categoryName},${categoryData.quantity},${categoryData.revenue.toFixed(2)}\n`;
            });

        return csvContent;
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
window.updateDateRange = function() {
    if (window.reportsSystem) {
        window.reportsSystem.updateDateRange();
    }
};

window.generateReport = function() {
    if (window.reportsSystem) {
        window.reportsSystem.generateReport();
    }
};

window.printReport = function() {
    if (window.reportsSystem) {
        window.reportsSystem.printReport();
    }
};

window.exportReport = function() {
    if (window.reportsSystem) {
        window.reportsSystem.exportReport();
    }
};

// Initialize reports system
window.reportsSystem = new ReportsSystem();