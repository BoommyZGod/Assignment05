function postFunction(){
    var message = document.getElementById("message").value;

    if(document.getElementById("Reply1").innerText == "His Name :")
    {
       document.getElementById("Reply1").innerText = "His Name : " + message;
    }
    else if(document.getElementById("Reply2").innerText == "What position does he play? :")
    {
        document.getElementById("Reply2").innerText = "What position does he play? : " + message;
    }
    else
    {
        alert("No more space for reply");
    }

    document.getElementById("message").value = "";
}

function clearFunction(){
    document.getElementById("Reply1").innerText = "His Name :";
    document.getElementById("Reply2").innerText = "What position does he play? :";
    document.getElementById("message").value = "";
}
