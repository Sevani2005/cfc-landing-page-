function out(){
    let a = 0;
    return function in1(){
        a++;
        return a;
    }
}

let a1 = out();
console.log(a1());