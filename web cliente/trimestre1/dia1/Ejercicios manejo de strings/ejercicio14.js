function crearPalabra(params,num) {
    let abc='q,w,e,r,t,y,u,i,o,p,a,s,d,f,g,h,j,k,l,ñ,z,x,c,v,b,n,m';
    let array = abc.split(',')
    let resultado='';
    let erNum=0;
    let erNum2;
    while (erNum<3) {
        erNum=0;
        erNum2=(Math.floor(Math.random()*27));
        resultado+=array[erNum2];
        for (let index = 0; index < resultado.length; index++) {
            
            if (resultado.charAt(index)==params){
                erNum++;
            }
        }
    }
    return resultado.toLocaleUpperCase();
}

let palabra='d';

console.log(crearPalabra(palabra,3));