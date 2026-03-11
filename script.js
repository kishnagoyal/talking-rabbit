let data=[];

document.getElementById("csvFile").addEventListener("change", function(e){

const file = e.target.files[0];

Papa.parse(file,{

header:true,

complete:function(results){

data = results.data;

}

});

});

function analyze(){

let question = document.getElementById("question").value.toLowerCase();

let revenues = data.map(r => parseInt(r.Revenue));
let regions = data.map(r => r.Region);

let answer = "";

if(question.includes("highest") || question.includes("max")){

let max = Math.max(...revenues);
let index = revenues.indexOf(max);

answer = regions[index] + " generated the highest revenue: " + max;

}

else if(question.includes("lowest") || question.includes("min")){

let min = Math.min(...revenues);
let index = revenues.indexOf(min);

answer = regions[index] + " generated the lowest revenue: " + min;

}

else if(question.includes("total")){

let total = revenues.reduce((a,b)=>a+b,0);

answer = "Total revenue across all regions is: " + total;

}

else if(question.includes("average") || question.includes("avg")){

let total = revenues.reduce((a,b)=>a+b,0);
let avg = total / revenues.length;

answer = "Average revenue is: " + avg.toFixed(2);

}

else{

answer = "Try asking about highest, lowest, total, or average revenue.";

}

document.getElementById("answer").innerText = answer;

drawChart();

}

function drawChart(){

let labels = data.map(r=>r.Region);
let revenue = data.map(r=>parseInt(r.Revenue));

const ctx = document.getElementById("chart");

new Chart(ctx,{

type:"bar",

data:{
labels:labels,
datasets:[{
label:"Revenue",
data:revenue
}]
}

});

}