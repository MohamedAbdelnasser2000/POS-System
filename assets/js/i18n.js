// Multi-language support for POS System
const translations = {
    en: {
        // Navigation
        dashboard: "Dashboard",
        pos: "Point of Sale",
        products: "Products",
        inventory: "Inventory",
        sales: "Sales",
        customers: "Customers",
        employees: "Employees",
        reports: "Reports",
        settings: "Settings",
        
        // POS Interface
        newSale: "New Sale",
        addProduct: "Add Product",
        searchProduct: "Search Product...",
        productName: "Product Name",
        price: "Price",
        quantity: "Quantity",
        total: "Total",
        subtotal: "Subtotal",
        tax: "Tax",
        discount: "Discount",
        grandTotal: "Grand Total",
        
        // Payment
        payment: "Payment",
        cash: "Cash",
        card: "Card",
        digitalWallet: "Digital Wallet",
        paymentMethod: "Payment Method",
        amountPaid: "Amount Paid",
        change: "Change",
        processPayment: "Process Payment",
        printReceipt: "Print Receipt",
        
        // Customer
        customerInfo: "Customer Information",
        customerName: "Customer Name",
        phoneNumber: "Phone Number",
        email: "Email",
        address: "Address",
        loyaltyPoints: "Loyalty Points",
        
        // Products Management
        addNewProduct: "Add New Product",
        editProduct: "Edit Product",
        deleteProduct: "Delete Product",
        productCode: "Product Code",
        barcode: "Barcode",
        category: "Category",
        stock: "Stock",
        minStock: "Minimum Stock",
        supplier: "Supplier",
        
        // Reports
        dailySales: "Daily Sales",
        monthlySales: "Monthly Sales",
        topProducts: "Top Products",
        lowStock: "Low Stock Alert",
        salesReport: "Sales Report",
        inventoryReport: "Inventory Report",
        customerReport: "Customer Report",
        
        // Common
        save: "Save",
        cancel: "Cancel",
        edit: "Edit",
        delete: "Delete",
        search: "Search",
        filter: "Filter",
        export: "Export",
        print: "Print",
        date: "Date",
        time: "Time",
        status: "Status",
        active: "Active",
        inactive: "Inactive",
        
        // Messages
        success: "Success",
        error: "Error",
        warning: "Warning",
        confirm: "Confirm",
        saleCompleted: "Sale completed successfully",
        productAdded: "Product added successfully",
        productUpdated: "Product updated successfully",
        productDeleted: "Product deleted successfully",
        insufficientStock: "Insufficient stock",
        invalidBarcode: "Invalid barcode",
        
        // Buttons
        addToCart: "Add to Cart",
        removeFromCart: "Remove from Cart",
        clearCart: "Clear Cart",
        checkout: "Checkout",
        back: "Back",
        next: "Next",
        finish: "Finish",
        
        // Statistics
        todaySales: "Today's Sales",
        totalProducts: "Total Products",
        totalCustomers: "Total Customers",
        lowStockItems: "Low Stock Items",
        revenue: "Revenue",
        profit: "Profit",
        orders: "Orders",
        
        // Time periods
        today: "Today",
        yesterday: "Yesterday",
        thisWeek: "This Week",
        thisMonth: "This Month",
        thisYear: "This Year",
        custom: "Custom"
    },
    ar: {
        // Navigation
        dashboard: "لوحة التحكم",
        pos: "نقطة البيع",
        products: "المنتجات",
        inventory: "المخزون",
        sales: "المبيعات",
        customers: "العملاء",
        employees: "الموظفين",
        reports: "التقارير",
        settings: "الإعدادات",
        
        // POS Interface
        newSale: "بيعة جديدة",
        addProduct: "إضافة منتج",
        searchProduct: "البحث عن منتج...",
        productName: "اسم المنتج",
        price: "السعر",
        quantity: "الكمية",
        total: "المجموع",
        subtotal: "المجموع الفرعي",
        tax: "الضريبة",
        discount: "الخصم",
        grandTotal: "المجموع الإجمالي",
        
        // Payment
        payment: "الدفع",
        cash: "نقدي",
        card: "بطاقة",
        digitalWallet: "محفظة رقمية",
        paymentMethod: "طريقة الدفع",
        amountPaid: "المبلغ المدفوع",
        change: "الباقي",
        processPayment: "معالجة الدفع",
        printReceipt: "طباعة الفاتورة",
        
        // Customer
        customerInfo: "معلومات العميل",
        customerName: "اسم العميل",
        phoneNumber: "رقم الهاتف",
        email: "البريد الإلكتروني",
        address: "العنوان",
        loyaltyPoints: "نقاط الولاء",
        
        // Products Management
        addNewProduct: "إضافة منتج جديد",
        editProduct: "تعديل المنتج",
        deleteProduct: "حذف المنتج",
        productCode: "كود المنتج",
        barcode: "الباركود",
        category: "الفئة",
        stock: "المخزون",
        minStock: "الحد الأدنى للمخزون",
        supplier: "المورد",
        
        // Reports
        dailySales: "مبيعات اليوم",
        monthlySales: "المبيعات الشهرية",
        topProducts: "أفضل المنتجات",
        lowStock: "تنبيه نفاد المخزون",
        salesReport: "تقرير المبيعات",
        inventoryReport: "تقرير المخزون",
        customerReport: "تقرير العملاء",
        
        // Common
        save: "حفظ",
        cancel: "إلغاء",
        edit: "تعديل",
        delete: "حذف",
        search: "بحث",
        filter: "تصفية",
        export: "تصدير",
        print: "طباعة",
        date: "التاريخ",
        time: "الوقت",
        status: "الحالة",
        active: "نشط",
        inactive: "غير نشط",
        
        // Messages
        success: "نجح",
        error: "خطأ",
        warning: "تحذير",
        confirm: "تأكيد",
        saleCompleted: "تمت عملية البيع بنجاح",
        productAdded: "تمت إضافة المنتج بنجاح",
        productUpdated: "تم تحديث المنتج بنجاح",
        productDeleted: "تم حذف المنتج بنجاح",
        insufficientStock: "المخزون غير كافي",
        invalidBarcode: "باركود غير صحيح",
        
        // Buttons
        addToCart: "إضافة للسلة",
        removeFromCart: "إزالة من السلة",
        clearCart: "مسح السلة",
        checkout: "الدفع",
        back: "رجوع",
        next: "التالي",
        finish: "إنهاء",
        
        // Statistics
        todaySales: "مبيعات اليوم",
        totalProducts: "إجمالي المنتجات",
        totalCustomers: "إجمالي العملاء",
        lowStockItems: "منتجات نفد مخزونها",
        revenue: "الإيرادات",
        profit: "الربح",
        orders: "الطلبات",
        
        // Time periods
        today: "اليوم",
        yesterday: "أمس",
        thisWeek: "هذا الأسبوع",
        thisMonth: "هذا الشهر",
        thisYear: "هذا العام",
        custom: "مخصص",
        
        // Enhanced POS features
        favorites: "المفضلة",
        recent: "الأحدث",
        walkInCustomer: "عميل عادي",
        walkInDescription: "عميل بدون حساب",
        select: "اختر",
        addNewCustomer: "إضافة عميل جديد",
        applyDiscount: "تطبيق خصم",
        discountType: "نوع الخصم",
        percentage: "نسبة مئوية",
        fixedAmount: "مبلغ ثابت",
        discountValue: "قيمة الخصم",
        reason: "السبب",
        apply: "تطبيق",
        note: "ملاحظة",
        digital: "رقمي",
        addProductsToCart: "أضف منتجات لبدء البيع",
        noProductsFound: "لم يتم العثور على منتجات",
        tryDifferentSearch: "جرب البحث بكلمات مختلفة",
        scanInstruction: "امسح الباركود أو أدخله يدوياً",
        scanBarcode: "مسح الباركود",
        enterBarcode: "أدخل الباركود",
        selectCustomer: "اختر عميل",
        searchCustomer: "البحث عن عميل",
        cart: "السلة",
        emptyCart: "السلة فارغة",
        inStock: "متوفر",
        outOfStock: "نفد المخزون",
        itemAdded: "تم إضافة العنصر",
        completePayment: "إتمام الدفع",
        orderSummary: "ملخص الطلب"
    }
};

// Language management
class LanguageManager {
    constructor() {
        this.currentLanguage = localStorage.getItem('pos_language') || 'en';
        this.init();
    }
    
    init() {
        this.updateDirection();
        this.translatePage();
    }
    
    setLanguage(lang) {
        if (translations[lang]) {
            this.currentLanguage = lang;
            localStorage.setItem('pos_language', lang);
            this.updateDirection();
            this.translatePage();
            location.reload(); // Reload to apply RTL/LTR changes
        }
    }
    
    updateDirection() {
        const html = document.documentElement;
        if (this.currentLanguage === 'ar') {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'ar');
        } else {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', 'en');
        }
    }
    
    translate(key) {
        return translations[this.currentLanguage][key] || key;
    }
    
    translatePage() {
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            const translation = this.translate(key);
            
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });
    }
}

// Initialize language manager
const langManager = new LanguageManager();

// Export for global use
window.langManager = langManager;
window.translate = (key) => langManager.translate(key);