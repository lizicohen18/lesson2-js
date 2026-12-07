//part a
function square(n)
{
    return n*n;
}
function greet(name, greeting="שלום")
{
    return `${greeting} ${name}`;
}
console.log(greet("דנה") );
console.log(greet("דנה", "בוקר טוב") );
function calculate(a, b, operation)
{
    return operation(a,b);
}
console.log(calculate(5,6,(x,y)=> x + y));