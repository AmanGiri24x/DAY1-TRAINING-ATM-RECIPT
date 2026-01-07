// Format date and time
function formatDateTime(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    };
    return date.toLocaleString('en-US', options);
}

// Format account number (show only last 4 digits)
function formatAccountNumber(accountNumber) {
    if (!accountNumber) return 'XXXXXXXXXXXX';
    return 'X'.repeat(Math.max(0, accountNumber.length - 4)) + accountNumber.slice(-4);
}

// Format currency
function formatCurrency(amount) {
    return parseFloat(amount).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Initialize the form
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('transactionForm');
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            accountNumber: document.getElementById('accountNumber').value.trim(),
            amount: document.getElementById('amount').value,
            pin: document.getElementById('pin').value,
            currentBalance: document.getElementById('currentBalance').value,
            datetime: new Date().toISOString()
        };
        
        // Basic validation
        if (!formData.accountNumber || formData.accountNumber.length < 8) {
            alert('Please enter a valid account number (8-16 digits)');
            return;
        }
        
        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            alert('Please enter a valid amount');
            return;
        }
        
        if (!formData.pin || formData.pin.length !== 4) {
            alert('Please enter a valid 4-digit PIN');
            return;
        }
        
        if (!formData.currentBalance || parseFloat(formData.currentBalance) < 0) {
            alert('Please enter a valid current balance');
            return;
        }
        
        // Validate amount doesn't exceed balance
        if (parseFloat(formData.amount) > parseFloat(formData.currentBalance)) {
            alert('Withdrawal amount cannot exceed available balance');
            return;
        }
        
        try {
            // Store form data in sessionStorage
            sessionStorage.setItem('receiptData', JSON.stringify(formData));
            
            // Open receipt in a new tab
            const receiptWindow = window.open('receipt.html', '_blank');
            
            // Reset form
            this.reset();
            
            // Focus on the first field
            document.getElementById('accountNumber').focus();
            
        } catch (error) {
            console.error('Error generating receipt:', error);
            alert('An error occurred while generating the receipt. Please try again.');
        }
    });
    
    // Auto-format account number input (allow only digits)
    const accountNumberInput = document.getElementById('accountNumber');
    accountNumberInput.addEventListener('input', function(e) {
        this.value = this.value.replace(/\D/g, '');
        // Limit to 16 digits
        if (this.value.length > 16) {
            this.value = this.value.slice(0, 16);
        }
    });
    
    // Auto-format PIN input (allow only 4 digits)
    const pinInput = document.getElementById('pin');
    pinInput.addEventListener('input', function(e) {
        this.value = this.value.replace(/\D/g, '');
        // Limit to 4 digits
        if (this.value.length > 4) {
            this.value = this.value.slice(0, 4);
        }
    });
    
    // Auto-format amount input (allow only numbers and one decimal point)
    const amountInput = document.getElementById('amount');
    amountInput.addEventListener('input', function(e) {
        // Allow only numbers and one decimal point
        this.value = this.value.replace(/[^0-9.]/g, '');
        // Remove extra decimal points
        if ((this.value.match(/\./g) || []).length > 1) {
            this.value = this.value.substring(0, this.value.lastIndexOf('.'));
        }
    });
    
    // Focus on the first field when the page loads
    accountNumberInput.focus();
});
