// var selectCompany = ["IOS" , "Android" , "Apple" , "Samsung"];

// document.write("<select>")
// for(var i = 0 ; i < selectCompany.length;i++){
//     document.write("<option value = " + selectCompany [i] + " > " +selectCompany[i] + "</option>")
// }

// document.write("</select>")


// var smitCourses = [
//     ["HTML" , "CSS" , "JS" , "React" , "React Native"],
//     ["GD" , "UI/UX" , "Logo Design"],
//     ["Python" , "AI" , "Data Science" , "Machine Learning"]
// ]

// document.write("Data is = " + smitCourses [0] [3] + "</br>")
// document.write("2nd Data is  = " + smitCourses [2] [1])

// for(var i = 0 ; i < smitCourses.length ; i++){
//     document.write("Course List : "+ (i+1) + smitCourses[i]+"</br>")
//     for(var j = 0 ; j <smitCourses[i].length ; j++){
//         document.write("Module No : " +j + "Subject : " + smitCourses[i] [j] + "</br>")
//     }
//     document.write("<hr/>")
// }


// i              j                smit[i]          smit[j]
// 0              0                (5)              smit[0][0]  HTML
// 0              1                                 smit[0][1]  CSS
// 0              2                                 smit[0][2]  JS

// NESTED LOOP EXAMPLE


// var input = +prompt("Enter Course Number : ");
// var coursesName = []
// var moduleNameList = []
// for(var i = 0 ; i <input; i++){
//     var nameCourse = prompt("Enter Course Name");
//     coursesName.push(nameCourse)
// }

// for(var j = 0; j < coursesName.length ; j++){
//     var moduleNo = +prompt("Enter Module No of : " +coursesName[j]);
//     var moduleNameList[j] = []
//     for(var k = 0 ; k < moduleNo ; k++){
//         var moduleName = prompt("Enter Module Name : " + k + " : ");
//         document.write("Courses Name : " + coursesName);
//     }
// }


// NESTED LOOP EXAMPLE

var input = +prompt("Enter Course Number : ");
var coursesName = []
var moduleNamesLsit =[]

//ARRA STORE COURSE NAME
for (var i = 0; i < input; i++) {
    var nameCourse = prompt("Enter Course Name ")
    coursesName.push(nameCourse)
}

//COURSE NAME MA MODULE INSERT
for(var j=0;j<coursesName.length;j++){
    document.write("Course  name : "+coursesName[j]+"</BR>")
    var moduleNo = prompt("Enter Module No of "+coursesName[j])
     moduleNamesLsit[j] = []; 
    for(var k=0;k<moduleNo;k++){
        var moduleName = prompt("Enter Module Name : "+k+ " :")
        moduleNamesLsit[j].push(moduleName)
    }
}

// COURSE NAME OR COURSE MODULE SHOW
for(var i=0;i<coursesName.length;i++){
    document.write("<h1>Course Name : "+coursesName[i]+"</h1>")
    document.write("<select>")
    document.write("<option selected disabled >Select Module<option>");
    for(var j=0;j<moduleNamesLsit[i].length;j++){
        document.write("<option>"+moduleNamesLsit[i][j]+"</option>");
    }
    document.write("</select>")
}



// EXAMPLE 2

var shopNames =["ABC store","Pizza Store","CoffEE Makers"]
var ShopList = [
    ["Buger","Pizza","Cold Drink"],
    ["SMALL PIZZA","LARGE PIZZA","Medium Pizza"],
    ["Black Coffee","Coffee"]
]
for(var i=0;i<shopNames.length;i++){
    document.write("Store Name  " +shopNames[i])
    document.write("<table border='2'>")
    for(var j=0;j<ShopList[i].length;j++){
        document.write("<tr>")
        document.write("<td>Item No "+(j+1)+"</td>")
        document.write("<td>Value : "+ShopList[i][j]+"</td>")
        document.write("</tr>")
    }
    document.write("</table>")

}


