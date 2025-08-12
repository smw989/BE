const fs = require('fs')

console.log('Started first task')
// Check File Path!!
fs.readFile('./content/first.txt', 'utf8', (err, result) => {
    if (err) throw err;
    console.log(result);
    console.log('Completed First Task');
})
console.log("Start next task")