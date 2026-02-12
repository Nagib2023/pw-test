// Perfect Wood Dashboard
class DashboardApp {
    constructor() {
        this.currentTab = 'dashboard';
        this.products = [];
        this.nextProductId = 1;
        this.customers = [];
        this.nextCustomerId = 1;
        this.suppliers = [];
        this.nextSupplierId = 1;
        this.currentCustomerId = null;
        this.currentSupplierId = null;
        this.init();
    }

    async init() {
        await this.loadProductsFromStorage();
        await this.loadCustomersFromStorage();
        await this.loadSuppliersFromStorage();
        this.bindEvents();
        this.showTab('dashboard');
        this.updateDashboardStats();
    }

    loadProductsDefault() {
        this.products = [
            { id: 1, name: 'মেহেগনি প্লেন পাল্লা ৩৯" x ৮১" ১২ সুতা পাকা', price: 5000, quantity: 10, category: 'পাল্লা' },
            { id: 2, name: 'মেহেগনি প্লেন পাল্লা ৩৭" x ৮১" ১২ সুতা পাকা', price: 4900, quantity: 10, category: 'পাল্লা' },
            { id: 3, name: 'মেহেগনি প্লেন পাল্লা ৩৬" x ৮১" ১২ সুতা পাকা', price: 4800, quantity: 10, category: 'পাল্লা' },
            { id: 4, name: 'মেহেগনি প্লেন পাল্লা ৩৩" x ৮১" ১২ সুতা পাকা', price: 4200, quantity: 10, category: 'পাল্লা' },
            { id: 5, name: 'মেহেগনি প্লেন পাল্লা ২৭" x ৮১" ১२ সুতা পাকা', price: 3800, quantity: 10, category: 'পাল্লা' },
            { id: 6, name: 'মেহেগনি চৌকাঠ ৩০" x ৮৪" ৬" - ২.৫" (বাজার সাইজ)', price: 2300, quantity: 10, category: 'চৌকাঠ' },
            { id: 7, name: 'মেহেগনি চৌকাঠ ৩৬" x ৮৪" ৬" - ২.৫" (বাজার সাইজ)', price: 2300, quantity: 10, category: 'চৌকাঠ' },
            { id: 8, name: 'মেহেগনি চৌকাঠ ৪০" x ৮৪" ৬" - ২.৫" (বাজার সাইজ)', price: 2300, quantity: 10, category: 'চৌকাঠ' },
            { id: 9, name: 'মেহেগনি চৌকাঠ ৪२" x ৮৪" ৬" - ২.৫" (বাজার সাইজ)', price: 2300, quantity: 10, category: 'চৌকাঠ' },
            { id: 10, name: 'মেহেগনি চৌকাঠ ४२" x ৮४" ११" - २.५" (बाজार साइज)', price: 7500, quantity: 10, category: 'চৌকাঠ' }
        ];
        this.nextProductId = 11;
    }

    loadCustomersDefault() {
        this.customers = [
            { id: 1, name: 'Perfect Wood Factory', phone: '०१७१६-११८५७९', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা', balance: 0 },
            { id: 2, name: 'Perfect Wood Sales', phone: '०१९२१-७९८१२९', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা', balance: 0 },
            { id: 3, name: 'Perfect Wood Office', phone: '०१९१५-७०६०७६', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা', balance: 0 }
        ];
        this.nextCustomerId = 4;
    }

    loadSuppliersDefault() {
        this.suppliers = [
            { id: 1, name: 'Perfect Wood Factory', phone: '०१७१६-११८५७९', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা', balance: 0 },
            { id: 2, name: 'Perfect Wood Sales', phone: '०१९२१-७९८१२९', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা', balance: 0 },
            { id: 3, name: 'Perfect Wood Office', phone: '०१९१५-७०६०७६', email: 'perfectwoodp@gmail.com', location: 'ওয়াशपुर गार्डेन सिटी, ভাকুর্তা, সাভার, ঢাকা', balance: 0 }
        ];
        this.nextSupplierId = 4;
    }

    bindEvents() {
        // Navigation buttons - attach directly to the buttons for better reliability
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent any default action
                const tab = button.getAttribute('data-tab');
                this.handleTabChange(tab);
            });
        });

        // Products form
        const productForm = document.getElementById('productForm');
        if (productForm) {
            productForm.addEventListener('submit', (e) => this.handleProductFormSubmit(e));
        }

        // Refresh button for products
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.renderProducts());
        }

        // Customers form
        const customerForm = document.getElementById('customerForm');
        if (customerForm) {
            customerForm.addEventListener('submit', (e) => this.handleCustomerFormSubmit(e));
        }

        // Refresh button for customers
        const refreshCustomersBtn = document.getElementById('refreshCustomersBtn');
        if (refreshCustomersBtn) {
            refreshCustomersBtn.addEventListener('click', () => this.renderCustomers());
        }

        // Customer search functionality
        const customerSearchInput = document.getElementById('customerSearch');
        if (customerSearchInput) {
            customerSearchInput.addEventListener('input', (e) => {
                this.filterCustomers(e.target.value);
            });
        }

        // Admin product form for editing
        const adminProductForm = document.getElementById('adminProductForm');
        if (adminProductForm) {
            adminProductForm.addEventListener('submit', (e) => this.handleAdminProductFormSubmit(e));
        }

        // Add Enter key navigation for customer form
        const customerPhoneInput = document.getElementById('customerPhone');
        const customerEmailInput = document.getElementById('customerEmail');
        const customerLocationInput = document.getElementById('customerLocation');

        if (customerPhoneInput) {
            customerPhoneInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (customerEmailInput) {
                        customerEmailInput.focus();
                    } else if (customerLocationInput) {
                        customerLocationInput.focus();
                    } else {
                        // If no next field, submit the form
                        const form = document.getElementById('customerForm');
                        app.handleCustomerFormSubmit({ preventDefault: () => {}, target: form });
                    }
                }
            });
        }

        if (customerEmailInput) {
            customerEmailInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (customerLocationInput) {
                        customerLocationInput.focus();
                    } else {
                        // If no next field, submit the form
                        const form = document.getElementById('customerForm');
                        app.handleCustomerFormSubmit({ preventDefault: () => {}, target: form });
                    }
                }
            });
        }

        if (customerLocationInput) {
            customerLocationInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    // Submit the form when Enter is pressed in the last field
                    const form = document.getElementById('customerForm');
                    app.handleCustomerFormSubmit({ preventDefault: () => {}, target: form });
                }
            });
        }

        // Supplier search functionality
        const supplierSearchInput = document.getElementById('supplierSearch');
        if (supplierSearchInput) {
            supplierSearchInput.addEventListener('input', (e) => {
                this.filterSuppliers(e.target.value);
            });
        }

        // Add Enter key navigation for supplier form
        const supplierPhoneInput = document.getElementById('supplierPhone');
        const supplierEmailInput = document.getElementById('supplierEmail');
        const supplierLocationInput = document.getElementById('supplierLocation');
        const supplierBalanceInput = document.getElementById('supplierBalance');

        if (supplierPhoneInput) {
            supplierPhoneInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (supplierEmailInput) {
                        supplierEmailInput.focus();
                    } else if (supplierLocationInput) {
                        supplierLocationInput.focus();
                    } else if (supplierBalanceInput) {
                        supplierBalanceInput.focus();
                    } else {
                        // If no next field, submit the form
                        const form = document.getElementById('supplierForm');
                        app.handleSupplierFormSubmit({ preventDefault: () => {}, target: form });
                    }
                }
            });
        }

        if (supplierEmailInput) {
            supplierEmailInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (supplierLocationInput) {
                        supplierLocationInput.focus();
                    } else if (supplierBalanceInput) {
                        supplierBalanceInput.focus();
                    } else {
                        // If no next field, submit the form
                        const form = document.getElementById('supplierForm');
                        app.handleSupplierFormSubmit({ preventDefault: () => {}, target: form });
                    }
                }
            });
        }

        if (supplierLocationInput) {
            supplierLocationInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (supplierBalanceInput) {
                        supplierBalanceInput.focus();
                    } else {
                        // If no next field, submit the form
                        const form = document.getElementById('supplierForm');
                        app.handleSupplierFormSubmit({ preventDefault: () => {}, target: form });
                    }
                }
            });
        }

        if (supplierBalanceInput) {
            supplierBalanceInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    // Submit the form when Enter is pressed in the last field
                    const form = document.getElementById('supplierForm');
                    app.handleSupplierFormSubmit({ preventDefault: () => {}, target: form });
                }
            });
        }

        // Suppliers form
        const supplierForm = document.getElementById('supplierForm');
        if (supplierForm) {
            supplierForm.addEventListener('submit', (e) => this.handleSupplierFormSubmit(e));
        }

        // Refresh button for suppliers
        const refreshSuppliersBtn = document.getElementById('refreshSuppliersBtn');
        if (refreshSuppliersBtn) {
            refreshSuppliersBtn.addEventListener('click', () => this.renderSuppliers());
        }

        // Supplier transaction form
        const supplierTransactionForm = document.getElementById('supplierTransactionForm');
        if (supplierTransactionForm) {
            supplierTransactionForm.addEventListener('submit', (e) => this.handleSupplierTransactionSubmit(e));
        }

        // Transaction details form
        const detailsTransactionForm = document.getElementById('detailsTransactionForm');
        if (detailsTransactionForm) {
            detailsTransactionForm.addEventListener('submit', (e) => this.handleDetailsTransactionSubmit(e));
        }

        // Mobile menu toggle
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('overlay');
        const mainContentArea = document.querySelector('.main-content-area');

        if (mobileMenuToggle) {
            mobileMenuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('active');
                mainContentArea.classList.toggle('sidebar-collapsed');
                overlay.style.display = sidebar.classList.contains('active') ? 'block' : 'none';
            });
        }

        // Close sidebar when clicking on overlay
        if (overlay) {
            overlay.addEventListener('click', () => {
                sidebar.classList.remove('active');
                mainContentArea.classList.remove('sidebar-collapsed');
                overlay.style.display = 'none';
            });
        }

        // Add event listener for window resize to handle responsive sidebar
        window.addEventListener('resize', () => {
            if (window.innerWidth > 992) {
                sidebar.classList.remove('active');
                mainContentArea.classList.remove('sidebar-collapsed');
                overlay.style.display = 'none';
            }
        });

        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('dark-theme');
            });
        }
    }

    handleTabChange(tabName) {
        // Update active nav button
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Show tab content
        this.showTab(tabName);

        // Update page title
        this.updatePageTitle(tabName);

        // Render data if switching to specific tabs
        if (tabName === 'dashboard') {
            this.updateDashboardStats();
        } else if (tabName === 'products') {
            this.renderProducts();
        } else if (tabName === 'customers') {
            this.renderCustomers();
        } else if (tabName === 'suppliers') {
            this.renderSuppliers();
        } else if (tabName === 'administration') {
            this.populateAdminProductSelect();
        } else if (tabName === 'reports') {
            this.initReportsTab();
        }
        
        // Close mobile sidebar when switching tabs on mobile
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('overlay');
        const mainContentArea = document.querySelector('.main-content-area');
        
        if (window.innerWidth <= 992) {
            sidebar.classList.remove('active');
            mainContentArea.classList.remove('sidebar-collapsed');
            overlay.style.display = 'none';
        }
    }

    updatePageTitle(tabName) {
        const titleElement = document.getElementById('current-page-title');
        if (titleElement) {
            switch(tabName) {
                case 'dashboard':
                    titleElement.textContent = 'Dashboard';
                    break;
                case 'products':
                    titleElement.textContent = 'Products';
                    break;
                case 'customers':
                    titleElement.textContent = 'Customers';
                    break;
                case 'suppliers':
                    titleElement.textContent = 'Suppliers';
                    break;
                case 'administration':
                    titleElement.textContent = 'Administration';
                    break;
                case 'reports':
                    titleElement.textContent = 'Reports';
                    break;
                case 'customer-details':
                    titleElement.textContent = 'Customer Details';
                    break;
                default:
                    titleElement.textContent = tabName.charAt(0).toUpperCase() + tabName.slice(1);
            }
        }
    }

    showTab(tabName) {
        // Hide all tab contents
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(content => {
            content.classList.remove('active');
        });

        // Show selected tab content
        const selectedTab = document.getElementById(`${tabName}-content`);
        if (selectedTab) {
            selectedTab.classList.add('active');
        }

        this.currentTab = tabName;
    }

    // Products Management
    loadProductsFromStorage() {
        const stored = localStorage.getItem('perfectWoodProducts');
        const storedNextId = localStorage.getItem('nextProductId');

        if (stored) {
            this.products = JSON.parse(stored);
        } else {
            // Sample products - Perfect Wood Price List (Bangladesh)
            this.products = [
                { id: 1, name: 'মেহেগনি প্লেন পাল্লা ৩৯" x ৮১" ১২ সুতা পাকা', price: 5000, quantity: 10, category: 'পাল্লা' },
                { id: 2, name: 'মেহেগনি প্লেন পাল্লা ৩৭" x ৮১" ১২ সুতা পাকা', price: 4900, quantity: 10, category: 'পাল্লা' },
                { id: 3, name: 'মেহেগনি প্লেন পাল্লা ৩৬" x ৮১" ১২ সুতা পাকা', price: 4800, quantity: 10, category: 'পাল্লা' },
                { id: 4, name: 'মেহেগনি প্লেন পাল্লা ৩৩" x ৮১" ১২ সুতা পাকা', price: 4200, quantity: 10, category: 'পাল্লা' },
                { id: 5, name: 'মেহেগনি প্লেন পাল্লা ২৭" x ৮১" ১২ সুতা পাকা', price: 3800, quantity: 10, category: 'পাল্লা' },
                { id: 6, name: 'মেহেগনি চৌকাঠ ৩০" x ৮৪" ৬" - ২.৫" (বাজার সাইজ)', price: 2300, quantity: 10, category: 'চৌকাঠ' },
                { id: 7, name: 'মেহেগনি চৌকাঠ ৩৬" x ৮৪" ৬" - ২.৫" (বাজার সাইজ)', price: 2300, quantity: 10, category: 'চৌকাঠ' },
                { id: 8, name: 'মেহেগনি চৌকাঠ ৪০" x ৮৪" ৬" - ২.৫" (বাজার সাইজ)', price: 2300, quantity: 10, category: 'চৌকাঠ' },
                { id: 9, name: 'মেহেগনি চৌকাঠ ৪২" x ৮৪" ৬" - ২.৫" (বাজার সাইজ)', price: 2300, quantity: 10, category: 'চৌকাঠ' },
                { id: 10, name: 'মেহেগনি চৌকাঠ ৪২" x ৮৪" ১১" - ২.৫" (বাজার সাইজ)', price: 7500, quantity: 10, category: 'চৌকাঠ' }
            ];
            this.nextProductId = 11;
            this.saveProductsToStorage();
        }

        if (storedNextId) {
            this.nextProductId = parseInt(storedNextId);
        }
    }

    saveProductsToStorage() {
        localStorage.setItem('perfectWoodProducts', JSON.stringify(this.products));
        localStorage.setItem('nextProductId', this.nextProductId.toString());
    }

    async handleProductFormSubmit(e) {
        e.preventDefault();

        const name = document.getElementById('productName').value.trim();
        const price = parseFloat(document.getElementById('productPrice').value);
        const quantity = parseInt(document.getElementById('productQuantity').value);
        const category = document.getElementById('productCategory').value;
        
        // Check if we're editing an existing product
        const form = document.getElementById('productForm');
        const editingId = form.dataset.editingId;

        if (name && price >= 0 && quantity >= 0 && category) {
            if (editingId) {
                // Editing existing product
                const productId = parseInt(editingId);
                const productIndex = this.products.findIndex(p => p.id === productId);
                
                if (productIndex !== -1) {
                    this.products[productIndex] = {
                        id: productId,
                        name,
                        price,
                        quantity,
                        category
                    };
                }
                
                // Clear the editing state
                delete form.dataset.editingId;
            } else {
                // Adding new product
                const newProduct = {
                    id: this.nextProductId++,
                    name,
                    price,
                    quantity,
                    category
                };

                this.products.push(newProduct);
            }

            await this.saveProductsToStorage();

            // Reset form
            document.getElementById('productForm').reset();
            // Clear the editing state if it exists
            delete form.dataset.editingId;
            this.renderProducts();
            this.updateDashboardStats();
        }
    }

    renderProducts() {
        const tbody = document.getElementById('productsTableBody');
        const emptyState = document.getElementById('emptyProductsState');

        if (!tbody) return;

        if (this.products.length === 0) {
            tbody.innerHTML = '';
            emptyState.classList.add('show');
            return;
        }

        emptyState.classList.remove('show');
        tbody.innerHTML = '';

        this.products.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="product-name">${this.escapeHtml(product.name)}</td>
                <td class="product-price">৳ ${product.price.toLocaleString('en-US')}</td>
                <td class="product-quantity">${product.quantity}</td>
                <td><span class="product-category">${this.escapeHtml(product.category)}</span></td>
            `;
            tbody.appendChild(row);
        });
    }

    editProduct(id) {
        const product = this.products.find(p => p.id === id);
        if (product) {
            document.getElementById('productName').value = product.name;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productQuantity').value = product.quantity;
            document.getElementById('productCategory').value = product.category;

            // Store the ID of the product being edited
            document.getElementById('productForm').dataset.editingId = id;

            // Focus on form
            document.getElementById('productName').focus();
        }
    }

    async deleteProduct(id) {
        if (confirm('Are you sure you want to delete this product?')) {
            this.products = this.products.filter(p => p.id !== id);
            await this.saveProductsToStorage();
            this.renderProducts();
            this.updateDashboardStats();
        }
    }

    // ==================== Customers Management ====================
    loadCustomersFromStorage() {
        const stored = localStorage.getItem('perfectWoodCustomers');
        const storedNextId = localStorage.getItem('nextCustomerId');

        if (stored) {
            this.customers = JSON.parse(stored);
            // Ensure all customers have a balance property for backward compatibility
            this.customers = this.customers.map(customer => ({
                ...customer,
                balance: customer.balance !== undefined ? customer.balance : 0
            }));
        } else {
            // Sample customers - Perfect Wood Contact Information
            this.customers = [
                { id: 1, name: 'Perfect Wood Factory', phone: '০১৭১৬-১১৮৫৭৯', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা' },
                { id: 2, name: 'Perfect Wood Sales', phone: '০১৯২১-৭৯৮১২৯', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা' },
                { id: 3, name: 'Perfect Wood Office', phone: '০১৯১৫-৭০৬০৭৬', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা' }
            ];
            this.nextCustomerId = 4;
            this.saveCustomersToStorage();
        }

        if (storedNextId) {
            this.nextCustomerId = parseInt(storedNextId);
        }
    }

    saveCustomersToStorage() {
        // Ensure all customers have a balance property before saving
        const customersWithBalance = this.customers.map(customer => ({
            ...customer,
            balance: customer.balance !== undefined ? customer.balance : 0
        }));
        localStorage.setItem('perfectWoodCustomers', JSON.stringify(customersWithBalance));
        localStorage.setItem('nextCustomerId', this.nextCustomerId.toString());
    }

    handleCustomerFormSubmit(e) {
        e.preventDefault();

        const name = document.getElementById('customerName').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const email = document.getElementById('customerEmail').value.trim();
        const location = document.getElementById('customerLocation').value.trim();

        // Check if we're editing an existing customer
        const form = document.getElementById('customerForm');
        const editingId = form.dataset.editingId;

        if (name && phone) {  // Removed email requirement
            if (editingId) {
                // Editing existing customer
                const customerId = parseInt(editingId);
                const customerIndex = this.customers.findIndex(c => c.id === customerId);

                if (customerIndex !== -1) {
                    this.customers[customerIndex] = {
                        id: customerId,
                        name,
                        phone,
                        email,  // Still save email if provided
                        location
                    };
                }

                // Clear the editing state
                delete form.dataset.editingId;
            } else {
                // Adding new customer
                const newCustomer = {
                    id: this.nextCustomerId++,
                    name,
                    phone,
                    email,  // Still save email if provided
                    location
                };

                this.customers.push(newCustomer);
            }

            this.saveCustomersToStorage();

            // Reset form
            document.getElementById('customerForm').reset();
            // Clear the editing state if it exists
            delete form.dataset.editingId;
            this.renderCustomers();
            this.updateDashboardStats();
        }
    }

    renderCustomers() {
        const tbody = document.getElementById('customersTableBody');
        const emptyState = document.getElementById('emptyCustomersState');
        const searchInput = document.getElementById('customerSearch');

        if (!tbody) return;

        if (this.customers.length === 0) {
            tbody.innerHTML = '';
            emptyState.classList.add('show');
            return;
        }

        emptyState.classList.remove('show');
        tbody.innerHTML = '';

        this.customers.forEach(customer => {
            // Calculate due balance from transactions
            const storageKey = `transactions_customer_${customer.id}`;
            const stored = localStorage.getItem(storageKey);
            const transactions = stored ? JSON.parse(stored) : [];
            
            let totalPurchases = 0;
            let totalPayments = 0;
            
            transactions.forEach(t => {
                totalPurchases += t.total;
                totalPayments += t.payment;
            });
            
            const dueBalance = totalPurchases - totalPayments + (customer.balance !== undefined ? customer.balance : 0);
            const balanceClass = dueBalance < 0 ? 'negative' : '';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><span class="customer-name clickable" onclick="app.viewCustomerDetails(${customer.id})">${this.escapeHtml(customer.name)}</span></td>
                <td class="customer-phone">${this.escapeHtml(customer.phone)}</td>
                <td class="customer-location">${this.escapeHtml(customer.location)}</td>
                <td class="customer-balance ${balanceClass}">৳ ${Math.abs(dueBalance).toLocaleString('en-US')}</td>
                <td>
                    <div class="customer-actions">
                        <button class="btn-customer-action btn-edit-customer" onclick="app.editCustomer(${customer.id})" title="Edit">
                            ✎
                        </button>
                        <button class="btn-customer-action btn-delete-customer" onclick="app.deleteCustomer(${customer.id})" title="Delete">
                            🗑
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
        
        // Clear the search input when refreshing
        if (searchInput) {
            searchInput.value = '';
        }
    }

    editCustomer(id) {
        const customer = this.customers.find(c => c.id === id);
        if (customer) {
            document.getElementById('customerName').value = customer.name;
            document.getElementById('customerPhone').value = customer.phone;
            document.getElementById('customerEmail').value = customer.email;
            document.getElementById('customerLocation').value = customer.location;

            // Store the ID of the customer being edited
            document.getElementById('customerForm').dataset.editingId = id;

            // Focus on form
            document.getElementById('customerName').focus();
        }
    }

    deleteCustomer(id) {
        if (confirm('Are you sure you want to delete this customer?')) {
            this.customers = this.customers.filter(c => c.id !== id);
            this.saveCustomersToStorage();
            this.renderCustomers();
            this.updateDashboardStats();
        }
    }

    filterCustomers(searchTerm) {
        const tbody = document.getElementById('customersTableBody');
        const emptyState = document.getElementById('emptyCustomersState');

        if (!tbody) return;

        // Filter customers based on search term
        const filteredCustomers = this.customers.filter(customer => {
            const lowerSearchTerm = searchTerm.toLowerCase();
            return (
                customer.name.toLowerCase().includes(lowerSearchTerm) ||
                customer.phone.includes(searchTerm) ||
                customer.email.toLowerCase().includes(lowerSearchTerm) ||
                customer.location.toLowerCase().includes(lowerSearchTerm)
            );
        });

        if (filteredCustomers.length === 0) {
            tbody.innerHTML = '';
            emptyState.classList.add('show');
            return;
        }

        emptyState.classList.remove('show');
        tbody.innerHTML = '';

        filteredCustomers.forEach(customer => {
            // Calculate due balance from transactions
            const storageKey = `transactions_customer_${customer.id}`;
            const stored = localStorage.getItem(storageKey);
            const transactions = stored ? JSON.parse(stored) : [];
            
            let totalPurchases = 0;
            let totalPayments = 0;
            
            transactions.forEach(t => {
                totalPurchases += t.total;
                totalPayments += t.payment;
            });
            
            const dueBalance = totalPurchases - totalPayments + (customer.balance !== undefined ? customer.balance : 0);
            const balanceClass = dueBalance < 0 ? 'negative' : '';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><span class="customer-name clickable" onclick="app.viewCustomerDetails(${customer.id})">${this.escapeHtml(customer.name)}</span></td>
                <td class="customer-phone">${this.escapeHtml(customer.phone)}</td>
                <td class="customer-location">${this.escapeHtml(customer.location)}</td>
                <td class="customer-balance ${balanceClass}">৳ ${Math.abs(dueBalance).toLocaleString('en-US')}</td>
                <td>
                    <div class="customer-actions">
                        <button class="btn-customer-action btn-edit-customer" onclick="app.editCustomer(${customer.id})" title="Edit">
                            ✎
                        </button>
                        <button class="btn-customer-action btn-delete-customer" onclick="app.deleteCustomer(${customer.id})" title="Delete">
                            🗑
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // ==================== Suppliers Management ====================
    loadSuppliersFromStorage() {
        // Always load default suppliers to ensure they're available
        this.suppliers = [
            { id: 1, name: 'Perfect Wood Factory', phone: '০১৭১৬-১১৮৫৭৯', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা', balance: 0 },
            { id: 2, name: 'Perfect Wood Sales', phone: '০১৯২১-৭৯৮১২৯', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা', balance: 0 },
            { id: 3, name: 'Perfect Wood Office', phone: '০১৯১৫-৭০৬০৭৬', email: 'perfectwoodp@gmail.com', location: 'ওয়াশপুর গার্ডেন সিটি, ভাকুর্তা, সাভার, ঢাকা', balance: 0 }
        ];
        this.nextSupplierId = 4;
        this.saveSuppliersToStorage();
    }

    saveSuppliersToStorage() {
        localStorage.setItem('perfectWoodSuppliers', JSON.stringify(this.suppliers));
        localStorage.setItem('nextSupplierId', this.nextSupplierId.toString());
    }

    handleSupplierFormSubmit(e) {
        e.preventDefault();

        const name = document.getElementById('supplierName').value.trim();
        const phone = document.getElementById('supplierPhone').value.trim();
        const email = document.getElementById('supplierEmail').value.trim();
        const location = document.getElementById('supplierLocation').value.trim();
        const balance = parseFloat(document.getElementById('supplierBalance').value) || 0;

        // Check if we're editing an existing supplier
        const form = document.getElementById('supplierForm');
        const editingId = form.dataset.editingId;

        if (name && phone) {  // Removed email requirement
            if (editingId) {
                // Editing existing supplier
                const supplierId = parseInt(editingId);
                const supplierIndex = this.suppliers.findIndex(s => s.id === supplierId);

                if (supplierIndex !== -1) {
                    this.suppliers[supplierIndex] = {
                        id: supplierId,
                        name,
                        phone,
                        email,  // Still save email if provided
                        location,
                        balance
                    };
                }

                // Clear the editing state
                delete form.dataset.editingId;
            } else {
                // Adding new supplier
                const newSupplier = {
                    id: this.nextSupplierId++,
                    name,
                    phone,
                    email,  // Still save email if provided
                    location,
                    balance
                };

                this.suppliers.push(newSupplier);
            }

            this.saveSuppliersToStorage();

            // Reset form
            document.getElementById('supplierForm').reset();
            // Clear the editing state if it exists
            delete form.dataset.editingId;
            this.renderSuppliers();
            this.updateDashboardStats();
        }
    }

    renderSuppliers() {
        const tbody = document.getElementById('suppliersTableBody');
        const emptyState = document.getElementById('emptySuppliersState');
        const searchInput = document.getElementById('supplierSearch');

        if (!tbody) return;

        if (this.suppliers.length === 0) {
            tbody.innerHTML = '';
            emptyState.classList.add('show');
            return;
        }

        emptyState.classList.remove('show');
        tbody.innerHTML = '';

        this.suppliers.forEach(supplier => {
            // Calculate due balance from transactions
            const storageKey = `transactions_supplier_${supplier.id}`;
            const stored = localStorage.getItem(storageKey);
            const transactions = stored ? JSON.parse(stored) : [];
            
            let totalPurchases = 0;
            let totalPayments = 0;
            
            transactions.forEach(t => {
                totalPurchases += t.total;
                totalPayments += t.payment;
            });
            
            const dueBalance = totalPurchases - totalPayments + (supplier.balance !== undefined ? supplier.balance : 0);
            const balanceClass = dueBalance < 0 ? 'negative' : '';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><span class="customer-name clickable" onclick="app.viewSupplierDetails(${supplier.id})">${this.escapeHtml(supplier.name)}</span></td>
                <td class="customer-phone">${this.escapeHtml(supplier.phone)}</td>
                <td class="customer-location">${this.escapeHtml(supplier.location)}</td>
                <td class="customer-balance ${balanceClass}">৳ ${Math.abs(dueBalance).toLocaleString('en-US')}</td>
                <td>
                    <div class="customer-actions">
                        <button class="btn-customer-action btn-edit-customer" onclick="app.editSupplier(${supplier.id})" title="Edit">
                            ✎
                        </button>
                        <button class="btn-customer-action btn-delete-customer" onclick="app.deleteSupplier(${supplier.id})" title="Delete">
                            🗑
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
        
        // Clear the search input when refreshing
        if (searchInput) {
            searchInput.value = '';
        }
    }

    editSupplier(id) {
        const supplier = this.suppliers.find(s => s.id === id);
        if (supplier) {
            document.getElementById('supplierName').value = supplier.name;
            document.getElementById('supplierPhone').value = supplier.phone;
            document.getElementById('supplierEmail').value = supplier.email;
            document.getElementById('supplierLocation').value = supplier.location;
            document.getElementById('supplierBalance').value = supplier.balance;

            // Store the ID of the supplier being edited
            document.getElementById('supplierForm').dataset.editingId = id;

            // Focus on form
            document.getElementById('supplierName').focus();
        }
    }

    deleteSupplier(id) {
        if (confirm('Are you sure you want to delete this supplier?')) {
            this.suppliers = this.suppliers.filter(s => s.id !== id);
            this.saveSuppliersToStorage();
            this.renderSuppliers();
            this.updateDashboardStats();
        }
    }

    filterSuppliers(searchTerm) {
        const tbody = document.getElementById('suppliersTableBody');
        const emptyState = document.getElementById('emptySuppliersState');

        if (!tbody) return;

        // Filter suppliers based on search term
        const filteredSuppliers = this.suppliers.filter(supplier => {
            const lowerSearchTerm = searchTerm.toLowerCase();
            return (
                supplier.name.toLowerCase().includes(lowerSearchTerm) ||
                supplier.phone.includes(searchTerm) ||
                supplier.email.toLowerCase().includes(lowerSearchTerm) ||
                supplier.location.toLowerCase().includes(lowerSearchTerm)
            );
        });

        if (filteredSuppliers.length === 0) {
            tbody.innerHTML = '';
            emptyState.classList.add('show');
            return;
        }

        emptyState.classList.remove('show');
        tbody.innerHTML = '';

        filteredSuppliers.forEach(supplier => {
            // Calculate due balance from transactions
            const storageKey = `transactions_supplier_${supplier.id}`;
            const stored = localStorage.getItem(storageKey);
            const transactions = stored ? JSON.parse(stored) : [];
            
            let totalPurchases = 0;
            let totalPayments = 0;
            
            transactions.forEach(t => {
                totalPurchases += t.total;
                totalPayments += t.payment;
            });
            
            const dueBalance = totalPurchases - totalPayments + (supplier.balance !== undefined ? supplier.balance : 0);
            const balanceClass = dueBalance < 0 ? 'negative' : '';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><span class="customer-name clickable" onclick="app.viewSupplierDetails(${supplier.id})">${this.escapeHtml(supplier.name)}</span></td>
                <td class="customer-phone">${this.escapeHtml(supplier.phone)}</td>
                <td class="customer-location">${this.escapeHtml(supplier.location)}</td>
                <td class="customer-balance ${balanceClass}">৳ ${Math.abs(dueBalance).toLocaleString('en-US')}</td>
                <td>
                    <div class="customer-actions">
                        <button class="btn-customer-action btn-edit-customer" onclick="app.editSupplier(${supplier.id})" title="Edit">
                            ✎
                        </button>
                        <button class="btn-customer-action btn-delete-customer" onclick="app.deleteSupplier(${supplier.id})" title="Delete">
                            🗑
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ==================== Dashboard Stats ====================
    updateDashboardStats() {
        // Set current month in the month selector if not already set
        const monthInput = document.getElementById('dashboardMonth');
        if (monthInput && !monthInput.value) {
            const now = new Date();
            monthInput.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        }

        // Get selected month
        const selectedMonth = monthInput ? monthInput.value : null;
        const [year, month] = selectedMonth ? selectedMonth.split('-').map(Number) : [null, null];

        // Calculate monthly stats
        let monthlySales = 0;
        let monthlyPurchases = 0;
        let monthlyPayments = 0;
        let customerDues = [];
        let supplierDues = [];

        // Calculate monthly sales and customer dues
        this.customers.forEach(customer => {
            const storageKey = `transactions_customer_${customer.id}`;
            const stored = localStorage.getItem(storageKey);
            let customerTotal = 0;
            let customerPaid = 0;

            if (stored) {
                const transactions = JSON.parse(stored);
                transactions.forEach(t => {
                    const tDate = new Date(t.date);
                    const tMonth = tDate.getMonth() + 1;
                    const tYear = tDate.getFullYear();

                    // Calculate total dues (all time)
                    customerTotal += t.total || 0;
                    customerPaid += t.payment || 0;

                    // Monthly calculations
                    if (year && month && tYear === year && tMonth === month) {
                        monthlySales += t.total || 0;
                        monthlyPayments += t.payment || 0;
                    }
                });
            }

            const due = customerTotal - customerPaid;
            if (due !== 0) {
                customerDues.push({ name: customer.name, due: due });
            }
        });

        // Calculate monthly purchases and supplier dues
        this.suppliers.forEach(supplier => {
            const storageKey = `transactions_supplier_${supplier.id}`;
            const stored = localStorage.getItem(storageKey);
            let supplierTotal = 0;
            let supplierPaid = 0;

            if (stored) {
                const transactions = JSON.parse(stored);
                transactions.forEach(t => {
                    const tDate = new Date(t.date);
                    const tMonth = tDate.getMonth() + 1;
                    const tYear = tDate.getFullYear();

                    // Calculate total dues (all time)
                    supplierTotal += t.total || 0;
                    supplierPaid += t.payment || 0;

                    // Monthly calculations
                    if (year && month && tYear === year && tMonth === month) {
                        monthlyPurchases += t.total || 0;
                    }
                });
            }

            const due = supplierTotal - supplierPaid;
            if (due !== 0) {
                supplierDues.push({ name: supplier.name, due: due });
            }
        });

        // Calculate monthly profit
        const monthlyProfit = monthlySales - monthlyPurchases;

        // Update dashboard stats
        const monthlySalesEl = document.getElementById('monthlySales');
        const monthlyPurchasesEl = document.getElementById('monthlyPurchases');
        const monthlyProfitEl = document.getElementById('monthlyProfit');
        const monthlyPaymentsEl = document.getElementById('monthlyPayments');

        if (monthlySalesEl) monthlySalesEl.textContent = `৳ ${monthlySales.toLocaleString('en-US')}`;
        if (monthlyPurchasesEl) monthlyPurchasesEl.textContent = `৳ ${monthlyPurchases.toLocaleString('en-US')}`;
        if (monthlyProfitEl) {
            monthlyProfitEl.textContent = `৳ ${monthlyProfit.toLocaleString('en-US')}`;
            monthlyProfitEl.parentElement.classList.remove('profit-card', 'loss-card');
            monthlyProfitEl.parentElement.classList.add(monthlyProfit >= 0 ? 'profit-card' : 'loss-card');
        }
        if (monthlyPaymentsEl) monthlyPaymentsEl.textContent = `৳ ${monthlyPayments.toLocaleString('en-US')}`;

        // Update customer due list
        const customerDueList = document.getElementById('customerDueList');
        if (customerDueList) {
            customerDueList.innerHTML = '';
            if (customerDues.length === 0) {
                customerDueList.innerHTML = '<p class="no-data">No dues this month</p>';
            } else {
                customerDues.forEach(c => {
                    const item = document.createElement('div');
                    item.className = 'balance-item';
                    item.innerHTML = `
                        <span class="customer-name">${this.escapeHtml(c.name)}</span>
                        <span class="balance-amount ${c.due < 0 ? 'negative' : ''}">৳ ${Math.abs(c.due).toLocaleString('en-US')}</span>
                    `;
                    customerDueList.appendChild(item);
                });
            }
        }

        // Update supplier due list
        const supplierDueList = document.getElementById('supplierDueList');
        if (supplierDueList) {
            supplierDueList.innerHTML = '';
            if (supplierDues.length === 0) {
                supplierDueList.innerHTML = '<p class="no-data">No dues this month</p>';
            } else {
                supplierDues.forEach(s => {
                    const item = document.createElement('div');
                    item.className = 'balance-item';
                    item.innerHTML = `
                        <span class="supplier-name">${this.escapeHtml(s.name)}</span>
                        <span class="balance-amount ${s.due < 0 ? 'negative' : ''}">৳ ${Math.abs(s.due).toLocaleString('en-US')}</span>
                    `;
                    supplierDueList.appendChild(item);
                });
            }
        }
    }

    updateDashboardBalances() {
        // This function is now integrated into updateDashboardStats
        // Keeping for backward compatibility
    }


    // ==================== Customer Details Management ====================
    viewCustomerDetails(customerId) {
        try {
            this.currentCustomerId = parseInt(customerId, 10);

            const customer = this.customers.find(c => c.id === this.currentCustomerId);

            if (!customer) {
                alert('Customer not found');
                return;
            }

            // Set customer info
            document.getElementById('detailsCustomerName').textContent = customer.name;
            document.getElementById('detailsCustomerPhone').textContent = customer.phone;
            document.getElementById('detailsCustomerEmail').textContent = customer.email;
            document.getElementById('detailsCustomerLocation').textContent = customer.location;

            // Set today's date as default
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('detailsTransactionDate').value = today;

            // Populate product dropdown
            this.populateDetailsProductDropdown();

            // Load transactions
            this.loadCustomerTransactions();

            // Show customer details tab
            this.handleTabChange('customer-details');
        } catch (error) {
            console.error('Error in viewCustomerDetails:', error);
            alert('Error loading customer details: ' + error.message);
        }
    }

    populateDetailsProductDropdown() {
        const datalist = document.getElementById('customerProductOptions');
        datalist.innerHTML = '';

        this.products.forEach(product => {
            const option = document.createElement('option');
            option.value = `${product.name} (৳ ${product.price})`;
            option.dataset.id = product.id;  // Store the product ID as a data attribute
            datalist.appendChild(option);
        });
        
        // Add event listener to handle product selection
        const productInput = document.getElementById('detailsTransactionProduct');
        if (productInput) {
            productInput.addEventListener('change', (e) => {
                this.handleProductSelection(e.target.value, 'customer');
            });
        }
    }
    
    // Helper function to get product by name and price string
    getProductByNameAndPrice(productText) {
        // Extract name and price from format "ProductName (৳ Price)"
        const regex = /^(.*?) \(৳ ([\d,]+(?:\.\d+)?)\)$/;
        const match = productText.match(regex);
        
        if (!match) return null;
        
        const name = match[1];
        const priceStr = match[2].replace(/,/g, ''); // Remove commas if present
        const price = parseFloat(priceStr);
        
        // Find product by exact name and price match
        return this.products.find(p => p.name === name && p.price === price);
    }
    
    // Helper function to get product by ID (for more reliable selection)
    getProductById(productId) {
        return this.products.find(p => p.id === productId);
    }
    
    // Handle product selection from datalist
    handleProductSelection(productText, formType) {
        // Find the matching product in the datalist options
        let datalistId;
        let hiddenFieldId;
        
        if (formType === 'customer') {
            datalistId = 'customerProductOptions';
            hiddenFieldId = 'detailsSelectedProductId';
        } else if (formType === 'supplier') {
            datalistId = 'productOptions';
            hiddenFieldId = 'supplierSelectedProductId';
        }
        
        const datalist = document.getElementById(datalistId);
        if (datalist) {
            const options = Array.from(datalist.options);
            const matchingOption = options.find(option => option.value === productText);
            
            if (matchingOption && matchingOption.dataset.id) {
                // Set the hidden field with the product ID
                const hiddenField = document.getElementById(hiddenFieldId);
                if (hiddenField) {
                    hiddenField.value = matchingOption.dataset.id;
                }
            }
        }
    }

    handleDetailsTransactionSubmit(e) {
        e.preventDefault();

        const date = document.getElementById('detailsTransactionDate').value;
        const selectedProductId = document.getElementById('detailsSelectedProductId').value;
        const productInput = document.getElementById('detailsTransactionProduct').value;
        const quantityStr = document.getElementById('detailsTransactionQuantity').value;
        const quantity = parseInt(quantityStr);
        const payment = parseFloat(document.getElementById('detailsTransactionPayment').value) || 0;

        if (!date || !productInput || !quantityStr || isNaN(quantity) || quantity <= 0) {
            alert('Please fill in all required fields');
            return;
        }

        let product;
        // Try to get product by ID first (more reliable)
        if (selectedProductId) {
            product = this.getProductById(parseInt(selectedProductId));
        }
        
        // If product not found by ID, fallback to name and price
        if (!product) {
            product = this.getProductByNameAndPrice(productInput);
        }
        
        if (!product) {
            alert('Product not found');
            return;
        }

        const storageKey = `transactions_customer_${this.currentCustomerId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        // Create or update transaction with the selected product
        let transaction = transactions.find(t => t.date === date && !t.completed);

        if (!transaction) {
            // Create new transaction for this date
            transaction = {
                id: Date.now(),
                date,
                products: [],
                total: 0,
                payment: 0,
                completed: false  // Flag to indicate if payment is finalized
            };
            transactions.push(transaction);
        }

        // Add product to the transaction
        const existingProductIndex = transaction.products.findIndex(p => p.productId === product.id);
        if (existingProductIndex !== -1) {
            // Update quantity if product already exists in this transaction
            transaction.products[existingProductIndex].quantity += quantity;
            transaction.products[existingProductIndex].total = transaction.products[existingProductIndex].unitPrice * transaction.products[existingProductIndex].quantity;
        } else {
            // Add new product to the transaction
            transaction.products.push({
                productId: product.id,
                productName: product.name,
                unitPrice: product.price,
                quantity,
                total: product.price * quantity
            });
        }

        // Update the total for the transaction
        transaction.total = transaction.products.reduce((sum, p) => sum + p.total, 0);
        transaction.payment += payment; // Add payment to the transaction

        localStorage.setItem(storageKey, JSON.stringify(transactions));

        // Update product quantity - reduce stock for the sold product
        const productIndex = this.products.findIndex(p => p.id === product.id);
        if (productIndex !== -1) {
            this.products[productIndex].quantity -= quantity;
            this.saveProductsToStorage();
        }

        // Reset only the product selection and quantity, keep the date
        document.getElementById('detailsTransactionProduct').value = '';
        document.getElementById('detailsSelectedProductId').value = ''; // Clear the hidden field
        document.getElementById('detailsTransactionQuantity').value = '';
        document.getElementById('detailsTransactionPayment').value = '0';

        // Show notification about ongoing transaction
        const ongoingTransaction = transactions.find(t => t.date === date && !t.completed);
        if (ongoingTransaction && ongoingTransaction.products.length > 0) {
            const productNames = ongoingTransaction.products.map(p => p.productName).join(', ');
            }

        // Reload transactions
        this.loadCustomerTransactions();
    }
    
    // Temporary function to handle adding to cart (will be called from HTML)
    handleDetailsTransactionSubmitTemp() {
        // This function will be called when "Add to Cart" button is clicked
        const selectedProductId = document.getElementById('detailsSelectedProductId').value;
        const productInput = document.getElementById('detailsTransactionProduct').value;
        const quantityStr = document.getElementById('detailsTransactionQuantity').value;
        const quantity = parseInt(quantityStr);

        if (!productInput || !quantityStr || isNaN(quantity) || quantity <= 0) {
            alert('Please select a product and enter a valid quantity');
            return;
        }

        let product;
        // Try to get product by ID first (more reliable)
        if (selectedProductId) {
            product = this.getProductById(parseInt(selectedProductId));
        }
        
        // If product not found by ID, fallback to name and price
        if (!product) {
            product = this.getProductByNameAndPrice(productInput);
        }
        
        if (!product) {
            alert('Product not found');
            return;
        }

        // Add product to temporary cart
        this.addToCart(product, quantity);
        
        // Reset only the product selection and quantity, keep the date
        document.getElementById('detailsTransactionProduct').value = '';
        document.getElementById('detailsSelectedProductId').value = ''; // Clear the hidden field
        document.getElementById('detailsTransactionQuantity').value = '';
    }
    
    // Add product to temporary cart
    addToCart(product, quantity) {
        // Get existing cart from session storage
        let cart = JSON.parse(sessionStorage.getItem('tempCart') || '[]');
        
        // Check if product already exists in cart
        const existingItemIndex = cart.findIndex(item => item.productId === product.id);
        
        if (existingItemIndex !== -1) {
            // Update quantity if product already exists
            cart[existingItemIndex].quantity += quantity;
            cart[existingItemIndex].total = cart[existingItemIndex].unitPrice * cart[existingItemIndex].quantity;
        } else {
            // Add new product to cart
            cart.push({
                productId: product.id,
                productName: product.name,
                unitPrice: product.price,
                quantity: quantity,
                total: product.price * quantity
            });
        }
        
        // Save updated cart to session storage
        sessionStorage.setItem('tempCart', JSON.stringify(cart));
        
        // Update the cart display
        this.updateCartDisplay();
    }
    
    // Update the cart display
    updateCartDisplay() {
        const cart = JSON.parse(sessionStorage.getItem('tempCart') || '[]');
        const cartContainer = document.getElementById('cartItemsContainer');

        if (!cartContainer) return;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p class="empty-cart-message">No items in cart</p>';
            document.getElementById('totalAmountDisplay').textContent = '৳ 0';
            document.getElementById('finalTotalAmountDisplay').textContent = '৳ 0';
            return;
        }

        let cartHTML = '<table class="cart-table"><thead><tr><th>Product</th><th>Qty</th><th>Unit Price</th><th>Total</th><th>Action</th></tr></thead><tbody>';

        let totalAmount = 0;

        cart.forEach((item, index) => {
            cartHTML += `
                <tr>
                    <td>${this.escapeHtml(item.productName)}</td>
                    <td>${item.quantity}</td>
                    <td>৳ ${item.unitPrice.toLocaleString('en-US')}</td>
                    <td>৳ ${item.total.toLocaleString('en-US')}</td>
                    <td>
                        <button class="btn-remove-from-cart" onclick="app.removeFromCart(${index})">Remove</button>
                    </td>
                </tr>
            `;
            totalAmount += item.total;
        });

        cartHTML += '</tbody></table>';
        cartContainer.innerHTML = cartHTML;
        document.getElementById('totalAmountDisplay').textContent = `৳ ${totalAmount.toLocaleString('en-US')}`;
        document.getElementById('finalTotalAmountDisplay').textContent = `৳ ${totalAmount.toLocaleString('en-US')}`;
    }
    
    // Remove item from cart
    removeFromCart(index) {
        let cart = JSON.parse(sessionStorage.getItem('tempCart') || '[]');
        cart.splice(index, 1);
        sessionStorage.setItem('tempCart', JSON.stringify(cart));
        this.updateCartDisplay();
    }
    
    // Process the final transaction
    processFinalTransaction() {
        const date = document.getElementById('detailsTransactionDate').value;
        const payment = parseFloat(document.getElementById('finalTransactionPayment').value) || 0;
        const cart = JSON.parse(sessionStorage.getItem('tempCart') || '[]');

        if (!date) {
            alert('Please select a date');
            return;
        }

        if (cart.length === 0) {
            alert('Please add at least one product to the cart');
            return;
        }

        const storageKey = `transactions_customer_${this.currentCustomerId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        // Create new transaction with all cart items
        const transaction = {
            id: Date.now(),
            date,
            products: [...cart], // Copy all items from cart
            total: cart.reduce((sum, item) => sum + item.total, 0),
            payment: payment,
            completed: true
        };

        transactions.push(transaction);
        localStorage.setItem(storageKey, JSON.stringify(transactions));

        // Update product quantities - reduce stock for each sold product
        cart.forEach(item => {
            const product = this.products.find(p => p.id === item.productId);
            if (product) {
                product.quantity -= item.quantity;
            }
        });
        this.saveProductsToStorage();

        // Clear the cart
        sessionStorage.removeItem('tempCart');

        // Reset form
        document.getElementById('detailsTransactionForm').reset();
        document.getElementById('finalTransactionPayment').value = '0';
        document.getElementById('detailsTransactionQuantity').value = '';
        document.getElementById('detailsSelectedProductId').value = ''; // Clear the hidden field
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('detailsTransactionDate').value = today;

        // Update display
        this.updateCartDisplay();

        // Reload transactions
        this.loadCustomerTransactions();

        alert('Transaction added successfully!');
    }
    
    // Function to complete a transaction (finalize payment)
    completeTransaction(date) {
        const storageKey = `transactions_customer_${this.currentCustomerId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        // Find the transaction for the given date that is not completed
        const transaction = transactions.find(t => t.date === date && !t.completed);
        
        if (transaction) {
            // Mark the transaction as completed
            transaction.completed = true;
            
            // Save the updated transactions
            localStorage.setItem(storageKey, JSON.stringify(transactions));
            
            // Reload transactions
            this.loadCustomerTransactions();
            
            alert('Transaction completed successfully!');
        }
    }

    // Function to add another product to an existing transaction
    addToTransaction(date) {
        // This function would be called from the UI to add more products to an existing transaction
        // For now, we'll just focus on the main flow
    }

    loadCustomerTransactions() {
        const storageKey = `transactions_customer_${this.currentCustomerId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        this.renderCustomerTransactions(transactions);
        this.updateCustomerSummary(transactions);
    }

    renderCustomerTransactions(transactions) {
        const tbody = document.getElementById('detailsTransactionBody');
        const emptyState = document.getElementById('emptyDetailsTransactions');

        if (!tbody) return;

        if (transactions.length === 0) {
            tbody.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        tbody.innerHTML = '';

        transactions.forEach((transaction, index) => {
            const dueAmount = transaction.total - transaction.payment;
            const row = document.createElement('tr');

            // Handle different transaction types
            let productNameDisplay = '';
            let quantityDisplay = '';
            let unitPriceDisplay = '';
            
            if (transaction.type === 'partial_payment') {
                // Special handling for partial payment transactions
                productNameDisplay = `<em>${transaction.description}</em>`;
                quantityDisplay = '-';
                unitPriceDisplay = '-';
            } else if (Array.isArray(transaction.products)) {
                // Multiple products in one transaction
                productNameDisplay = transaction.products.map(p => this.escapeHtml(p.productName)).join('<br>');
                quantityDisplay = transaction.products.map(p => p.quantity).join('<br>');
                unitPriceDisplay = transaction.products.map(p => `৳ ${p.unitPrice.toLocaleString('en-US')}`).join('<br>');
            } else {
                // Single product transaction (legacy)
                productNameDisplay = this.escapeHtml(transaction.productName);
                quantityDisplay = transaction.quantity;
                unitPriceDisplay = `৳ ${transaction.unitPrice.toLocaleString('en-US')}`;
            }

            row.innerHTML = `
                <td>${transaction.date}</td>
                <td>${productNameDisplay}</td>
                <td>${quantityDisplay}</td>
                <td>${unitPriceDisplay}</td>
                <td>৳ ${transaction.total.toLocaleString('en-US')}</td>
                <td>৳ ${transaction.payment.toLocaleString('en-US')}</td>
                <td>৳ ${dueAmount.toLocaleString('en-US')}</td>
                <td>
                    <button class="btn-print-trans" onclick="app.printTransaction('customer', ${index})">🖨️ Print</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    updateCustomerSummary(transactions) {
        let totalPurchases = 0;
        let totalPayments = 0;

        transactions.forEach(t => {
            if (t.type === 'partial_payment') {
                // For partial payments, only add to payment total
                totalPayments += t.payment;
            } else {
                // For regular transactions, add to both purchase and payment totals
                totalPurchases += t.total;
                totalPayments += t.payment;
            }
        });

        const dueBalance = totalPurchases - totalPayments;

        const dueElement = document.getElementById('detailsDueBalance');
        dueElement.textContent = `৳ ${dueBalance.toLocaleString('en-US')}`;
        dueElement.className = dueBalance < 0 ? 'summary-stat-value negative' : 'summary-stat-value positive';

        document.getElementById('detailsTotalPurchases').textContent = `৳ ${totalPurchases.toLocaleString('en-US')}`;
        document.getElementById('detailsTotalPayments').textContent = `৳ ${totalPayments.toLocaleString('en-US')}`;
    }

    deleteCustomerTransaction(index) {
        if (confirm('Are you sure you want to delete this transaction?')) {
            const storageKey = `transactions_customer_${this.currentCustomerId}`;
            const stored = localStorage.getItem(storageKey);
            const transactions = stored ? JSON.parse(stored) : [];

            // Find the transaction by index
            const transactionToDelete = transactions[index];

            if (transactionToDelete) {
                // Remove the transaction
                transactions.splice(index, 1);
                localStorage.setItem(storageKey, JSON.stringify(transactions));

                this.loadCustomerTransactions();
            }
        }
    }

    // Function to record partial payment
    recordPartialPayment() {
        const date = document.getElementById('partialPaymentDate').value;
        const amount = parseFloat(document.getElementById('partialPaymentAmount').value);
        const comment = document.getElementById('partialPaymentComment').value;

        if (!date) {
            alert('Please select a date');
            return;
        }

        if (!amount || amount <= 0) {
            alert('Please enter a valid payment amount');
            return;
        }

        const storageKey = `transactions_customer_${this.currentCustomerId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        // Create a partial payment transaction (without products)
        const paymentTransaction = {
            id: Date.now(),
            date,
            products: [], // No products for partial payment
            total: 0, // No additional purchase
            payment: amount, // The payment amount
            type: 'partial_payment', // Distinguish from regular transactions
            description: comment || 'Partial payment toward due balance',
            comment: comment // Store the comment separately as well
        };

        transactions.push(paymentTransaction);
        localStorage.setItem(storageKey, JSON.stringify(transactions));

        // Reset form
        document.getElementById('partialPaymentDate').value = '';
        document.getElementById('partialPaymentAmount').value = '';
        document.getElementById('partialPaymentComment').value = '';

        // Reload transactions
        this.loadCustomerTransactions();

        alert('Partial payment recorded successfully!');
    }

    // ==================== Supplier Details Management ====================
    viewSupplierDetails(supplierId) {
        try {
            this.currentSupplierId = parseInt(supplierId, 10);

            const supplier = this.suppliers.find(s => s.id === this.currentSupplierId);

            if (!supplier) {
                alert('Supplier not found');
                return;
            }

            // Set supplier info
            document.getElementById('supplierDetailsName').textContent = supplier.name;
            document.getElementById('supplierDetailsPhone').textContent = supplier.phone;
            document.getElementById('supplierDetailsEmail').textContent = supplier.email;
            document.getElementById('supplierDetailsLocation').textContent = supplier.location;

            // Set today's date as default
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('supplierTransactionDate').value = today;

            // Populate product dropdown
            this.populateSupplierProductDropdown();

            // Load transactions
            this.loadSupplierTransactions();

            // Show supplier details tab
            this.showTab('supplier-details');
        } catch (error) {
            console.error('Error in viewSupplierDetails:', error);
            alert('Error loading supplier details: ' + error.message);
        }
    }

    populateSupplierProductDropdown() {
        const datalist = document.getElementById('productOptions');
        datalist.innerHTML = '';

        this.products.forEach(product => {
            const option = document.createElement('option');
            option.value = `${product.name} (৳ ${product.price})`;
            option.dataset.id = product.id;  // Store the product ID as a data attribute
            datalist.appendChild(option);
        });
        
        // Add event listener to handle product selection
        const productInput = document.getElementById('supplierTransactionProduct');
        if (productInput) {
            productInput.addEventListener('change', (e) => {
                this.handleProductSelection(e.target.value, 'supplier');
            });
        }
    }

    // Temporary function to handle adding to supplier cart (will be called from HTML)
    handleSupplierTransactionSubmitTemp() {
        // This function will be called when "Add to Cart" button is clicked
        const selectedProductId = document.getElementById('supplierSelectedProductId').value;
        const productInput = document.getElementById('supplierTransactionProduct').value;
        const quantityStr = document.getElementById('supplierTransactionQuantity').value;
        const quantity = parseInt(quantityStr);

        if (!productInput || !quantityStr || isNaN(quantity) || quantity <= 0) {
            alert('Please select a product and enter a valid quantity');
            return;
        }

        let product;
        // Try to get product by ID first (more reliable)
        if (selectedProductId) {
            product = this.getProductById(parseInt(selectedProductId));
        }
        
        // If product not found by ID, fallback to name and price
        if (!product) {
            product = this.getProductByNameAndPrice(productInput);
        }
        
        if (!product) {
            alert('Product not found');
            return;
        }

        // Add product to temporary supplier cart
        this.addToSupplierCart(product, quantity);
        
        // Reset only the product selection and quantity, keep the date
        document.getElementById('supplierTransactionProduct').value = '';
        document.getElementById('supplierSelectedProductId').value = ''; // Clear the hidden field
        document.getElementById('supplierTransactionQuantity').value = '';
    }

    // Add product to temporary supplier cart
    addToSupplierCart(product, quantity) {
        // Get existing supplier cart from session storage
        let cart = JSON.parse(sessionStorage.getItem('tempSupplierCart') || '[]');

        // Check if product already exists in cart
        const existingItemIndex = cart.findIndex(item => item.productId === product.id);

        if (existingItemIndex !== -1) {
            // Update quantity if product already exists
            cart[existingItemIndex].quantity += quantity;
            cart[existingItemIndex].total = cart[existingItemIndex].unitPrice * cart[existingItemIndex].quantity;
        } else {
            // Add new product to cart
            cart.push({
                productId: product.id,
                productName: product.name,
                unitPrice: product.price,
                quantity: quantity,
                total: product.price * quantity
            });
        }

        // Save updated cart to session storage
        sessionStorage.setItem('tempSupplierCart', JSON.stringify(cart));

        // Update the supplier cart display
        this.updateSupplierCartDisplay();
    }

    // Update the supplier cart display
    updateSupplierCartDisplay() {
        const cart = JSON.parse(sessionStorage.getItem('tempSupplierCart') || '[]');
        const cartContainer = document.getElementById('supplierCartItemsContainer');

        if (!cartContainer) return;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p class="empty-cart-message">No items in cart</p>';
            document.getElementById('supplierTotalAmountDisplay').textContent = '৳ 0';
            document.getElementById('finalSupplierTotalAmountDisplay').textContent = '৳ 0';
            return;
        }

        let cartHTML = '<table class="cart-table"><thead><tr><th>Product</th><th>Qty</th><th>Unit Price</th><th>Total</th><th>Action</th></tr></thead><tbody>';

        let totalAmount = 0;

        cart.forEach((item, index) => {
            cartHTML += `
                <tr>
                    <td>${this.escapeHtml(item.productName)}</td>
                    <td>${item.quantity}</td>
                    <td>৳ ${item.unitPrice.toLocaleString('en-US')}</td>
                    <td>৳ ${item.total.toLocaleString('en-US')}</td>
                    <td>
                        <button class="btn-remove-from-cart" onclick="app.removeFromSupplierCart(${index})">Remove</button>
                    </td>
                </tr>
            `;
            totalAmount += item.total;
        });

        cartHTML += '</tbody></table>';
        cartContainer.innerHTML = cartHTML;
        document.getElementById('supplierTotalAmountDisplay').textContent = `৳ ${totalAmount.toLocaleString('en-US')}`;
        document.getElementById('finalSupplierTotalAmountDisplay').textContent = `৳ ${totalAmount.toLocaleString('en-US')}`;
    }

    // Remove item from supplier cart
    removeFromSupplierCart(index) {
        let cart = JSON.parse(sessionStorage.getItem('tempSupplierCart') || '[]');
        cart.splice(index, 1);
        sessionStorage.setItem('tempSupplierCart', JSON.stringify(cart));
        this.updateSupplierCartDisplay();
    }

    // Process the final supplier transaction
    processSupplierFinalTransaction() {
        const date = document.getElementById('supplierTransactionDate').value;
        const payment = parseFloat(document.getElementById('finalSupplierTransactionPayment').value) || 0;
        const cart = JSON.parse(sessionStorage.getItem('tempSupplierCart') || '[]');

        if (!date) {
            alert('Please select a date');
            return;
        }

        if (cart.length === 0) {
            alert('Please add at least one product to the cart');
            return;
        }

        const storageKey = `transactions_supplier_${this.currentSupplierId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        // Create new transaction with all cart items
        const transaction = {
            id: Date.now(),
            date,
            products: [...cart], // Copy all items from cart
            total: cart.reduce((sum, item) => sum + item.total, 0),
            payment: payment,
            completed: true
        };

        transactions.push(transaction);
        localStorage.setItem(storageKey, JSON.stringify(transactions));

        // Update product quantities - increase stock for each purchased product from supplier
        cart.forEach(item => {
            const product = this.products.find(p => p.id === item.productId);
            if (product) {
                product.quantity += item.quantity;
            }
        });
        this.saveProductsToStorage();

        // Clear the supplier cart
        sessionStorage.removeItem('tempSupplierCart');

        // Reset form
        document.getElementById('supplierTransactionForm').reset();
        document.getElementById('finalSupplierTransactionPayment').value = '0';
        document.getElementById('supplierTransactionQuantity').value = '';
        document.getElementById('supplierSelectedProductId').value = ''; // Clear the hidden field
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('supplierTransactionDate').value = today;

        // Update display
        this.updateSupplierCartDisplay();

        // Reload transactions
        this.loadSupplierTransactions();

        alert('Transaction added successfully!');
    }

    handleSupplierTransactionSubmit(e) {
        e.preventDefault();

        const date = document.getElementById('supplierTransactionDate').value;
        const selectedProductId = document.getElementById('supplierSelectedProductId').value;
        const productInput = document.getElementById('supplierTransactionProduct').value;
        const quantityStr = document.getElementById('supplierTransactionQuantity').value;
        const quantity = parseInt(quantityStr);
        const payment = parseFloat(document.getElementById('supplierTransactionPayment').value) || 0;

        if (!date || !productInput || !quantityStr || isNaN(quantity) || quantity <= 0) {
            alert('Please fill in all required fields');
            return;
        }

        let product;
        // Try to get product by ID first (more reliable)
        if (selectedProductId) {
            product = this.getProductById(parseInt(selectedProductId));
        }
        
        // If product not found by ID, fallback to name and price
        if (!product) {
            product = this.getProductByNameAndPrice(productInput);
        }
        
        if (!product) {
            alert('Product not found');
            return;
        }

        const storageKey = `transactions_supplier_${this.currentSupplierId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        const transaction = {
            id: Date.now(),
            date,
            productId: product.id,
            productName: product.name,
            unitPrice: product.price,
            quantity,
            total: product.price * quantity,
            payment
        };

        transactions.push(transaction);
        localStorage.setItem(storageKey, JSON.stringify(transactions));

        // Update product quantity - increase stock for purchased product from supplier
        const productIndex = this.products.findIndex(p => p.id === product.id);
        if (productIndex !== -1) {
            this.products[productIndex].quantity += quantity;
            this.saveProductsToStorage();
        }

        // Reset form
        document.getElementById('supplierTransactionForm').reset();
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('supplierTransactionDate').value = today;

        // Reload transactions
        this.loadSupplierTransactions();
    }

    loadSupplierTransactions() {
        const storageKey = `transactions_supplier_${this.currentSupplierId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        this.renderSupplierTransactions(transactions);
        this.updateSupplierSummary(transactions);
    }

    renderSupplierTransactions(transactions) {
        const tbody = document.getElementById('supplierTransactionBody');
        const emptyState = document.getElementById('emptySupplierTransactions');

        if (!tbody) return;

        if (transactions.length === 0) {
            tbody.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        tbody.innerHTML = '';

        transactions.forEach((transaction, index) => {
            const dueAmount = transaction.total - transaction.payment;
            const row = document.createElement('tr');

            // Handle different transaction types
            let productNameDisplay = '';
            let quantityDisplay = '';
            let unitPriceDisplay = '';
            
            if (transaction.type === 'partial_payment') {
                // Special handling for partial payment transactions
                productNameDisplay = `<em>${transaction.description}</em>`;
                quantityDisplay = '-';
                unitPriceDisplay = '-';
            } else if (Array.isArray(transaction.products)) {
                // Multiple products in one transaction
                productNameDisplay = transaction.products.map(p => this.escapeHtml(p.productName)).join('<br>');
                quantityDisplay = transaction.products.map(p => p.quantity).join('<br>');
                unitPriceDisplay = transaction.products.map(p => `৳ ${p.unitPrice.toLocaleString('en-US')}`).join('<br>');
            } else {
                // Single product transaction (legacy)
                productNameDisplay = this.escapeHtml(transaction.productName);
                quantityDisplay = transaction.quantity;
                unitPriceDisplay = `৳ ${transaction.unitPrice.toLocaleString('en-US')}`;
            }

            row.innerHTML = `
                <td>${transaction.date}</td>
                <td>${productNameDisplay}</td>
                <td>${quantityDisplay}</td>
                <td>${unitPriceDisplay}</td>
                <td>৳ ${transaction.total.toLocaleString('en-US')}</td>
                <td>৳ ${transaction.payment.toLocaleString('en-US')}</td>
                <td>৳ ${dueAmount.toLocaleString('en-US')}</td>
                <td>
                    <button class="btn-print-trans" onclick="app.printTransaction('supplier', ${index})">🖨️ Print</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    updateSupplierSummary(transactions) {
        let totalPurchases = 0;
        let totalPayments = 0;

        transactions.forEach(t => {
            if (t.type === 'partial_payment') {
                // For partial payments, only add to payment total
                totalPayments += t.payment;
            } else {
                // For regular transactions, add to both purchase and payment totals
                totalPurchases += t.total;
                totalPayments += t.payment;
            }
        });

        const dueBalance = totalPurchases - totalPayments;

        const dueElement = document.getElementById('supplierDetailsDueBalance');
        dueElement.textContent = `৳ ${dueBalance.toLocaleString('en-US')}`;
        dueElement.className = dueBalance < 0 ? 'summary-stat-value negative' : 'summary-stat-value positive';

        document.getElementById('supplierDetailsTotalPurchases').textContent = `৳ ${totalPurchases.toLocaleString('en-US')}`;
        document.getElementById('supplierDetailsTotalPayments').textContent = `৳ ${totalPayments.toLocaleString('en-US')}`;
    }

    deleteSupplierTransaction(index) {
        if (confirm('Are you sure you want to delete this transaction?')) {
            const storageKey = `transactions_supplier_${this.currentSupplierId}`;
            const stored = localStorage.getItem(storageKey);
            const transactions = stored ? JSON.parse(stored) : [];

            transactions.splice(index, 1);
            localStorage.setItem(storageKey, JSON.stringify(transactions));

            this.loadSupplierTransactions();
        }
    }

    // Function to record supplier partial payment
    recordSupplierPartialPayment() {
        const date = document.getElementById('supplierPartialPaymentDate').value;
        const amount = parseFloat(document.getElementById('supplierPartialPaymentAmount').value);
        const comment = document.getElementById('supplierPartialPaymentComment').value;

        if (!date) {
            alert('Please select a date');
            return;
        }

        if (!amount || amount <= 0) {
            alert('Please enter a valid payment amount');
            return;
        }

        const storageKey = `transactions_supplier_${this.currentSupplierId}`;
        const stored = localStorage.getItem(storageKey);
        const transactions = stored ? JSON.parse(stored) : [];

        // Create a partial payment transaction (without products)
        const paymentTransaction = {
            id: Date.now(),
            date,
            products: [], // No products for partial payment
            total: 0, // No additional purchase
            payment: amount, // The payment amount
            type: 'partial_payment', // Distinguish from regular transactions
            description: comment || 'Partial payment toward due balance',
            comment: comment // Store the comment separately as well
        };

        transactions.push(paymentTransaction);
        localStorage.setItem(storageKey, JSON.stringify(transactions));

        // Reset form
        document.getElementById('supplierPartialPaymentDate').value = '';
        document.getElementById('supplierPartialPaymentAmount').value = '';
        document.getElementById('supplierPartialPaymentComment').value = '';

        // Reload transactions
        this.loadSupplierTransactions();

        alert('Partial payment recorded successfully!');
    }

    // Administration Functions
    exportAllData() {
        const data = {
            products: this.products,
            customers: this.customers,
            suppliers: this.suppliers,
            nextProductId: this.nextProductId,
            nextCustomerId: this.nextCustomerId,
            nextSupplierId: this.nextSupplierId,
            customerTransactions: {},
            supplierTransactions: {},
            exportDate: new Date().toISOString()
        };

        // Export all customer transactions
        this.customers.forEach(customer => {
            const storageKey = `transactions_customer_${customer.id}`;
            const stored = localStorage.getItem(storageKey);
            if (stored) {
                data.customerTransactions[customer.id] = JSON.parse(stored);
            }
        });

        // Export all supplier transactions
        this.suppliers.forEach(supplier => {
            const storageKey = `transactions_supplier_${supplier.id}`;
            const stored = localStorage.getItem(storageKey);
            if (stored) {
                data.supplierTransactions[supplier.id] = JSON.parse(stored);
            }
        });

        // Create and download the file
        const dataStr = JSON.stringify(data, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `perfectwood_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        alert('Data exported successfully!');
    }

    importAllData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    
                    if (confirm('This will replace all existing data. Are you sure you want to continue?')) {
                        // Import products
                        if (data.products) {
                            this.products = data.products;
                            this.nextProductId = data.nextProductId || this.products.length + 1;
                            this.saveProductsToStorage();
                        }

                        // Import customers
                        if (data.customers) {
                            this.customers = data.customers;
                            this.nextCustomerId = data.nextCustomerId || this.customers.length + 1;
                            this.saveCustomersToStorage();
                        }

                        // Import suppliers
                        if (data.suppliers) {
                            this.suppliers = data.suppliers;
                            this.nextSupplierId = data.nextSupplierId || this.suppliers.length + 1;
                            this.saveSuppliersToStorage();
                        }

                        // Import customer transactions
                        if (data.customerTransactions) {
                            Object.keys(data.customerTransactions).forEach(customerId => {
                                const storageKey = `transactions_customer_${customerId}`;
                                localStorage.setItem(storageKey, JSON.stringify(data.customerTransactions[customerId]));
                            });
                        }

                        // Import supplier transactions
                        if (data.supplierTransactions) {
                            Object.keys(data.supplierTransactions).forEach(supplierId => {
                                const storageKey = `transactions_supplier_${supplierId}`;
                                localStorage.setItem(storageKey, JSON.stringify(data.supplierTransactions[supplierId]));
                            });
                        }

                        // Refresh the UI
                        this.renderProducts();
                        this.renderCustomers();
                        this.renderSuppliers();
                        this.updateDashboardStats();

                        alert('Data imported successfully!');
                    }
                } catch (error) {
                    alert('Error importing data. Please make sure the file is a valid backup file.');
                    console.error('Import error:', error);
                }
            };
            reader.readAsText(file);
        };
        
        input.click();
    }

    clearAllData() {
        if (confirm('⚠️ WARNING: This will permanently delete ALL your data including products, customers, suppliers, and all transactions. This action cannot be undone!\n\nAre you absolutely sure?')) {
            if (confirm('This is your last chance! Are you really sure you want to delete everything?')) {
                // Clear products
                localStorage.removeItem('perfectWoodProducts');
                localStorage.removeItem('nextProductId');
                this.products = [];
                this.nextProductId = 1;

                // Clear customers
                localStorage.removeItem('perfectWoodCustomers');
                localStorage.removeItem('nextCustomerId');
                this.customers = [];
                this.nextCustomerId = 1;

                // Clear suppliers
                localStorage.removeItem('perfectWoodSuppliers');
                localStorage.removeItem('nextSupplierId');
                this.suppliers = [];
                this.nextSupplierId = 1;

                // Clear all transactions
                Object.keys(localStorage).forEach(key => {
                    if (key.startsWith('transactions_customer_') || key.startsWith('transactions_supplier_')) {
                        localStorage.removeItem(key);
                    }
                });

                // Refresh the UI
                this.renderProducts();
                this.renderCustomers();
                this.renderSuppliers();
                this.updateDashboardStats();

                alert('All data has been cleared successfully!');
            }
        }
    }

    // Administration Product Edit Functions
    populateAdminProductSelect() {
        const select = document.getElementById('adminProductSelect');
        if (!select) return;

        select.innerHTML = '<option value="">-- Select a Product --</option>';
        this.products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.id;
            option.textContent = `${product.name} (৳${product.price})`;
            select.appendChild(option);
        });
    }

    loadProductForEdit(productId) {
        if (!productId) {
            document.getElementById('adminProductName').value = '';
            document.getElementById('adminProductPrice').value = '';
            document.getElementById('adminProductQuantity').value = '';
            document.getElementById('adminProductCategory').value = '';
            document.getElementById('adminCurrentQuantity').value = '';
            return;
        }

        const product = this.products.find(p => p.id === parseInt(productId));
        if (product) {
            document.getElementById('adminProductName').value = product.name;
            document.getElementById('adminProductPrice').value = product.price;
            document.getElementById('adminProductQuantity').value = product.quantity;
            document.getElementById('adminProductCategory').value = product.category;
            document.getElementById('adminCurrentQuantity').value = product.quantity;
        }
    }

    async handleAdminProductFormSubmit(e) {
        e.preventDefault();

        const productId = document.getElementById('adminProductSelect').value;
        if (!productId) {
            alert('Please select a product to edit');
            return;
        }

        const name = document.getElementById('adminProductName').value.trim();
        const price = parseFloat(document.getElementById('adminProductPrice').value);
        const quantity = parseInt(document.getElementById('adminProductQuantity').value);
        const category = document.getElementById('adminProductCategory').value;

        if (!name || isNaN(price) || isNaN(quantity) || !category) {
            alert('Please fill in all fields correctly');
            return;
        }

        const productIndex = this.products.findIndex(p => p.id === parseInt(productId));
        if (productIndex !== -1) {
            this.products[productIndex] = {
                ...this.products[productIndex],
                name,
                price,
                quantity,
                category
            };

            await this.saveProductsToStorage();
            this.renderProducts();
            this.updateDashboardStats();
            this.populateAdminProductSelect();

            alert('Product updated successfully!');
        }
    }

    deleteSelectedProduct() {
        const productId = document.getElementById('adminProductSelect').value;
        if (!productId) {
            alert('Please select a product to delete');
            return;
        }

        const product = this.products.find(p => p.id === parseInt(productId));
        if (product && confirm(`Are you sure you want to delete "${product.name}"?`)) {
            this.products = this.products.filter(p => p.id !== parseInt(productId));
            this.saveProductsToStorage();
            this.renderProducts();
            this.updateDashboardStats();
            this.populateAdminProductSelect();
            
            // Clear the form
            document.getElementById('adminProductSelect').value = '';
            document.getElementById('adminProductName').value = '';
            document.getElementById('adminProductPrice').value = '';
            document.getElementById('adminProductQuantity').value = '';
            document.getElementById('adminProductCategory').value = '';
            document.getElementById('adminCurrentQuantity').value = '';

            alert('Product deleted successfully!');
        }
    }

    // Report Functions
    initReportsTab() {
        // Set current month in the month selector if not already set
        const monthInput = document.getElementById('reportMonth');
        if (monthInput && !monthInput.value) {
            const now = new Date();
            monthInput.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        }
        // Generate all reports for the selected month
        this.generateAllReports();
    }

    generateAllReports() {
        const monthInput = document.getElementById('reportMonth');
        const selectedMonth = monthInput ? monthInput.value : null;
        const [year, month] = selectedMonth ? selectedMonth.split('-').map(Number) : [null, null];
        
        let totalSales = 0;
        let totalPurchases = 0;
        let totalPayments = 0;
        let salesTransactions = 0;
        let purchaseTransactions = 0;

        // Calculate sales
        this.customers.forEach(customer => {
            const storageKey = `transactions_customer_${customer.id}`;
            const stored = localStorage.getItem(storageKey);
            if (stored) {
                const customerTransactions = JSON.parse(stored);
                customerTransactions.forEach(t => {
                    const tDate = new Date(t.date);
                    const tMonth = tDate.getMonth() + 1;
                    const tYear = tDate.getFullYear();

                    if (year && month && tYear === year && tMonth === month) {
                        totalSales += t.total || 0;
                        totalPayments += t.payment || 0;
                        salesTransactions++;
                    }
                });
            }
        });

        // Calculate purchases
        this.suppliers.forEach(supplier => {
            const storageKey = `transactions_supplier_${supplier.id}`;
            const stored = localStorage.getItem(storageKey);
            if (stored) {
                const supplierTransactions = JSON.parse(stored);
                supplierTransactions.forEach(t => {
                    const tDate = new Date(t.date);
                    const tMonth = tDate.getMonth() + 1;
                    const tYear = tDate.getFullYear();

                    if (year && month && tYear === year && tMonth === month) {
                        totalPurchases += t.total || 0;
                        purchaseTransactions++;
                    }
                });
            }
        });

        const profit = totalSales - totalPurchases;

        // Update summary cards
        const totalSalesEl = document.getElementById('reportTotalSales');
        const totalPurchasesEl = document.getElementById('reportTotalPurchases');
        const profitLossEl = document.getElementById('reportProfitLoss');
        const paymentsEl = document.getElementById('reportPayments');
        const profitCard = document.getElementById('reportProfitCard');

        if (totalSalesEl) totalSalesEl.textContent = `৳ ${totalSales.toLocaleString('en-US')}`;
        if (totalPurchasesEl) totalPurchasesEl.textContent = `৳ ${totalPurchases.toLocaleString('en-US')}`;
        if (profitLossEl) profitLossEl.textContent = `৳ ${profit.toLocaleString('en-US')}`;
        if (paymentsEl) paymentsEl.textContent = `৳ ${totalPayments.toLocaleString('en-US')}`;
        
        if (profitCard) {
            profitCard.classList.remove('loss');
            if (profit < 0) {
                profitCard.classList.add('loss');
            }
        }

        // Generate detailed reports
        this.generateSalesReportDetail(year, month, totalSales, totalPayments, salesTransactions);
        this.generatePurchaseReportDetail(year, month, totalPurchases, purchaseTransactions);
        this.generateStockReport();
    }

    generateSalesReportDetail(year, month, totalSales, totalPayments, transactionCount) {
        const resultDiv = document.getElementById('salesReportResult');
        resultDiv.innerHTML = `
            <div class="report-stats-row">
                <div class="report-stat-item">
                    <span class="stat-label">Total Sales</span>
                    <span class="stat-value">৳ ${totalSales.toLocaleString('en-US')}</span>
                </div>
                <div class="report-stat-item">
                    <span class="stat-label">Payments Received</span>
                    <span class="stat-value">৳ ${totalPayments.toLocaleString('en-US')}</span>
                </div>
                <div class="report-stat-item">
                    <span class="stat-label">Total Due</span>
                    <span class="stat-value">৳ ${(totalSales - totalPayments).toLocaleString('en-US')}</span>
                </div>
                <div class="report-stat-item">
                    <span class="stat-label">Transactions</span>
                    <span class="stat-value">${transactionCount}</span>
                </div>
            </div>
        `;
    }

    generatePurchaseReportDetail(year, month, totalPurchases, transactionCount) {
        let totalPayments = 0;

        this.suppliers.forEach(supplier => {
            const storageKey = `transactions_supplier_${supplier.id}`;
            const stored = localStorage.getItem(storageKey);
            if (stored) {
                const supplierTransactions = JSON.parse(stored);
                supplierTransactions.forEach(t => {
                    const tDate = new Date(t.date);
                    const tMonth = tDate.getMonth() + 1;
                    const tYear = tDate.getFullYear();

                    if (year && month && tYear === year && tMonth === month) {
                        totalPayments += t.payment || 0;
                    }
                });
            }
        });

        const resultDiv = document.getElementById('purchaseReportResult');
        resultDiv.innerHTML = `
            <div class="report-stats-row">
                <div class="report-stat-item">
                    <span class="stat-label">Total Purchases</span>
                    <span class="stat-value">৳ ${totalPurchases.toLocaleString('en-US')}</span>
                </div>
                <div class="report-stat-item">
                    <span class="stat-label">Payments Made</span>
                    <span class="stat-value">৳ ${totalPayments.toLocaleString('en-US')}</span>
                </div>
                <div class="report-stat-item">
                    <span class="stat-label">Total Due</span>
                    <span class="stat-value">৳ ${(totalPurchases - totalPayments).toLocaleString('en-US')}</span>
                </div>
                <div class="report-stat-item">
                    <span class="stat-label">Transactions</span>
                    <span class="stat-value">${transactionCount}</span>
                </div>
            </div>
        `;
    }

    generateSalesReport() {
        // This is now handled by generateAllReports
    }

    generatePurchaseReport() {
        // This is now handled by generateAllReports
    }

    generateProfitReport() {
        // This is now handled by generateAllReports
    }

    generateStockReport() {
        let totalItems = 0;
        let lowStockItems = [];
        let outOfStockItems = [];

        this.products.forEach(product => {
            totalItems += product.quantity;
            if (product.quantity === 0) {
                outOfStockItems.push(product);
            } else if (product.quantity <= 5) {
                lowStockItems.push(product);
            }
        });

        const resultDiv = document.getElementById('stockReportResult');
        resultDiv.innerHTML = `
            <div class="report-stats-row">
                <div class="report-stat-item">
                    <span class="stat-label">Total Products</span>
                    <span class="stat-value">${this.products.length}</span>
                </div>
                <div class="report-stat-item">
                    <span class="stat-label">Total Stock</span>
                    <span class="stat-value">${totalItems}</span>
                </div>
                <div class="report-stat-item ${lowStockItems.length > 0 ? 'warning' : ''}">
                    <span class="stat-label">Low Stock (≤5)</span>
                    <span class="stat-value">${lowStockItems.length}</span>
                </div>
                <div class="report-stat-item ${outOfStockItems.length > 0 ? 'danger' : ''}">
                    <span class="stat-label">Out of Stock</span>
                    <span class="stat-value">${outOfStockItems.length}</span>
                </div>
            </div>
            ${lowStockItems.length > 0 ? `
                <div class="stock-alert">
                    <h4>⚠️ Low Stock Alert</h4>
                    <div class="stock-items-grid">
                        ${lowStockItems.map(p => `
                            <div class="stock-item warning">
                                <span class="stock-name">${this.escapeHtml(p.name)}</span>
                                <span class="stock-qty">${p.quantity} units</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            ${outOfStockItems.length > 0 ? `
                <div class="stock-alert">
                    <h4>🚫 Out of Stock</h4>
                    <div class="stock-items-grid">
                        ${outOfStockItems.map(p => `
                            <div class="stock-item danger">
                                <span class="stock-name">${this.escapeHtml(p.name)}</span>
                                <span class="stock-qty">0 units</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        `;
    }

    // Print Transaction Function
    printTransaction(type, index) {
        let transaction, entityName, entityInfo;
        
        if (type === 'customer') {
            const storageKey = `transactions_customer_${this.currentCustomerId}`;
            const stored = localStorage.getItem(storageKey);
            const transactions = stored ? JSON.parse(stored) : [];
            transaction = transactions[index];
            
            const customer = this.customers.find(c => c.id === this.currentCustomerId);
            entityName = customer ? customer.name : 'Unknown';
            entityInfo = customer ? `
                <p><strong>Phone:</strong> ${customer.phone || 'N/A'}</p>
                <p><strong>Location:</strong> ${customer.location || 'N/A'}</p>
            ` : '';
        } else {
            const storageKey = `transactions_supplier_${this.currentSupplierId}`;
            const stored = localStorage.getItem(storageKey);
            const transactions = stored ? JSON.parse(stored) : [];
            transaction = transactions[index];
            
            const supplier = this.suppliers.find(s => s.id === this.currentSupplierId);
            entityName = supplier ? supplier.name : 'Unknown';
            entityInfo = supplier ? `
                <p><strong>Phone:</strong> ${supplier.phone || 'N/A'}</p>
                <p><strong>Location:</strong> ${supplier.location || 'N/A'}</p>
            ` : '';
        }

        if (!transaction) {
            alert('Transaction not found');
            return;
        }

        // Build product list
        let productList = '';
        if (Array.isArray(transaction.products)) {
            productList = transaction.products.map(p => `
                <tr>
                    <td>${p.productName}</td>
                    <td>${p.quantity}</td>
                    <td>৳ ${p.unitPrice.toLocaleString('en-US')}</td>
                    <td>৳ ${p.total.toLocaleString('en-US')}</td>
                </tr>
            `).join('');
        } else if (transaction.productName) {
            productList = `
                <tr>
                    <td>${transaction.productName}</td>
                    <td>${transaction.quantity}</td>
                    <td>৳ ${transaction.unitPrice.toLocaleString('en-US')}</td>
                    <td>৳ ${transaction.total.toLocaleString('en-US')}</td>
                </tr>
            `;
        }

        const dueAmount = transaction.total - transaction.payment;
        const printContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Transaction Invoice</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto; }
                    .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 20px; }
                    .header h1 { margin: 0; color: #2C3E50; }
                    .header p { margin: 5px 0; color: #666; }
                    .info-section { margin-bottom: 20px; }
                    .info-section h3 { border-bottom: 1px solid #ddd; padding-bottom: 5px; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                    th { background: #f5f5f5; }
                    .totals { margin-top: 20px; text-align: right; }
                    .totals p { margin: 5px 0; }
                    .footer { margin-top: 40px; text-align: center; color: #666; font-size: 12px; }
                    @media print { body { padding: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>🌲 Perfect Wood</h1>
                    <p>Premium Quality Mehogani Wood Solutions</p>
                    <p>Washpur Garden City, Bakurta, Savar, Dhaka</p>
                    <p>Email: perfectwoodp@gmail.com</p>
                </div>
                
                <div class="info-section">
                    <h3>${type === 'customer' ? 'Customer' : 'Supplier'} Information</h3>
                    <p><strong>Name:</strong> ${entityName}</p>
                    ${entityInfo}
                </div>
                
                <div class="info-section">
                    <h3>Transaction Details</h3>
                    <p><strong>Date:</strong> ${transaction.date}</p>
                    <p><strong>Transaction ID:</strong> ${transaction.id || 'N/A'}</p>
                </div>
                
                ${productList ? `
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Unit Price</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${productList}
                    </tbody>
                </table>
                ` : ''}
                
                <div class="totals">
                    <p><strong>Total:</strong> ৳ ${transaction.total.toLocaleString('en-US')}</p>
                    <p><strong>Payment:</strong> ৳ ${transaction.payment.toLocaleString('en-US')}</p>
                    <p style="font-size: 18px; color: ${dueAmount > 0 ? '#e74c3c' : '#27ae60'};"><strong>Due Amount:</strong> ৳ ${dueAmount.toLocaleString('en-US')}</p>
                </div>
                
                <div class="footer">
                    <p>Thank you for your business!</p>
                    <p>Generated on ${new Date().toLocaleString()}</p>
                </div>
            </body>
            </html>
        `;

        const printWindow = window.open('', '_blank');
        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.print();
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    window.app = new DashboardApp();
    try {
        await window.app.init();
    } catch (error) {
        console.error('Error initializing app:', error);
    }
});
