export function depositAmount(balance, deposit) {
    return balance += deposit;
}

export function withdrawAmount(balance, withdraw) {
    if (balance <= 0 && withdraw > balance) {
        return "You have no money in your account.";
    }
    return balance -= withdraw;
}

export function checkBalance(balance) {
    return `Your current balance is $${balance}.`;
}
