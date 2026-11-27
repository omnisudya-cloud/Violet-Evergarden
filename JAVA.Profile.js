const nama ="Omni Sudya Joy";
let usia ="18"

let Biodata = document.getElementById ('Biodata');


function generatebiodata (){
    let generasi;

    if (usia > 10 && usia <= 18){
        generasi ='generasi remaja';
        
    } 
    else if ( usia > 18 && usia <= 30 ){
        generasi ='generasi Dewasa';
    }
    else if (usia > 30) {
        generasi ='kamu udah lewat batas usia'
    } 
    else if (usia > 2 && usia < 10) {
        generasi = 'generasi anak-anak'
    }
    else {
        generasi = 'generasi bayi'
    }
    return Biodata.innerHTML=generasi
}

console.log (nama)
console.log (usia)

generatebiodata();