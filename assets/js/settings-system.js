// Settings Management System
class SettingsSystem {
    constructor() {
        this.defaultSettings = {
            general: {
                storeName: 'نظام نقطة البيع',
                storeAddress: 'الرياض، المملكة العربية السعودية',
                storePhone: '+966501234567',
                storeEmail: 'info@posstore.com',
                currency: 'SAR',
                defaultLanguage: 'ar'
            },
            tax: {
                enableTax: true,
                taxRate: 15,
                taxNumber: '123456789012345',
                taxIncluded: false
            },
            receipt: {
                autoPrint: true,
                receiptHeader: 'مرحباً بكم في متجرنا\nشكراً لتسوقكم معنا',
                receiptFooter: 'نتطلع لزيارتكم مرة أخرى\nللاستفسارات: +966501234567',
                showBarcode: true,
                showLogo: true
            },
            loyalty: {
                enableLoyalty: true,
                pointsPerRiyal: 1,
                pointValue: 0.01,
                minPointsRedeem: 100,
                maxPointsRedeem: 50
            },
            notifications: {
                lowStockAlert: true,
                dailySalesReport: true,
                systemUpdates: false,
                notificationEmail: 'admin@posstore.com'
            },
            backup: {
                autoBackup: true,
                backupFrequency: 'daily'
            }
        };
        
        this.currentSettings = {};
    }

    init() {
        this.loadSettings();
        this.populateForm();
        this.initializeEventListeners();
    }

    loadSettings() {
        const savedSettings = localStorage.getItem('pos_settings');
        if (savedSettings) {
            this.currentSettings = { ...this.defaultSettings, ...JSON.parse(savedSettings) };
        } else {
            this.currentSettings = { ...this.defaultSettings };
        }
    }

    saveSettings() {
        localStorage.setItem('pos_settings', JSON.stringify(this.currentSettings));
    }

    populateForm() {
        // General Settings
        document.getElementById('storeName').value = this.currentSettings.general.storeName;
        document.getElementById('storeAddress').value = this.currentSettings.general.storeAddress;
        document.getElementById('storePhone').value = this.currentSettings.general.storePhone;
        document.getElementById('storeEmail').value = this.currentSettings.general.storeEmail;
        document.getElementById('currency').value = this.currentSettings.general.currency;
        document.getElementById('defaultLanguage').value = this.currentSettings.general.defaultLanguage;

        // Tax Settings
        document.getElementById('enableTax').checked = this.currentSettings.tax.enableTax;
        document.getElementById('taxRate').value = this.currentSettings.tax.taxRate;
        document.getElementById('taxNumber').value = this.currentSettings.tax.taxNumber;
        document.getElementById('taxIncluded').checked = this.currentSettings.tax.taxIncluded;

        // Receipt Settings
        document.getElementById('autoPrint').checked = this.currentSettings.receipt.autoPrint;
        document.getElementById('receiptHeader').value = this.currentSettings.receipt.receiptHeader;
        document.getElementById('receiptFooter').value = this.currentSettings.receipt.receiptFooter;
        document.getElementById('showBarcode').checked = this.currentSettings.receipt.showBarcode;
        document.getElementById('showLogo').checked = this.currentSettings.receipt.showLogo;

        // Loyalty Settings
        document.getElementById('enableLoyalty').checked = this.currentSettings.loyalty.enableLoyalty;
        document.getElementById('pointsPerRiyal').value = this.currentSettings.loyalty.pointsPerRiyal;
        document.getElementById('pointValue').value = this.currentSettings.loyalty.pointValue;
        document.getElementById('minPointsRedeem').value = this.currentSettings.loyalty.minPointsRedeem;
        document.getElementById('maxPointsRedeem').value = this.currentSettings.loyalty.maxPointsRedeem;

        // Notification Settings
        document.getElementById('lowStockAlert').checked = this.currentSettings.notifications.lowStockAlert;
        document.getElementById('dailySalesReport').checked = this.currentSettings.notifications.dailySalesReport;
        document.getElementById('systemUpdates').checked = this.currentSettings.notifications.systemUpdates;
        document.getElementById('notificationEmail').value = this.currentSettings.notifications.notificationEmail;

        // Backup Settings
        document.getElementById('autoBackup').checked = this.currentSettings.backup.autoBackup;
        document.getElementById('backupFrequency').value = this.currentSettings.backup.backupFrequency;
    }

    initializeEventListeners() {
        // File input for restore backup
        const restoreBackupInput = document.getElementById('restoreBackup');
        if (restoreBackupInput) {
            restoreBackupInput.addEventListener('change', (e) => {
                this.handleBackupRestore(e);
            });
        }

        // Language change listener
        const defaultLanguageSelect = document.getElementById('defaultLanguage');
        if (defaultLanguageSelect) {
            defaultLanguageSelect.addEventListener('change', (e) => {
                this.previewLanguageChange(e.target.value);
            });
        }

        // Currency change listener
        const currencySelect = document.getElementById('currency');
        if (currencySelect) {
            currencySelect.addEventListener('change', (e) => {
                this.previewCurrencyChange(e.target.value);
            });
        }
    }

    saveAllSettings() {
        try {
            // Collect all form data
            this.currentSettings.general = {
                storeName: document.getElementById('storeName').value,
                storeAddress: document.getElementById('storeAddress').value,
                storePhone: document.getElementById('storePhone').value,
                storeEmail: document.getElementById('storeEmail').value,
                currency: document.getElementById('currency').value,
                defaultLanguage: document.getElementById('defaultLanguage').value
            };

            this.currentSettings.tax = {
                enableTax: document.getElementById('enableTax').checked,
                taxRate: parseFloat(document.getElementById('taxRate').value),
                taxNumber: document.getElementById('taxNumber').value,
                taxIncluded: document.getElementById('taxIncluded').checked
            };

            this.currentSettings.receipt = {
                autoPrint: document.getElementById('autoPrint').checked,
                receiptHeader: document.getElementById('receiptHeader').value,
                receiptFooter: document.getElementById('receiptFooter').value,
                showBarcode: document.getElementById('showBarcode').checked,
                showLogo: document.getElementById('showLogo').checked
            };

            this.currentSettings.loyalty = {
                enableLoyalty: document.getElementById('enableLoyalty').checked,
                pointsPerRiyal: parseFloat(document.getElementById('pointsPerRiyal').value),
                pointValue: parseFloat(document.getElementById('pointValue').value),
                minPointsRedeem: parseInt(document.getElementById('minPointsRedeem').value),
                maxPointsRedeem: parseInt(document.getElementById('maxPointsRedeem').value)
            };

            this.currentSettings.notifications = {
                lowStockAlert: document.getElementById('lowStockAlert').checked,
                dailySalesReport: document.getElementById('dailySalesReport').checked,
                systemUpdates: document.getElementById('systemUpdates').checked,
                notificationEmail: document.getElementById('notificationEmail').value
            };

            this.currentSettings.backup = {
                autoBackup: document.getElementById('autoBackup').checked,
                backupFrequency: document.getElementById('backupFrequency').value
            };

            // Validate settings
            if (!this.validateSettings()) {
                return;
            }

            // Save to localStorage
            this.saveSettings();

            // Apply language change if needed
            if (this.currentSettings.general.defaultLanguage !== document.documentElement.lang) {
                if (window.langManager) {
                    window.langManager.setLanguage(this.currentSettings.general.defaultLanguage);
                }
            }

            this.showAlert('success', 'تم حفظ الإعدادات بنجاح');

        } catch (error) {
            console.error('Error saving settings:', error);
            this.showAlert('error', 'حدث خطأ أثناء حفظ الإعدادات');
        }
    }

    validateSettings() {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const storeEmail = document.getElementById('storeEmail').value;
        const notificationEmail = document.getElementById('notificationEmail').value;

        if (storeEmail && !emailRegex.test(storeEmail)) {
            this.showAlert('error', 'بريد المتجر الإلكتروني غير صحيح');
            return false;
        }

        if (notificationEmail && !emailRegex.test(notificationEmail)) {
            this.showAlert('error', 'بريد التنبيهات غير صحيح');
            return false;
        }

        // Validate tax rate
        const taxRate = parseFloat(document.getElementById('taxRate').value);
        if (taxRate < 0 || taxRate > 100) {
            this.showAlert('error', 'معدل الضريبة يجب أن يكون بين 0 و 100');
            return false;
        }

        // Validate loyalty points
        const pointsPerRiyal = parseFloat(document.getElementById('pointsPerRiyal').value);
        const pointValue = parseFloat(document.getElementById('pointValue').value);
        const minPointsRedeem = parseInt(document.getElementById('minPointsRedeem').value);
        const maxPointsRedeem = parseInt(document.getElementById('maxPointsRedeem').value);

        if (pointsPerRiyal < 0) {
            this.showAlert('error', 'النقاط لكل ريال يجب أن تكون أكبر من أو تساوي 0');
            return false;
        }

        if (pointValue < 0) {
            this.showAlert('error', 'قيمة النقطة يجب أن تكون أكبر من أو تساوي 0');
            return false;
        }

        if (minPointsRedeem < 1) {
            this.showAlert('error', 'الحد الأدنى لاستخدام النقاط يجب أن يكون أكبر من 0');
            return false;
        }

        if (maxPointsRedeem < 1 || maxPointsRedeem > 100) {
            this.showAlert('error', 'الحد الأقصى لاستخدام النقاط يجب أن يكون بين 1 و 100');
            return false;
        }

        return true;
    }

    resetSettings() {
        swal({
            title: 'تأكيد إعادة التعيين',
            text: 'هل أنت متأكد من إعادة تعيين جميع الإعدادات إلى القيم الافتراضية؟',
            type: 'warning',
            buttons: {
                cancel: {
                    visible: true,
                    text: 'إلغاء',
                    className: 'btn btn-danger'
                },
                confirm: {
                    text: 'إعادة تعيين',
                    className: 'btn btn-success'
                }
            }
        }).then((willReset) => {
            if (willReset) {
                this.currentSettings = { ...this.defaultSettings };
                this.populateForm();
                this.saveSettings();
                this.showAlert('success', 'تم إعادة تعيين الإعدادات بنجاح');
            }
        });
    }

    createBackup() {
        try {
            const backupData = {
                settings: this.currentSettings,
                products: JSON.parse(localStorage.getItem('pos_products') || '[]'),
                customers: JSON.parse(localStorage.getItem('pos_customers') || '[]'),
                sales: JSON.parse(localStorage.getItem('pos_sales') || '[]'),
                stockMovements: JSON.parse(localStorage.getItem('pos_stock_movements') || '[]'),
                timestamp: new Date().toISOString(),
                version: '1.0.0'
            };

            const dataStr = JSON.stringify(backupData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(dataBlob);
            link.download = `pos_backup_${new Date().toISOString().split('T')[0]}.json`;
            link.click();

            this.showAlert('success', 'تم إنشاء النسخة الاحتياطية بنجاح');

        } catch (error) {
            console.error('Error creating backup:', error);
            this.showAlert('error', 'حدث خطأ أثناء إنشاء النسخة الاحتياطية');
        }
    }

    handleBackupRestore(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const backupData = JSON.parse(e.target.result);
                
                // Validate backup data structure
                if (!this.validateBackupData(backupData)) {
                    this.showAlert('error', 'ملف النسخة الاحتياطية غير صحيح');
                    return;
                }

                swal({
                    title: 'تأكيد الاستعادة',
                    text: 'هل أنت متأكد من استعادة النسخة الاحتياطية؟ سيتم استبدال جميع البيانات الحالية.',
                    type: 'warning',
                    buttons: {
                        cancel: {
                            visible: true,
                            text: 'إلغاء',
                            className: 'btn btn-danger'
                        },
                        confirm: {
                            text: 'استعادة',
                            className: 'btn btn-success'
                        }
                    }
                }).then((willRestore) => {
                    if (willRestore) {
                        this.restoreBackup(backupData);
                    }
                });

            } catch (error) {
                console.error('Error reading backup file:', error);
                this.showAlert('error', 'خطأ في قراءة ملف النسخة الاحتياطية');
            }
        };

        reader.readAsText(file);
    }

    validateBackupData(data) {
        return data && 
               data.settings && 
               data.products && 
               data.customers && 
               data.sales && 
               data.stockMovements && 
               data.timestamp && 
               data.version;
    }

    restoreBackup(backupData) {
        try {
            // Restore all data
            localStorage.setItem('pos_settings', JSON.stringify(backupData.settings));
            localStorage.setItem('pos_products', JSON.stringify(backupData.products));
            localStorage.setItem('pos_customers', JSON.stringify(backupData.customers));
            localStorage.setItem('pos_sales', JSON.stringify(backupData.sales));
            localStorage.setItem('pos_stock_movements', JSON.stringify(backupData.stockMovements));

            // Update current settings
            this.currentSettings = backupData.settings;
            this.populateForm();

            this.showAlert('success', 'تم استعادة النسخة الاحتياطية بنجاح');

            // Suggest page reload
            setTimeout(() => {
                swal({
                    title: 'إعادة تحميل الصفحة',
                    text: 'يُنصح بإعادة تحميل الصفحة لتطبيق جميع التغييرات',
                    type: 'info',
                    buttons: {
                        cancel: {
                            visible: true,
                            text: 'لاحقاً',
                            className: 'btn btn-secondary'
                        },
                        confirm: {
                            text: 'إعادة تحميل',
                            className: 'btn btn-primary'
                        }
                    }
                }).then((willReload) => {
                    if (willReload) {
                        window.location.reload();
                    }
                });
            }, 1000);

        } catch (error) {
            console.error('Error restoring backup:', error);
            this.showAlert('error', 'حدث خطأ أثناء استعادة النسخة الاحتياطية');
        }
    }

    clearAllData() {
        swal({
            title: 'تحذير!',
            text: 'هل أنت متأكد من مسح جميع البيانات؟ هذا الإجراء لا يمكن التراجع عنه!',
            type: 'warning',
            buttons: {
                cancel: {
                    visible: true,
                    text: 'إلغاء',
                    className: 'btn btn-secondary'
                },
                confirm: {
                    text: 'مسح جميع البيانات',
                    className: 'btn btn-danger'
                }
            }
        }).then((willClear) => {
            if (willClear) {
                // Show second confirmation
                swal({
                    title: 'تأكيد نهائي',
                    text: 'اكتب "مسح" لتأكيد مسح جميع البيانات',
                    content: {
                        element: "input",
                        attributes: {
                            placeholder: "اكتب: مسح",
                            type: "text",
                        },
                    },
                    buttons: {
                        cancel: {
                            visible: true,
                            text: 'إلغاء',
                            className: 'btn btn-secondary'
                        },
                        confirm: {
                            text: 'مسح',
                            className: 'btn btn-danger'
                        }
                    }
                }).then((value) => {
                    if (value === 'مسح') {
                        this.performDataClear();
                    } else if (value !== null) {
                        this.showAlert('error', 'النص المدخل غير صحيح');
                    }
                });
            }
        });
    }

    performDataClear() {
        try {
            // Clear all localStorage data except settings
            const keysToRemove = [
                'pos_products',
                'pos_customers', 
                'pos_sales',
                'pos_stock_movements',
                'pos_cart',
                'pos_current_customer'
            ];

            keysToRemove.forEach(key => {
                localStorage.removeItem(key);
            });

            this.showAlert('success', 'تم مسح جميع البيانات بنجاح');

            // Suggest page reload
            setTimeout(() => {
                swal({
                    title: 'إعادة تحميل الصفحة',
                    text: 'يُنصح بإعادة تحميل الصفحة لتطبيق التغييرات',
                    type: 'info',
                    buttons: {
                        cancel: {
                            visible: true,
                            text: 'لاحقاً',
                            className: 'btn btn-secondary'
                        },
                        confirm: {
                            text: 'إعادة تحميل',
                            className: 'btn btn-primary'
                        }
                    }
                }).then((willReload) => {
                    if (willReload) {
                        window.location.reload();
                    }
                });
            }, 1000);

        } catch (error) {
            console.error('Error clearing data:', error);
            this.showAlert('error', 'حدث خطأ أثناء مسح البيانات');
        }
    }

    previewLanguageChange(language) {
        // This would show a preview of language change
        // For now, just show a message
        if (language !== this.currentSettings.general.defaultLanguage) {
            this.showAlert('info', 'سيتم تطبيق تغيير اللغة بعد حفظ الإعدادات');
        }
    }

    previewCurrencyChange(currency) {
        // This would show a preview of currency change
        // For now, just show a message
        if (currency !== this.currentSettings.general.currency) {
            this.showAlert('info', 'سيتم تطبيق تغيير العملة بعد حفظ الإعدادات');
        }
    }

    getSettings() {
        return this.currentSettings;
    }

    getSetting(category, key) {
        return this.currentSettings[category] && this.currentSettings[category][key];
    }

    updateSetting(category, key, value) {
        if (!this.currentSettings[category]) {
            this.currentSettings[category] = {};
        }
        this.currentSettings[category][key] = value;
        this.saveSettings();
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
window.saveAllSettings = function() {
    if (window.settingsSystem) {
        window.settingsSystem.saveAllSettings();
    }
};

window.resetSettings = function() {
    if (window.settingsSystem) {
        window.settingsSystem.resetSettings();
    }
};

window.createBackup = function() {
    if (window.settingsSystem) {
        window.settingsSystem.createBackup();
    }
};

window.clearAllData = function() {
    if (window.settingsSystem) {
        window.settingsSystem.clearAllData();
    }
};

// Initialize settings system
window.settingsSystem = new SettingsSystem();