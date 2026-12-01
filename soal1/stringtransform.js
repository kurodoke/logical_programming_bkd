const rules = ["U", "L", "R", "D"];


function stringTransformation(str, rule)
{

    if (!rule.construnctor === Array){
        console.log("invalid");
    }

    let i = 0

    let outputs = str
    while (i < rule.length){
        if (rule[i] === "U") {
            outputs = outputs.toUpperCase();
        }
        if (rule[i] === "L") {
            outputs = outputs.toLowerCase();
        }
        if (rule[i] === "R") {
            outputs = outputs.split("").reverse().join("");
        }
        if (rule[i] === "D") {
            outputs = outputs + outputs;
        }
        i++
    }

    return outputs
}


console.log(stringTransformation("abc", ["U", "R"]));