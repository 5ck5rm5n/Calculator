
document.addEventListener('DOMContentLoaded', () =>{

    let currentInput = "";
    let previousInput = "";
    let operator = "";
    let isNewInput = false;

     const colors = [
        "#f94144", "#f3722c", "#f8961e", "#f9844a", "#f9c74f",
        "#90be6d", "#43aa8b", "#577590", "#277da1", "#4d908e",
        "#b5179e", "#7209b7", "#3a0ca3", "#4361ee", "#4895ef"
        ];



    const calculator = document.querySelector("#container");

    const buttons = document.createElement("div");
    buttons.classList.add("buttons");
    calculator.appendChild(buttons);

    //////////////////////For Digits////////////////////////
    
    const digits = ['1','2','3','4','5','6','7','8','9','0','.'];

    const numBtn = digits.map((digit, index) =>{
        
        const btn = document.createElement('button');
        btn.textContent = digit;
        btn.classList.add('button');
        btn.style.setProperty('--bg', colors[index % colors.length]);
        btn.classList.add('colorful');

        buttons.appendChild(btn);

        btn.addEventListener('click', () => appendNum(digit));

        return btn;

    });
    
    function appendNum(number){
        if(number === '.' && result.textContent.includes('.')){
            return;
        }
        if(result.textContent === '0' || result.textContent === 'ERROR' || isNewInput){
            result.textContent = number;
            isNewInput = false;
        }else{
            result.textContent += number;
        }
        currentInput = result.textContent.replace(previousInput + ' ' + operator);
    }

    ///////////////////////For Clear Fn///////////////////////////////

    const clearScreen = document.createElement('button'); 
    clearScreen.textContent ='C';
    clearScreen.classList.add('button');
    buttons.appendChild(clearScreen);

    clearScreen.addEventListener('click', clearDisplay);

    
    function clearDisplay(){
        result.innerHTML = '0';
        isNewInput = true;
    }

    ////////////////////////For Equal Button/////////////////////////////////
    const equal = document.createElement('button'); 
    equal.textContent ='=';
    equal.classList.add('button');
    buttons.appendChild(equal);

    equal.addEventListener('click', getEqual);

    function getEqual(){

        const num1 = parseFloat(previousInput);
        const num2 = parseFloat(currentInput);

        let answer =     operator === '+' ? num1 + num2 :
                         operator === '-' ? num1 - num2 :
                         operator === '*' ? num1 * num2 :
                         operator === '/' ? (num2 !== 0 ? num1 / num2 : "ERROR") : 
                         'ERROR';

        if(isNaN(answer)){
            result.textContent = "ERROR";
            return;
        }

        result.textContent = answer;
        currentInput = answer;
        operator = ''
        isNewInput = true;

       
    }

    //////////////////////////For Operator/////////////////////////////////////

    const sign = document.createElement("div");
    sign.classList.add("operator");
    calculator.appendChild(sign);

    const op = ['+','-','*','/'];

    op.forEach((op, index) =>{
        const operator = document.createElement('button');
        operator.textContent = op;
        operator.classList.add('button');
        operator.classList.add('button', 'colorful');
        operator.style.setProperty('--bg', colors[(index + digits.length) % colors.length]);
        sign.appendChild(operator);

        operator.addEventListener('click', () => handleOperator(op));
    });

    
   
     function handleOperator(op){
       if(previousInput && operator && !isNewInput){
        const num1 = parseFloat(previousInput);
        const num2 = parseFloat(currentInput);

        let answer = operator === '+' ? num1 + num2 :
                    operator === '-' ? num1 - num2 :
                    operator === '*' ? num1 * num2 :
                    operator === '/' ? (num2 !== 0 ? num1 / num2 : "ERROR"):
                    'ERROR';
            
            if(isNaN(answer)|| answer === 'ERROR'){
                result.textContent = "ERROR";
                previousInput = '';
                currentInput = '';
                operator = '';
                isNewInput = true;
                return;
            }

            result.textContent = answer;
            previousInput = answer;
            currentInput = '';
       }else{
        previousInput = result.textContent;
       }
       operator = op;
       isNewInput = true;
       result.textContent = previousInput + ' ' + operator;
      
    }


    //////////////////For Undo Fn////////////////////////////////////////
    const undoBtn = document.createElement('button');
    undoBtn.textContent = '←';
    undoBtn.classList.add('button');
    buttons.appendChild(undoBtn);

    undoBtn.addEventListener('click', handleUndo);

    function handleUndo(){

        let current = result.textContent;

        if(current.length <= 1 || current === 'ERROR'){
            result.textContent = '0';
        }else{
            result.textContent = current.slice(0, -1);
        }
        currentInput = result.textContent.replace(previousInput + ' ' + operator, '');
    }

    /////////////////////Animation for buttons///////////////

    const allButtons = document.querySelectorAll('.button');

    allButtons.forEach((btn, index) =>{
        setTimeout(() => {
            btn.classList.add("show");
        }, index * 100);
    });
   
   ///////////////////////Outer Div///////////////////////////

    const outer = document.querySelector("#outer");
    const result = document.getElementById("result");
    outer.insertBefore(calculator, outer.result);


   

    


});



//  function selectOperation(operation){

//     let operation = prompt(`Choose Operation: + - * /`).replace(/\s+/g, "");

//         if(operation === "+"){

//             let num1 = Number(prompt("First Number:"));
//             let num2 = Number(prompt("Second Number:"));

//             function add(num1,num2){
//                 return num1 + num2;
//             }

//             let result = add(num1,num2);
//             console.log(result);

//         }else if(operation === "-"){

//             let num1 = Number(prompt("First Number:"));
//             let num2 = Number(prompt("Second Number:"));

//             function add(num1,num2){
//                 return num1 - num2;
//             }

//             let result = add(num1,num2);
//             console.log(result);

//         }else if(operation === "*"){

//             let num1 = Number(prompt("First Number:"));
//             let num2 = Number(prompt("Second Number:"));

//             function add(num1,num2){
//                 return num1 * num2;
//             }

//             let result = add(num1,num2);
//             console.log(result);

//         }else if(operation === "/"){

//             let num1 = Number(prompt("First Number:"));
//             let num2 = Number(prompt("Second Number:"));

//             function add(num1,num2){
//                 return Math.floor(num1 / num2);
//             }

//             let result = add(num1,num2);
//             console.log(result);

//         }else{
//             alert("INVALID OPERATION")
//         }
//     }