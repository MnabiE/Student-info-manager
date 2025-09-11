// the save student is working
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
// the show student info 
function showInfo() {
    let fName = student.myName.toUpperCase();
    let threeLetter = student.myName.slice(0, 3);
    let randomScore = Math.floor(Math.random() * 10) + 1;
    let lengthSub = student.mySubject.length;


    document.getElementById("output").innerHTML =
        "Name: " + fName + "<br>" +
        "Short Name (first 3 letters):" + threeLetter + "<br>" +
        "Favorite Subject: " + student.mySubject + "<br>" +
        "Length of Subject Name: " + lengthSub + "<br>" +
        "Random Score:" + randomScore + "<br>";
}