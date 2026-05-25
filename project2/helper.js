//Function to get element by id
function get(id){
  return document.getElementById(id);
}

//Function to generate Chart (accepts data, id of div for chart, and chart type)
function displayChart( data, chart_id, chart_type ){
  // Ensure D3 and C3 libraries are loaded
  if (typeof d3 === 'undefined') {
    console.error("D3 library is not loaded. Make sure d3.js is included before c3.js.");
    return;
  }
  if (typeof c3 === 'undefined') {
    console.error("C3 library is not loaded. Make sure c3.js is included before this script.");
    return;
  }
  
  let config = {
    bindto: `#${chart_id}`,
    data: {
      columns: data,
      type: chart_type
    },
    size: {
      width: 600,
      height: 400
    }
  };
  
  // For pie charts, add names mapping for each series
  if (chart_type === 'pie'){
    config.data.names = Object.fromEntries(
      data.map(item => [item[0], item[0]])
    );
  }
  
  return c3.generate(config);
}