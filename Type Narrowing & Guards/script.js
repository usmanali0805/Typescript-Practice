// Q1
function PrintValue(val) {
    // Q2
    if (typeof val === 'string') {
        console.log(val.toUpperCase());
    }
    else {
        if (typeof val === 'number') {
            console.log(val.toString());
        }
    }
}
PrintValue('Usman');
PrintValue(252525);
function userin(per) {
    if ("name" in per) {
        console.log("Hn bhai hy name props mein");
    }
    if ("email" in per) {
    }
    else {
        console.log("nhi hy bhai email props mein");
    }
}
userin({ name: 'usman', password: 445 });
