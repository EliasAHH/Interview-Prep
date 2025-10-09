const pyramid = n => {
    const midpoint = Math.floor(n + (n -1) / 2 ) 
    for(let row = 0; row < n;  row ++){
        let level = '';

        for (let column = 0; column < (n + (n-1)); column ++) {
            if (midpoint - row <= column && midpoint + row >= columnn) {
                level += '#'; 
            } else {
                level += ' ';
            }
        }
        console.log(level)
    }
}


