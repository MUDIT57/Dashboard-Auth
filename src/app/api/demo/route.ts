
let liveValue:number;

setInterval(()=>{
    liveValue=Math.random()*1000;
},1000)

export function GET(){
    const data={
        message:"This is Next.js demo API",
        time:new Date().toISOString(),
        value:liveValue
    } 
    return Response.json(data);
}