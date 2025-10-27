document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            if (this.getAttribute('href') === '#main') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

const transactionsList = document.getElementById('transactionsList');
const sampleTransactions = [
    { amount: '1,250.45', address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU' },
    { amount: '892.12', address: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM' },
    { amount: '2,100.33', address: '5Q544fKrFoe6tsEbD7S8EmxGTJYAKtTVhAW5Q5pge4j1' },
    { amount: '756.89', address: '3xJ3f4D4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q' },
    { amount: '1,890.67', address: '8xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU' },
    { amount: '3,456.78', address: '2xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU' },
    { amount: '567.23', address: '4WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM' },
    { amount: '1,234.56', address: '6Q544fKrFoe6tsEbD7S8EmxGTJYAKtTVhAW5Q5pge4j1' },
    { amount: '789.12', address: '1xJ3f4D4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q4Q' },
    { amount: '2,345.67', address: '9xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU' }
];

function generateRandomSolanaAddress() {
    const base58Chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    const addressLength = 32 + Math.floor(Math.random() * 12);
    
    let address = '';
    for (let i = 0; i < addressLength; i++) {
        address += base58Chars.charAt(Math.floor(Math.random() * base58Chars.length));
    }
    
    return address;
}

function generateRealisticSolanaAddress() {
    const prefixes = ['7xKX', '9WzD', '5Q54', '3xJ3', '8xKX', '2xKX', '4WzD', '6Q54', '1xJ3', '9xKX', 'AxKX', 'BwzD', 'CQ54', 'DxJ3', 'ExKX'];
    const base58Chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const remainingLength = 28 + Math.floor(Math.random() * 12);
    
    let address = prefix;
    for (let i = 0; i < remainingLength; i++) {
        address += base58Chars.charAt(Math.floor(Math.random() * base58Chars.length));
    }
    
    return address;
}

function generateRandomTransaction() {
    const amounts = ['1,250.45', '892.12', '2,100.33', '756.89', '1,890.67', '3,456.78', '567.23', '1,234.56', '789.12', '2,345.67', '4,567.89', '1,111.22', '3,333.44', '5,555.66', '7,777.88', '9,999.99', '6,666.66', '8,888.88', '1,500.00', '2,750.50'];
    
    const useRealistic = Math.random() < 0.7;
    
    return {
        amount: amounts[Math.floor(Math.random() * amounts.length)],
        address: useRealistic ? generateRealisticSolanaAddress() : generateRandomSolanaAddress()
    };
}

function createTransactionElement(transaction) {
    const transactionDiv = document.createElement('div');
    transactionDiv.className = 'transaction-item';
    transactionDiv.innerHTML = `
        <div class="transaction-info">
            <div class="transaction-amount">
                <img src="images/jupiter-logo.webp" alt="JUP" class="token-logo">
                <span class="amount">${transaction.amount} JUP</span>
            </div>
            <div class="transaction-address">${transaction.address}</div>
        </div>
        <div class="transaction-time">now</div>
    `;
    return transactionDiv;
}

function updateTransactions() {
    const lastTransaction = transactionsList.lastElementChild;
    if (lastTransaction) {
        lastTransaction.classList.add('removing');
        setTimeout(() => {
            transactionsList.removeChild(lastTransaction);
        }, 500);
    }
    
    const newTransaction = generateRandomTransaction();
    const newTransactionElement = createTransactionElement(newTransaction);
    transactionsList.insertBefore(newTransactionElement, transactionsList.firstChild);
    
    const timeStamps = ['now', '2s ago', '5s ago', '8s ago', '12s ago'];
    const existingTransactions = transactionsList.querySelectorAll('.transaction-time');
    existingTransactions.forEach((timeElement, index) => {
        if (index < timeStamps.length) {
            timeElement.textContent = timeStamps[index];
        }
    });
}

setInterval(updateTransactions, 10000);

function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

function handleScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    
    animatedElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) heroContent.classList.add('visible');
    if (heroImage) heroImage.classList.add('visible');
    
    generateInitialTransactions();
    
    window.addEventListener('scroll', handleScrollAnimations);
    
    handleScrollAnimations();
});

function openModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h2 style="color: #C7F284; margin-bottom: 20px; text-align: center;">Connect Wallet</h2>
            <p style="color: #a0a0a0; margin-bottom: 30px; text-align: center;">Choose your wallet to connect and participate in the Jupiter airdrop.</p>
            <div style="display: flex; flex-direction: column; gap: 15px;">
                <button style="padding: 15px; background: #C7F284; color: #0a0f14; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Phantom</button>
                <button style="padding: 15px; background: #C7F284; color: #0a0f14; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Solflare</button>
                <button style="padding: 15px; background: #C7F284; color: #0a0f14; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Backpack</button>
            </div>
            <button onclick="closeModal()" style="position: absolute; top: 15px; right: 15px; background: none; border: none; color: #a0a0a0; font-size: 24px; cursor: pointer;">×</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
    }
}

function generateInitialTransactions() {
    const transactionsList = document.getElementById('transactionsList');
    if (!transactionsList) return;
    
    transactionsList.innerHTML = '';
    
    for (let i = 0; i < 5; i++) {
        const transaction = generateRandomTransaction();
        const transactionElement = createTransactionElement(transaction);
        transactionsList.appendChild(transactionElement);
    }
    
    const timeStamps = ['now', '2s ago', '5s ago', '8s ago', '12s ago'];
    const existingTransactions = transactionsList.querySelectorAll('.transaction-time');
    existingTransactions.forEach((timeElement, index) => {
        if (index < timeStamps.length) {
            timeElement.textContent = timeStamps[index];
        }
    });
}
