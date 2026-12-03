let user = {
nmae: "Maga",

}


// find()- перебирает лементы массива и возврошает элемент по условии
let arr = ["Киви", "апельсин", "Банан"]

//
console.log(arr.find((item) => item == "апельсин"));


let cars = ["bmw", "mercedes", "Audi"]

console.log(cars.find((item) => item == "Audi"));



let fruit = arr.find((item, index, array)=>{
    console.log(index);
    console.log(array);
    
    
   
    return item == "апельсин"
})


console.log(fruit);



// filter() - ищет элементы  из массива и возврощает все что совподает с условием 



let arr2 = ["Киви", "апельсин", "Банан"]
////          0          1          2

let fruitFilter = arr2.filter((item)=> item == "Банан" ||  item == "апельсин" )
console.log(fruitFilter);



let arr6 = ["Samsung", "Apple", "Redmi", "nokia", ]

let smartphones = arr6.filter((item)=> item == "Samsung" || item == "Apple" || item == "nokia")
console.log(smartphones);






// map()- перебирает элементы массива  и возврощает новый массив 


let arr3 = ["Киви", "апельсин", "Банан"]
console.log(arr3);

let newArray= arr3.map((item)=>{
    return "Фрукт:" + item
})

console.log(newArray);



/**
 reduce

Методы arr.reduce и arr.reduceRight используются для вычисления какого-нибудь единого значения на основе всего массива.

Функция применяется по очереди ко всем элементам массива и «переносит» свой результат на следующий вызов.
 */


let number  = [22, 1, 2, 7, 6, 2, 1, 5]

let result = number.reduce((sum, item) => sum + item, 0);


console.log(result);

