import {depositAmount} from './scriptExport.mjs';
import {withdrawAmount} from './scriptExport.mjs';
import {checkBalance} from './scriptExport.mjs';


const depositButton = document.querySelector('#depositButton');
const withdrawButton = document.querySelector('#withdrawButton');
const balanceButton = document.querySelector('#balanceButton');

let balance = 0;

depositButton.addEventListener('click', () => {
    const deposit = document.querySelector('#deposit').value;
    console.log(depositAmount(balance, deposit));
    balance = depositAmount(balance, deposit);
});

withdrawButton.addEventListener('click', () => {
    const withdraw = document.querySelector('#withdraw').value;
    console.log(withdrawAmount(balance, withdraw));
    balance = withdrawAmount(balance, withdraw);
});

balanceButton.addEventListener('click', () => {
    console.log(checkBalance(balance));
});