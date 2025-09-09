
let student = {};

function saveInfo() {

    let stName = document.getElementById("student").value;
    let stSubject = document.getElementById("subject").value;

    student = {
        myName: stName,
        mySubject: stSubject
    }
    document.getElementById("output").innerHTML = "Student Saved Successfully."

}

function showInfo() {
    let stName = document.getElementById("student").value;
    let abbr = myName.slice(0,2);
    let stSubject = document.getElementById("subject").value;

    let fName = student.myName.toUpperCase();




    document.getElementById("output").innerHTML =
        "Name: " + fName + "<br>" +
        "Short Name (first 3 letters):" + threeLetter + "<br>" +
        "Favorite Subject: " + stSubject + "<br>" +
        "Length of Subject Name: " + lengthSub + "<br>" +
        "Random Score:" + randomNo + "<br>" +
        "Whole Object: " + wholeObj;
}