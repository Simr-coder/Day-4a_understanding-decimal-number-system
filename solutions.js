process.stdin.on('data',(chunk)=>{
    main(chunk.toString())
})
//1. Split Number into Digits
// function main(input){
//     let num=parseInt(input)
//     let arr=[]
//     while(num>0)
//     {   arr.push(num%(10))
//         num=(num-(num%10))/10
//         //OR
//         // num=Math.floor(num/10)

//     }
//     arr.reverse()
//     console.log(arr);
// }

// 2.Remove the Decimal Point Mathematically
// function main(input){
//     let num=Number(parseFloat(input).toPrecision(13))
//     console.log({num});
//     //  let concat=Math.floor(num)* (10**()) +(num%1)
    
//     while((num%1) != 0){
//         num=(num*(10)).toPrecision(13)
//     }
//     console.log(num);
// }

// 3.Separate Whole and Fractional Parts of a Number
// function main(input){
//  let num=Number(parseFloat(input).toPrecision(13))

//     const fractPart=Number((num%1).toPrecision(13))
//     const wholePart=Number(num-fractPart)
//     console.log({wholePart,fractPart});
// }

// 4.Count Whole and Fractional Digits Separately
// function main(input){
//  let num=Number(parseFloat(input).toPrecision(13))
// let num2=num
//     const fractPart=Number((num%1).toPrecision(13))
//     let wholePart=Number(num-fractPart)
//     let wholePartCount=0
//     let fractCount=0
//     while(wholePart>0){
//         wholePart=(wholePart-(wholePart%10))/10
//         wholePartCount++
//     }
//     while((num2%1)!=0){
//         num2=(num2*10).toPrecision(13)
//        fractCount++
//     }
//     console.log({wholePartCount,fractCount});
// }

//5.Generate a Decimal Number from Whole and Fractional Digits
function main(input){
 let [arr1,arr2]=input.split(' ')
arr1=arr1.split(',').reverse()
arr2=arr2.split(',')


    let fractPart=0, wholePart=0
    arr1.forEach((num,i)=>wholePart+=num*(10**i))
    arr2.forEach((num,i)=>fractPart+=(num/(10**(i+1)))) //yaha par precision lgane s kya garbari ho rhi h
  
    console.log(wholePart,fractPart.toPrecision(13));
    console.log('num:',wholePart+fractPart);
}

