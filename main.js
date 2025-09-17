function countNumber(num) {
if (num < 10) {
    return `una cifra`;
}else if (num < 100) {
    return `due cifre`;
}else if (num < 1000) {
    return `tre cifre`;
}else if (num < 10000) {
    return `quattro cifre`;
}else {
    return `numero troppo grande`;
}
}

console.log(countNumber(1005));