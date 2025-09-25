//document.querySelector("#red").onclick=function(){ 
   // document.querySelector("#demo").style.color="red";
//}
//document.querySelector("#green").onclick=function(){
   // document.querySelector("#demo").style.color="green";
//}
//document.querySelector("#yellow").onclick=function(){
   // document.querySelector("#demo").style.color="yellow";
//}

//=================================================

document.querySelectorAll(".pen").forEach(function(item){
    item.onclick=function(){
        document.querySelector("#demo").style.color=item.dataset.colorr;
        document.querySelector("#demo").style.textAlign=item.dataset.align;
    }
})

//========================================================

document.querySelector("#form-valedd").addEventListener("submit",function(event){
    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");

    if(works==""){
        alert("Enter your value")
        event.preventDefault();
    }else{

        var myli = document.createElement("li");
        myli.innerHTML= works;
        result.append(myli);
        document.querySelector("#works").value =' ';
        event.preventDefault();
    }

})