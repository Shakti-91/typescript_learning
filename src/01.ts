function greeting(fname:string){
   console.log({fname})
}

greeting("shakti");

function sum(a:number,b:number){
    console.log(a+b);
}

sum(2,3)

function lala(fn:()=>void){
   const lalaid= setInterval(fn,1000);
   setTimeout(()=>{
    clearInterval(lalaid)
   },5000);
}

lala(()=>{
 console.log("hello jii");
})
