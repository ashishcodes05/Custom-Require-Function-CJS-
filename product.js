
function product(...nums){
    return nums.reduce((acc, curr) => acc * curr);
}

export default product;