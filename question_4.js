// 4. Write a function to perform this. You are given two numbers n1 and n2. You need to find the sum of the products of their corresponding digits. So, for a number n1= 6 and n2 = 34, you'll do (6*4)+(0*3) = 24.

function sumOfProducts(n1, n2) {
    let a = n1.toString();
    let b = n2.toString();
    let sum = 0;

    let i = a.length - 1;
    let j = b.length - 1;

    while (i >= 0 || j >= 0) {
        let d1 = i >= 0 ? a[i] - '0' : 0;
        let d2 = j >= 0 ? b[j] - '0' : 0;

        sum += d1 * d2;
        i--;
        j--;
    }

    return sum;
}

console.log(sumOfProducts(4,5))