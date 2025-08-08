const fs = require('fs');
console.log('1');
fs.readFile('./content/first.txt', 'utf8', (err, result)=>{
    if (err) throw err;

    const first = result;
    console.log('2');
    fs.readFile('./content/second.txt', 'utf8', (err, result)=>{
        if (err) throw err;
    
    const second = result;
    console.log('3');
    fs.writeFile('./content/result-async2.txt', "Here is the result" + first + second, {flag : "a"}, (err)=>{
        if (err) throw err;
    })
    })
})
console.log('Done')