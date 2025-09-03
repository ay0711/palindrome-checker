
interface CheckedWord {
    word: string;
    isPalindrome: boolean;
}

const STORAGE_KEY = 'checkedWords';

function isPalindrome(word: string): boolean {
    return word === word.split('').reverse().join('');
}

function saveToLocalStorage(words: CheckedWord[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

function getFromLocalStorage(): CheckedWord[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function renderTable() {
    const table = document.getElementById('checkedWordsTable') as HTMLTableElement;
    const tbody = document.getElementById('checkedWordsBody') as HTMLTableSectionElement;
    const words = getFromLocalStorage();
    if (tbody) {
        tbody.innerHTML = '';
        words.forEach((item, idx) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="text-center fw-bold text-secondary">${idx + 1}</td>
                <td class="text-center fw-semibold text-capitalize">${item.word}</td>
                <td class="text-center">${item.isPalindrome ? '<span class="badge bg-success px-3 py-2 fs-6">Yes</span>' : '<span class="badge bg-danger px-3 py-2 fs-6">No</span>'}</td>
                <td class="text-center"><button class="btn btn-danger btn-sm rounded-pill px-3 shadow-sm" onclick="deleteCheckedWord(${idx})"><i class="bi bi-trash"></i> Delete</button></td>
            `;
            tbody.appendChild(row);
        });
        if (table) table.style.display = words.length > 0 ? '' : 'none';
    }
}

function addCheckedWord(word: string, isPalindrome: boolean) {
    const words = getFromLocalStorage();
    words.unshift({ word, isPalindrome });
    saveToLocalStorage(words);
    renderTable();
}

// @ts-ignore
window.deleteCheckedWord = function(idx: number) {
    const words = getFromLocalStorage();
    words.splice(idx, 1);
    saveToLocalStorage(words);
    renderTable();
}

const checkPali = () => {
    const inputElem = document.getElementById("palindro") as HTMLInputElement|null;
    let inp = '';
    if (inputElem) {
        inp = inputElem.value.trim();
        if (!inp) return;
        let palindrome = isPalindrome(inp);
        // Show Bootstrap alert
        const resultAlert = document.getElementById('resultAlert');
        if (resultAlert) {
            resultAlert.innerHTML = `<div class="alert alert-${palindrome ? 'success' : 'danger'} alert-dismissible fade show" role="alert">
                <strong>${palindrome ? 'Palindrome!' : 'Not Palindrome!'}</strong>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`;
        }
        addCheckedWord(inp, palindrome);
        inputElem.value = '';
        inputElem.focus();
    }
}

window.onload = () => {
    renderTable();
}