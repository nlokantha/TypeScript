// inference example
const doubleFunc = (n) => n * 2;
//explict return for exported/public functions
export function toTitle(s) {
    return `Hello ${s}`;
}
function booleanToNumber(b) {
    if (b)
        return 1;
    return 0;
}
async function loadCountInfered() {
    return 42;
}
loadCountInfered().then(count => console.log(count));
