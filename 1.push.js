// extend array prototype with a custom method named 'myPush'
Array.prototype.myPush = function (item) {
    // get the current length of the array, ensuring it's treated as unsigned integer
    const n = this.length >>> 0;
    this[n] = item; // assign the new item to the next available index
    this.length = n+1; // update the array's length to reflect the newly added item
    return this.length; // return the new length of the array, mimicking the native push behavior
}

const arr = [1, 2, 3, 4, 5];
arr.myPush(6);
console.log(arr); [1, 2, 3, 4, 5, 6];
