const vowels = (str) => {
    let vowelsArr = ['a', 'e', 'i', 'o', 'u'];
    let count = 0;
    
    for(let i = 0; i < str.length; i++) {
        if(vowelsArr.find(v => v === str[i].toLowerCase()))
            count ++ 
    }
    return count;
}
