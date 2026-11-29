let filterOffFlag=true;
let alertCount=0;
export function threatenedStatus(specie){
    const conservation = specie?.conservation;
    if (conservation === null || conservation === undefined) {
        return 'Unknown';
    }
    return Object.keys(conservation).length > 0 ? 'Yes' : 'No';
}
export function openPanel(){
    document.getElementById(
        "aurin-sidebar").style.display = "block";
    document.getElementById(
        "map-viewport").className = "viewport";
    document.getElementById(
        "panel-open").style.display = "none";
}
export function toggleFilter(){
    if(alertCount===0) {
        alertCount++;
        alert("Filters will be shown on Map");
    }
    else{
        alertCount++;
    }
    if(filterOffFlag){
        document.getElementById("filter-link").innerHTML="Hide Map Filters";
        document.getElementById(
            "landUse").style.display = "block";
        document.getElementById(
            "landUse-label").style.display = "block";
        document.getElementById(
            "protectionStatus").style.display = "block";
        document.getElementById(
            "protectionStatus-label").style.display = "block";
    }
    else {
        document.getElementById("filter-link").innerHTML="View Map Filters";
        document.getElementById(
            "landUse").style.display = "none";
        document.getElementById(
            "landUse-label").style.display = "none";
        document.getElementById(
            "protectionStatus").style.display = "none";
        document.getElementById(
            "protectionStatus-label").style.display = "none";
    }
    filterOffFlag=!filterOffFlag;
}

window.openPanel = openPanel;
window.toggleFilter = toggleFilter;