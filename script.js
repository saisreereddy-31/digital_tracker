function addHabit(){

let habitName = document.getElementById("habitInput").value.trim();

if(habitName === ""){
alert("Enter a habit");
return;
}

let table = document.getElementById("habitTable")
.getElementsByTagName("tbody")[0];

let row = table.insertRow();

let cell = row.insertCell(0);
cell.innerText = habitName;

for(let i=0;i<7;i++){

let dayCell = row.insertCell(i+1);
dayCell.innerHTML = '<input type="checkbox">';

}

document.getElementById("habitInput").value="";

}


function calculateProgress(){

let day = document.getElementById("daySelect").value;

let table = document.getElementById("habitTable");

let rows = table.getElementsByTagName("tbody")[0].rows;

let total = rows.length;
let completed = 0;

for(let i=0;i<rows.length;i++){

let checkbox = rows[i].cells[day].querySelector("input");

if(checkbox.checked){
completed++;
}

}

let percent = 0;

if(total>0){
percent = Math.round((completed/total)*100);
}

document.getElementById("percentage").innerText =
"Progress: " + percent + "%";

document.getElementById("progressFill").style.width =
percent + "%";

let message="";

if(percent==100){
message="Excellent! All habits completed!";
}
else if(percent>=70){
message="Great work!";
}
else if(percent>=40){
message="Keep improving!";
}
else{
message="Try to do more habits!";
}

document.getElementById("message").innerText=message;

}