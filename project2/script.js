//Data Source: https://data.cityofnewyork.us/Public-Safety/Bureau-of-Fire-Investigations-Fire-Causes/ii3r-svjz/about_data
//global variables
let data, info, output;

async function init(){
  let link = "mvc.json"; //https://data.cityofnewyork.us/resource/h9gi-nx95.json?$limit=200";
  try {
    info = await fetch(link);
    if (!info.ok) {
      throw new Error(`Failed to load ${link}: ${info.status} ${info.statusText}`);
    }
    data = await info.json();
    console.log(`Loaded ${data.length} records from ${link}`);
    // Display the first default chart automatically on page load
    accidentsByBorough();
  } catch (error) {
    console.error('Error loading data:', error);
  }
}

async function accidentsByBorough(){
  if(!data){
    await init();
  }
  //Variables to keep count of accidents by borough
  let q = 0, bk = 0, bx = 0, m = 0, s = 0, other = 0;

  //Tallying the count of accidents by borough
  for(let i = 0; i < data.length; i++){
    let accident = data[i];
    if(accident.borough == "Queens"){
      q++;
    }else if(accident.borough == "Manhattan"){
      m++;
    }else if(accident.borough == "Brooklyn"){
      bk++;
    }else if(accident.borough == "Bronx"){
      bx++;
    }else if(accident.borough == "Staten Island"){
      s++;
    } else {
      other++;
    }
  }

  //Creating data for chart (as array of arrays) with 1st position of array being label
  let chartData = [
    ["QUEENS",q],
    ["MANHATTAN",m],
    ["BROOKLYN", bk],
    ["BRONX", bx],
    ["STATEN ISLAND", s],
  ];

  if (other > 0) {
    chartData.push(["OTHER", other]);
  }

  //Retrieving chart type from user's selection of drop-down
  let chartType = get("chartType").value;  
  
  //Generate and display chart
  displayChart(chartData,"chart",chartType);
}



// Render the same data as a pie chart (explicitly uses 'pie' type)
async function accidentsByCauseFireDescription(){
  if(!data){
    await init();
  }

  let s = 0, sw = 0, t = 0;

  for(let i = 0; i < data.length; i++){
    if( data[i].cause_fire_description == "Smoking (Cigarette/Cigar)"){
      s++;
    }else if(  data[i].cause_fire_description == "Incendiary - Ignitable Liquid"){
      sw++;
    }else if(  data[i].cause_fire_description == "Holiday Lighting"){
      t++;
    }
  }

  let chartData2 = [
    ["Smoking (Cigarette/Cigar)",s],
    ["Incendiary - Ignitable Liquid",sw],
    ["Holiday Lighting",t],
  ];

  displayChart(chartData2,"chart","pie");
}