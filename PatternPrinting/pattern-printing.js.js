// Assignment 07 - Pattern printing exercises

function printSquare(n) {
    for (let i = 0; i < n; i++)
        console.log(Array(n).fill("*").join(" "));
}

function printTriangle(n) {
    for (let i = 1; i <= n; i++)
        console.log(Array(i).fill("*").join(" "));
}

function printInvertedTriangle(n) {
    for (let i = n; i >= 1; i--)
        console.log(Array(i).fill("*").join(" "));
}

function printPyramid(n) {
    for (let i = 1; i <= n; i++)
        console.log(" ".repeat(n - i) + Array(i).fill("*").join(" "));
}

function printDiamond(n) {
    for (let i = 1; i <= n; i++)
        console.log(" ".repeat(n - i) + Array(i).fill("*").join(" "));
    for (let i = n - 1; i >= 1; i--)
        console.log(" ".repeat(n - i) + Array(i).fill("*").join(" "));
}

function printNumberPyramid(n) {
    for (let i = 1; i <= n; i++)
        console.log(" ".repeat(n - i) + Array(i).fill(i).join(" "));
}

function printPascalsTriangle(n) {
    for (let i = 0; i < n; i++) {
        let value = 1;
        const row = [];
        for (let j = 0; j <= i; j++) {
            row.push(value);
            value = value * (i - j) / (j + 1);
        }
        console.log(" ".repeat(n - i - 1) + row.join(" "));
    }
}

function printHollowSquare(n) {
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++)
            row.push(i === 0 || i === n - 1 || j === 0 || j === n - 1 ? "*" : " ");
        console.log(row.join(" "));
    }
}

function printHourglass(n) {
    for (let i = 0; i < n; i++)
        console.log(" ".repeat(i) + Array(2 * (n - i) - 1).fill("*").join(" "));
    for (let i = n - 2; i >= 0; i--)
        console.log(" ".repeat(i) + Array(2 * (n - i) - 1).fill("*").join(" "));
}

function printZigZag(n) {
    if (n <= 0) return;
    if (n === 1) {
        console.log("*");
        return;
    }
    for (let row = 0; row < n; row++) {
        let line = "";
        for (let col = 0; col <= 4 * (n - 1); col++) {
            const position = col % (2 * (n - 1));
            const height = position < n ? position : 2 * (n - 1) - position;
            line += height === row ? "*" : " ";
        }
        console.log(line.trimEnd());
    }
}

// Example calls
console.log("1. Square");
printSquare(5);
console.log("\n2. Right-angled triangle");
printTriangle(5);
console.log("\n3. Inverted triangle");
printInvertedTriangle(5);
console.log("\n4. Pyramid");
printPyramid(5);
console.log("\n5. Diamond");
printDiamond(5);
console.log("\n6. Number pyramid");
printNumberPyramid(4);
console.log("\n7. Pascal's triangle");
printPascalsTriangle(5);
console.log("\n8. Hollow square");
printHollowSquare(5);
console.log("\n9. Hourglass");
printHourglass(4);
console.log("\n10. Zig-zag");
printZigZag(5);
