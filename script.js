let form = document.querySelector('#mainform')

form.addEventListener('submit',(e)=>{
    e.preventDefault()

    let height =Number(document.querySelector('#num').value)/100;
    let weight=Number(document.querySelector('#weight').value)

    let bmi=Number((weight/(height**2)).toFixed(2));

    let result=document.querySelector('#result')

    if(bmi<18){
        result.innerHTML=`your bmi value is ${bmi},you r under weight`
        result.style.color="orange"
    }

    else if(bmi<=24){
        result.innerHTML=`your bmi value is ${bmi},you r normal weight`
         result.style.color="green"
    }

    else if(bmi<30){
        result.innerHTML=`your bmi value is ${bmi},you r over weight`
         result.style.color="yellow"
    }
    else{
        result.innerHTML=`your bmi value is ${bmi},you r obese`
         result.style.color="red"
    }
})