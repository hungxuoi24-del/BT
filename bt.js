let number = Number(prompt("Nhập vào một số nguyên n:"));
if(number % 2 === 0){
    console.log(`${number} là số chẵn`)
}else{
    console.log(`${number} là số lẻ`)
}
if(number > 0){
    console.log(`${number} là số dương`)
    for(let i = 1; i <= number; i++){
        console.log(i)
    }
}else if(number < 0){
    console.log(`${number} là số âm`)
    console.log(`${number} là giá trị không hợp lệ để tạo dãy số`)
}else{
    console.log(`${number} bằng 0`)
    console.log(`${number} là giá trị không hợp lệ để tạo dãy số`)
}
