// function add(a,b,callback){
//       let sum=a+b;
//       callback(sum);
// }
// add(10,20,(result)=>{
//     console.log(result);
// })



// function cal(a,b,callback){
//     return callback(a,b)
// }
// function add(c,d){
//    return c+d;
// }
// function sub(c,d){
//    return c-d;
// }
// function mul(c,d){
//    return c*d;
// }
// console.log(cal(2,3,add));


function greet(name,callback){
   
   console.log("hello"+name)
   callback()

}
greet("Ayan",()=>{
   console.log("moring")
})

