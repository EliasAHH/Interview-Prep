const reverseInt = (int) => {
    const reversed = int.toString().split('').reverse().join('');
    // Math.sign(int) is used to handle negative numbers properly as well as positive numbers. It will check to see if the number is less than zero and it will multiply by -1 if so. 
    return parseInt(reversed) * Math.sign(int);
}