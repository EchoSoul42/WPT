function factorial(num,callback){
    let fact=1;
    if(num >0){
        for(let i=num; i >=1 ;i--){
        fact=fact*i;   
    } 
    }
    return callback(fact)
    
}
factorial(5,(fact)=>{
    console.log("factorial is " + fact)
})