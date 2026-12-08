// Configuration Data Model
const loanConfig = {
    totalPrincipal: 12000,
    totalMonths: 12,
    monthlyInstallment: 1000
};

// Application State Tracking
let activeCheckedCount = 0;

// DOM Element Selectors
const container = document.getElementById('checklist-container');
const remainingBalanceEl = document.getElementById('remaining-balance');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

// 1. Dynamic Checklist Component Initialization
function generatePaymentSchedule() {
    let htmlContent = '';
    const startDate = new Date();

    for (let i = 1; i <= loanConfig.totalMonths; i++) {
        // Calculate rolling dynamic dates for display context
        const currentDueDate = new Date(startDate.getFullYear(), startDate.getMonth() + i, 1);
        const formattedDate = currentDueDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

        htmlContent += `
            <div class="installment-item" id="month-item-${i}">
                <div class="installment-left">
                    <input type="checkbox" id="check-month-${i}" data-index="${i}" class="loan-checkbox">
                    <div>
                        <label for="check-month-${i}" class="month-title">Month ${i}</label>
                        <span class="due-date">Due: ${formattedDate}</span>
                    </div>
                </div>
                <span class="amount-due">$${loanConfig.monthlyInstallment.toLocaleString()}</span>
            </div>
        `;
    }
    container.innerHTML = htmlContent;
}

// 2. Main Metric Re-calculation Pipeline
function recalculateFinancials() {
    // Math Operations
    const paidAmount = activeCheckedCount * loanConfig.monthlyInstallment;
    const remainingBalance = loanConfig.totalPrincipal - paidAmount;
    const percentageProgress = Math.round((paidAmount / loanConfig.totalPrincipal) * 100);

    // DOM Value Binding Updates
    remainingBalanceEl.textContent = `$${remainingBalance.toLocaleString()}`;
    progressBar.style.width = `${percentageProgress}%`;
    progressText.textContent = `${percentageProgress}% Paid (${activeCheckedCount} of ${loanConfig.totalMonths} Months)`;
}

// 3. Event Delegation and State Toggling Handler
function handleCheckboxChange(event) {
    if (!event.target.classList.contains('loan-checkbox')) return;

    const targetBox = event.target;
    const monthIndex = targetBox.getAttribute('data-index');
    const wrapperCardItem = document.getElementById(`month-item-${monthIndex}`);

    if (targetBox.checked) {
        wrapperCardItem.classList.add('checked-off');
        activeCheckedCount++;
    } else {
        wrapperCardItem.classList.remove('checked-off');
        activeCheckedCount--;
    }

    recalculateFinancials();
}

// Global App Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    generatePaymentSchedule();
    container.addEventListener('change', handleCheckboxChange);
});