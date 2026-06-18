let dropdowns=document.querySelectorAll(".dropdown select");
let btn=document.querySelector(".btn");


for(select of dropdowns){
    for(currcode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currcode;
        newOption.value=currcode;
        select.append(newOption);
        if(select.name === "From" && currcode === "USD"){
            newOption.selected="selected";
        }else if(select.name === "To" && currcode === "INR"){
            newOption.selected="selected";
        }
       
    }
    select.addEventListener("change",(evt)=>{
       updateFlag(evt.target);
    });
     

}
const updateFlag=(element)=>{
    let currcode=element.value;
    let countrycode=countryList[currcode];
    let newsrc=`https://flagsapi.com/${countrycode}/flat/32.png`;
    let img= element.parentElement.querySelector("img");
    img.src=newsrc;
   
    

 };

 btn.addEventListener("click", async (evt) => {
    evt.preventDefault(); // Prevent the default form submission

    // Get selected currencies and amount
    const fromCurrency = document.querySelector(".basecurr").value;
    const toCurrency = document.querySelector(".targetcurr").value;
    let amount=document.querySelector(".amount input");
    let amVal=amount.value;
    if(amVal===""|| amVal<1){
        amount.value="1";
        amVal=1;
    }else if(isNaN(amVal)){
        document.querySelector(".output").innerText="Please Enter a Number";
        return;
        
    }
    try{
        const response=await fetch(`https://v6.exchangerate-api.com/v6/a8da5c3868a3eebe17a7555a/latest/${fromCurrency}`);
        const data=await response.json();

        if(data.result==="success"){
            const exchangerate=data.conversion_rates[toCurrency];
            const conAmount=amVal*exchangerate;
            console.log(exchangerate);
            document.querySelector(".output").innerText=conAmount+" "+toCurrency;
        }else{
            document.querySelector(".output").innerText="Error in fetching data";

        }

    }catch(error){
        console.error("error in conversion rate");
        document.querySelector(".output").innerText="Try again";


    }
     

 });

 let arrow= document.querySelector("#arrow");
 arrow.addEventListener("click",(evt)=>{
    let leftSelect = document.querySelector(".basecurr");
    let rightSelect = document.querySelector(".targetcurr");
    
    // Get the selected options
    let leftSelectedIndex = leftSelect.selectedIndex;
    let rightSelectedIndex = rightSelect.selectedIndex;
    
    // Swap the selected options
    leftSelect.selectedIndex = rightSelectedIndex;
    rightSelect.selectedIndex = leftSelectedIndex;
   updateFlag(leftSelect);
   updateFlag(rightSelect);


    
 });