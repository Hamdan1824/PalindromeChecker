function check(){
    let input = document.getElementById("input").value;
    let word="";

    for(let i=input.length-1;i>=0;i--){
        word=word+input[i];
    }
    let result=document.getElementById("result");
    if(!input){
        result.textContent="Please enter a word";
        result.style.color="orange";
    }
    else if(input===word){
        result.textContent=input+" is a palindrome word";
        result.style.color="green";

    }
    else if(!isNaN(input)){
        result.textContent="You added a number in the word mistakenly: "+input;
    }
    else{
        result.textContent=input+" is not a palindrome word";
        result.style.color="red";

    }
    
}