"use strict"

runClock ();
setInterval(runClock, 1000);

function runClock() {
    var today = new Date();

    var loDate = today.toLocaleDateString();
    var loTime = today.toLocaleTimeString();

    var d25Date = nextDec25(today);
    d25Date.setHours(0);
    var days = (d25Date - today) / (1000 * 60 * 60 * 24);
    var hrs = (days - Math.floor(days)) * 24;
    var mins = (hrs - Math.floor(hrs)) * 60;
    var secs = (mins - Math.floor(mins)) * 60;

    document.getElementById("dd").innerHTML = Math.floor(days);
    document.getElementById("hh").innerHTML = Math.floor(hrs);
    document.getElementById("mm").innerHTML = Math.floor(mins);
    document.getElementById("ss").innerHTML = Math.floor(secs);
}

function nextDec25(currentDate) {
    let cYear = currentDate.getFullYear();
    let dDate = new Date ("December 25," + cYear);
    dDate.setFullYear(cYear);
    if ((dDate - currentDate) < 0) dDate.setFullYear(cYear + 1);
    return dDate;
 }
