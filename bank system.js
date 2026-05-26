/**
 * Simple Bank Management System
 * Developer: Elnatan Wuletaw
 * Purpose: Educational Demonstration for GitHub Portfolio
 */

class BankAccount {
    constructor(owner, initialBalance = 0) {
        this.owner = owner;
        this.balance = initialBalance;
        this.transactions = [];
        this.accountNumber = Math.floor(Math.random() * 90000000) + 10000000;
        
        console.log(`\n--- Account Created Successfully ---`);
        console.log(`Owner: ${this.owner}`);
        console.log(`Account Number: ${this.accountNumber}`);
        console.log(`Initial Balance: $${this.balance}`);
    }

    // Deposit Method
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            this._recordTransaction('Deposit', amount);
            console.log(`[SUCCESS] Deposited $${amount}. New balance: $${this.balance}`);
        } else {
            console.log("[ERROR] Deposit amount must be positive!");
        }
    }

    // Withdraw Method
    withdraw(amount) {
        if (amount <= 0) {
            console.log("[ERROR] Withdrawal amount must be positive!");
        } else if (amount > this.balance) {
            console.log(`[DENIED] Insufficient funds! You tried to withdraw $${amount} but your balance is $${this.balance}.`);
        } else {
            this.balance -= amount;
            this._recordTransaction('Withdrawal', amount);
            console.log(`[SUCCESS] Withdrew $${amount}. Remaining balance: $${this.balance}`);
        }
    }

    // Private helper for recording
    _recordTransaction(type, amount) {
        this.transactions.push({
            type: type,
            amount: amount,
            date: new Date().toLocaleString(),
            remainingBalance: this.balance
        });
    }

    // Print Statement Method
    printStatement() {
        console.log(`\n======================================`);
        console.log(`   TRANSACTION STATEMENT: ${this.owner.toUpperCase()}   `);
        console.log(`   Account #: ${this.accountNumber}`);
        console.log(`======================================`);
        
        if (this.transactions.length === 0) {
            console.log("No transactions found.");
        } else {
            this.transactions.forEach((trx, index) => {
                const icon = trx.type === 'Deposit' ? '(+)' : '(-)';
                console.log(`${index + 1}. ${trx.date} | ${trx.type} ${icon}: $${trx.amount}`);
            });
        }
        
        console.log(`--------------------------------------`);
        console.log(`FINAL NET BALANCE: $${this.balance}`);
        console.log(`======================================\n`);
    }
}

// --- Testing the System ---
const myAccount = new BankAccount("Hakimi Ziyach", 500);

myAccount.deposit(200);
myAccount.withdraw(150);
myAccount.deposit(1000);
myAccount.withdraw(2000); // This will trigger the "Insufficient funds" logic
myAccount.printStatement();
