
function findPosX(obj) {
    var curleft = 0;
    if (obj.offsetParent) {
        while (obj.offsetParent) {
            curleft += obj.offsetLeft
            obj = obj.offsetParent;
        }
    }
    else if (obj.x)
        curleft += obj.x;
    return curleft;
}

function findPosY(obj) {
    var curtop = 0;
    if (obj.offsetParent) {
        while (obj.offsetParent) {
            curtop += obj.offsetTop
            obj = obj.offsetParent;
        }
    }
    else if (obj.y)
        curtop += obj.y;
    return curtop;
}



function getDateTimeSettings(cal) {

    var winWidth = 250;
    var winHeight = 200;

    var imgLeft = findPosX(cal);
    var imgTop = findPosY(cal) + (winWidth / 2);

    //alert("loc: " + imgLeft + "; " + imgTop);

    return 'width=' + winWidth + ',height=' + winHeight
		    + ',top=' + imgTop + ',left=' + imgLeft
		    + ',scrollbars=no,location=no,directories=no,status=no,menubar=no,toolbar=no,resizable=yes';
}

function ON2PropertyExists(obj) {
    return (typeof (obj) != 'undefined');
}
function ON2SetTextBoxPositionToEnd(testBox) {
    if (testBox.createTextRange) {
        var FieldRange = testBox.createTextRange();
        FieldRange.moveStart('character', testBox.value.length);
        FieldRange.collapse();
        FieldRange.select();
    } else if ( testBox.setSelectionRange) {
        var pos = (testBox.value.length > 0) ? testBox.value.length : 0;
        testBox.setSelectionRange(pos, pos);
    }
    return false;
}

// This window pageshow listner is to counteract the spinner, which will
// display endlessly on backbutton bfcache loaded pages after Transaction Detail
// for Schedules, ActivitySearch or Dashboard
// see https://windsorsolutions.atlassian.net/browse/INTER-346
// This counteracts the spinner that starts after 300 ms of waiting,
// by canceling it's effects if it is loaded from bfcache
// spinner code cannot be modified directly as it lives in  ASP.NET AJAX client library
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        setTimeout(() => {
            var els = document.querySelectorAll('[id$="UpdateProgress"]');
            for (var i = 0; i < els.length; i++) { els[i].style.display = 'none'; }
        }, 400) // end timeout
    } // end event.persisted. 
    });
