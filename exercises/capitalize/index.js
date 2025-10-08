const capitalize = (str) => { 

    let arrOfString =  str.split(' ').map( s => {
        if( s !== ' ') {
            return s[0].toUpperCase() + s.slice(1)
        }
    })
    

     return arrOfString.join(' ');

}