// npm - global command, comes with node
// npm --version
 
// local dependencies = use it only in this particulat project
// npm i <packageName>

// global dependencies - use it in any project
// npm install -g <packageName>
// sudo npm install -g <packageName> (mac)

// package.json - manifest file (stores important info about project/package)
// manual approach (create package.json in the root, create properties etc)
// npm init (step by step press enter to skip)
// nom init -y (everything default)

const _ =  require('lodash');

const items = [1, [2, [3, [4]]]]
const newItems = _.flattenDeep(items)
console.log(newItems)
