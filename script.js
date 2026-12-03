/**
 * Практична робота №1
 * JavaScript: основи та типи даних
 */

// 1.1. Повернути довжину рядка
function getStringLength(str) {
    return str.length;
}

// 1.2. Перевести рядок у великі літери
function toUpperCase(str) {
    return str.toUpperCase();
}

// 1.3. Видалити пробіли на початку та в кінці
function trimString(str) {
    return str.trim();
}

// 1.4. Повернути останній символ рядка
function getLastChar(str) {
    return str.slice(-1);
}

// 1.5. Об'єднати два рядки через пробіл
function combineStrings(str1, str2) {
    return `${str1} ${str2}`;
}

// 1.6. Замінити слово в рядку
function replaceWord(str, target, replacement) {
    return str.replace(target, replacement);
}

// 1.7. Отримати частину рядка
function getSubstring(str, start, end) {
    return str.slice(start, end);
}

// 1.8. Повторити рядок потрібну кількість разів
function repeatString(str, count) {
    return str.repeat(count);
}

// 1.9. Додати зірочки на початку рядка
function padStartWithAsterisk(str, targetLength) {
    return str.padStart(targetLength, '*');
}

// 1.10. Визначити тип даних
function getType(value) {
    return typeof value;
}

// 1.11. Перетворити рядок у ціле число
function parseInteger(str) {
    return parseInt(str, 10);
}

// 1.12. Перевірити, чи є значення NaN
function checkIsNaN(value) {
    return Number.isNaN(value);
}

// 1.13. Округлити число до потрібної кількості знаків
function roundToDecimal(num, decimals) {
    const multiplier = 10 ** decimals;
    return Math.round(num * multiplier) / multiplier;
}

// 1.14. Округлити число вниз
function roundDown(num) {
    return Math.floor(num);
}

// 1.15. Знайти найбільше з трьох чисел
function findMax(a, b, c) {
    return Math.max(a, b, c);
}

// 1.16. Знайти остачу від ділення
function getRemainder(a, b) {
    return a % b;
}

// 1.17. Піднести число до степеня
function exponentiate(base, exponent) {
    return base ** exponent;
}

// 1.18. Перетворити значення на числа та додати
function sumWithUnaryPlus(a, b) {
    return +a + +b;
}

// 1.19. Використати складені оператори
function applyCompoundOperators(num, addVal, multVal) {
    let result = num;
    result += addVal;
    result *= multVal;
    return result;
}

// 1.20. Вивести привітання в консоль
function logGreeting(name) {
    console.log(`Hello, ${name}!`);
}

// Експорт функцій для тестування
module.exports = {
    getStringLength,
    toUpperCase,
    trimString,
    getLastChar,
    combineStrings,
    replaceWord,
    getSubstring,
    repeatString,
    padStartWithAsterisk,
    getType,
    parseInteger,
    checkIsNaN,
    roundToDecimal,
    roundDown,
    findMax,
    getRemainder,
    exponentiate,
    sumWithUnaryPlus,
    applyCompoundOperators,
    logGreeting
};