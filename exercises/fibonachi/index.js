const fib = (n) =>  {
    const results = [0,1];
    
    for (let i = 2; i <= n; i++) {
        let a = results[i - 1];
        let b = results[i - 2];
        
        results.push(a+b)
    }
    return results[n]
}

// recursive 


const memoization = fn => {
    const cache = {};
    return function(...args) {
        if(cache[args]) {
            return cache[args];
        }

        const result = fn.apply(this, args);
        cache[args] =  result; 
        return result
    }
}
const slowfib = n => {
    if( n < 2 ) {
        return n;
    }

    return fib(n - 1) + fib(n - 2);
}