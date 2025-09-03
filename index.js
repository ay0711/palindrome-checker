var STORAGE_KEY = 'checkedWords';
function isPalindrome(word) {
    return word === word.split('').reverse().join('');
}
function saveToLocalStorage(words) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}
function getFromLocalStorage() {
    var data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}
function renderTable() {
    var table = document.getElementById('checkedWordsTable');
    var tbody = document.getElementById('checkedWordsBody');
    var words = getFromLocalStorage();
    if (tbody) {
        tbody.innerHTML = '';
        words.forEach(function (item, idx) {
            var row = document.createElement('tr');
            row.innerHTML = "\n                <td class=\"text-center fw-bold text-secondary\">".concat(idx + 1, "</td>\n                <td class=\"text-center fw-semibold text-capitalize\">").concat(item.word, "</td>\n                <td class=\"text-center\">").concat(item.isPalindrome ? '<span class="badge bg-success px-3 py-2 fs-6">Yes</span>' : '<span class="badge bg-danger px-3 py-2 fs-6">No</span>', "</td>\n                <td class=\"text-center\"><button class=\"btn btn-danger btn-sm rounded-pill px-3 shadow-sm\" onclick=\"deleteCheckedWord(").concat(idx, ")\"><i class=\"bi bi-trash\"></i> Delete</button></td>\n            ");
            tbody.appendChild(row);
        });
        if (table)
            table.style.display = words.length > 0 ? '' : 'none';
    }
}
function addCheckedWord(word, isPalindrome) {
    var words = getFromLocalStorage();
    words.unshift({ word: word, isPalindrome: isPalindrome });
    saveToLocalStorage(words);
    renderTable();
}
// @ts-ignore
window.deleteCheckedWord = function (idx) {
    var words = getFromLocalStorage();
    words.splice(idx, 1);
    saveToLocalStorage(words);
    renderTable();
};
var checkPali = function () {
    var inputElem = document.getElementById("palindro");
    var inp = '';
    if (inputElem) {
        inp = inputElem.value.trim();
        if (!inp)
            return;
        var palindrome = isPalindrome(inp);
        // Show Bootstrap alert
        var resultAlert = document.getElementById('resultAlert');
        if (resultAlert) {
            resultAlert.innerHTML = "<div class=\"alert alert-".concat(palindrome ? 'success' : 'danger', " alert-dismissible fade show\" role=\"alert\">\n                <strong>").concat(palindrome ? 'Palindrome!' : 'Not Palindrome!', "</strong>\n                <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n            </div>");
        }
        addCheckedWord(inp, palindrome);
        inputElem.value = '';
        inputElem.focus();
    }
};
window.onload = function () {
    renderTable();
};
