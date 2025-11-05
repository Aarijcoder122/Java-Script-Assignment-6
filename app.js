// Chp 17-20

// Q:1

// Emptyarray = [[]]

// Q:2

// multidimensional_array = [ [1234] , [1012], [2101] ]
// document.write(multidimensional_array[0],"<br>")
// document.write(multidimensional_array[1],"<br>")
// document.write(multidimensional_array[2],"<br>")

// Q:3

// for( i=1; i<11; i++ ){
//     document.write(i,"<br>")
// }

// Q:4

// var table = +prompt("Enter Your Table Number")
// var tablelength = +prompt("Enter Your Table length")
// document.write("Multliplication Table Of ",table,"<br>")
// document.write("length ",tablelength,"<br>")
// for( i=1; i<=tablelength ; i++){
//     document.write( table," x ",i," = ", (table*i),"<br>" )
// }

// Q:5

// fruits = ["apple","banana","mango","orange","strawberry"]
// document.write(fruits[0],"<br>")
// document.write(fruits[1],"<br>")
// document.write(fruits[2],"<br>")
// document.write(fruits[3],"<br>")
// document.write(fruits[4],"<br><br>")

// for( i=0; i<5; i++ ){
//     document.write("Element at Index ",i, " is ",fruits[i],"<br>")
// }

// Q:6

// (a)
// document.write("<b>Counting</b><br><br>")
// for( i=1; i<16; i++ ){
// document.write(i," , ")
// }

// (b)
// document.write("<b> Reverse Counting</b><br><br>")
// for ( i=10; i>0; i--){
//     document.write(i,"<br>")
// }

// (c)
// document.write("<b> Even Number </b><br><br>")
// for ( i=0; i<=20; i+=2){
//     document.write(i,"<br>")
// }

// (d)
// document.write("<b> Odd Number </b><br><br>")
// for ( i=1; i<=20; i+=2){
//     document.write(i,"<br>")
// }

// (e)
// document.write("<b> Series </b><br><br>")
// for ( i=2; i<=20; i+=2){
//     document.write(i,"k<br>")
// }

// Q:7
// var a = ["cake","apple pie","cookie","chips","patties"]
// var srch = prompt("Welcome To ABC Bakery What Would You Like To Order Sir/Mam?")
// srch.toLowerCase
// var ind = a.indexOf(srch)
// if ( ind >= 0 ){
//     document.write(srch," is avaialble at Index ",ind," in our bakery")
// }else{
//     document.write("We are sorry. ",srch," is not available in our bakery")
// }

// Q:8

// var A = [24,53,78,91,12]
// document.write(A,"<br>")
// var largest = A[3]
// for ( i=1; i<A.length; i++){
//     if(A[i] = largest){
//     }
// }

// document.write("The Largest Number is : ",largest)

// Q:9

// var A = [24,53,78,91,12]
// document.write(A,"<br>")
// var smallest = A[4]
// for (i = 1; i<A.length; i++){
//     if(A[i] = smallest){
//     }
// }

// document.write("The Smallest Number is : ",smallest)

// Q:10

// for( i=5; i<101; i+=5 ){
//     document.write(i,", <br>")
// }