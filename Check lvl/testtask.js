const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function getEven(n){
    return n % 2 === 0;
}

console.log(arr1.filter(getEven));