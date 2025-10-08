// --- Directions
// Given a string, return the character that is most
// commonly used in the string.
// --- Examples
// maxChar("abcccccccd") === "c"
// maxChar("apple 1231111") === "1"


// common string questions 
// What is the most common character in the string ? 
// Does string A have the same characters as string B ? 
// Does the given string have any repeated characters in it ? 

const maxChar = (str) => {
    const charObj = {}
    let max = 0
    let char = ""
    
    for(let char of str) {
        if(charObj[char]) {
            charObj[char] += 1 
        } else {
            charObj[char] =  1
        }
    }
    
    
    Object.entries(charObj).forEach(([key, value]) => {
        if (value > max) {
            max = value;
            char = key;
        }
    })
    
    return char;
}