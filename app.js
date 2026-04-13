//  push() → array oxiriga yangi element qo‘shadi
//  pop() → array oxiridagi elementni o‘chiradi
//  shift() → array boshidagi elementni o‘chiradi
//  unshift() → array boshiga yangi element qo‘shadi
//  includes() → array ichida element bor-yo‘qligini tekshiradi (true/false)
//  indexOf() → elementning indexini qaytaradi (topilmasa -1)
//  trim() → string boshidagi va oxiridagi bo‘sh joylarni olib tashlaydi
//  splice() → arraydan element qo‘shish, o‘chirish yoki o‘zgartirish

// push
// const arr = ['Suxrob','Abdulloh']

// console.log(arr.push('Dilshod'))
// console.log(arr)
// arr.pop()
// console.log(arr);


// const arrNum = [5,8,9]
// arrNum.push();

// const arrUnshift = [12,555,67,33]
// const arrShift = [12,555,67,33]
// arrShift.shift()
// arrUnshift.unshift(1588)
// console.log(arrUnshift)
// console.log(arrShift);

// 
// const arrSlice = [12,45,23,67,56,76,90,123,2345,567,89]
// arrSlice.forEach((arr) =>  {
// console.log(arr)
// })
// const indexCount = (n,m) => {
// 	for (let i = 0; i < arrSlice.length; i++) {
// 	if (i >= n && i <= m) {
// 		console.log(arrSlice[i])
// 	}
// }
// }
// indexCount(2,6)

const arrSlice = [12,45,23,67,56,76,90,123,2345,567,89]
arrSlice.splice(2,6)
console.log(arrSlice);
