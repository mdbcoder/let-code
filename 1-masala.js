/**
 * @return {null|boolean|number|string|Array|Object}
 */
Array.prototype.last = function () {
  if (0 < this.length) {
    return this[this.length - 1];
  } else {
    return -1;
  }
};

const arr = [];
arr.last(); // 3
console.log(arr.last());
