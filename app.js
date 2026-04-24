

var getmin = document.querySelector("#min")
var getsec = document.querySelector("#sec")
var getmsec = document.querySelector("#msec")

var jsmin = 0;
var jssec = 0;
var jsmsec = 0;
var amber;
function start() {
        start.disabled = true; 
    amber = (
        setInterval(function () {
            jssec++
            getsec.innerHTML = jssec
            jsmsec = 0;



            if (jsmsec >= 100) {
                jsmsec++
                getsec.innerHTML = jssec
                jsmsec = 0
            }
            else if (jssec >= 59) {
                jsmin++
                getmin.innerHTML = jsmin
                jssec = 0

            }
        }, 10

        )
    )


}



function stop(){

clearInterval(amber)


}
function reset(){
jsmin=0;
jsmsec=0;
jssec=0;
getmin.innerHTML=jsmin
getsec.innerHTML=jssec
getmsec.innerHTML=jsmsec
clearInterval(amber)
}