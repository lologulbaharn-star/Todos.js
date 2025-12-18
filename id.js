const findUsers =async () => {
    try{
const ar = await fetch(`https://jsonplaceholder.typicode.com/users`);
const br = await ar.json();
console.log(br);
    }
    catch(error){
    console.log("error");  

    }
}

findUsers()




const findUsers2 = () => {
  const v = fetch(`https://jsonplaceholder.typicode.com/users`).then((val) => {
    return v.jason()
    }).then((val) => {
       v = val
    }).catch((error) =>{
    console.log.("error")
    });
    
}
findUsers2()

