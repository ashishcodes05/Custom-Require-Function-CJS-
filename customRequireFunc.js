const { b } = loadModule('./Math.js');
console.log(b)

function loadModule(path){ //Our Own require Function
    const fs = require('fs');
    const fileContent = fs.readFileSync(path).toString();
    return (function(send){
        eval(fileContent);
        return send;
    }({}))
}