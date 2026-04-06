/**
 * Simple Bank Management System
 * Developer: HAKIMI ZIYACH
 * Purpose: Educational Demonstration for GitHub Portfolio
 */

class BankAccount {
    constructor(owner, balance = 0) {
        this.owner = owner;
        this.balance = balance;
        this.transactions = [];
        this.accountNumber = Math.floor(Math.random() * 9000000000) + 1000000000;
        console.log(`\n--- Account Created for ${this.owner} ---`);
        console.log(`Account Number: ${this.accountNumber}`);
    }

    // ገንዘብ ለማስገባት (Deposit)
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            this.transactions.push({ type: 'Deposit', amount: amount, date: new Date().toLocaleString() });
            console.log(`Successfully deposited $${amount}. New balance: $${this.balance}`);
        } else {
            console.log("Deposit amount must be positive!");
        }
    }

    // ገንዘብ ለማውጣት (Withdraw)
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient funds! Transaction cancelled.");
        } else if (amount <= 0) {
            console.log("Withdrawal amount must be positive!");
        } else {
            this.balance -= amount;
            this.transactions.push({ type: 'Withdrawal', amount: amount, date: new Date().toLocaleString() });
            console.log(`Successfully withdrew $${amount}. Remaining balance: $${this.balance}`);
        }
    }

    // የሂሳብ መግለጫ ለማየት (Statement)
    printStatement() {
        console.log(`\n--- Transaction Statement for ${this.owner} ---`);
        this.transactions.forEach((trx, index) => {
            console.log(`${index + 1}. ${trx.date} | ${trx.type}: $${trx.amount}`);
        });
        console.log(`Final Balance: $${this.balance}\n--------------------------------------`);
    }
}

// ፕሮጀክቱን ለመሞከር (Testing the System)
const myAccount = new BankAccount("Hakimi Ziyach", 500);

myAccount.deposit(200);
myAccount.withdraw(150);
myAccount.deposit(1000);
myAccount.withdraw(2000); // ይህ ስህተት ማሳየት አለበት (Insufficient funds)
myAccount.printStatement();
