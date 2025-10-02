/*
ID Names:
    inputEmailX - Email input box
    inputPassX - Password input box
    inputShowPassX - Show password
    inputRememberX - Remember login
    logInButtonX - Button in HTML
    displayResultX - Empty div, login confirmation or failure
*/

// ==================== GET===================

const logInButtonX = document.querySelector("#logInButtonX");


// ==================== MODIFY FUNCTION ===================

function logInFormX(event){
    event.preventDefault(); // "event" is depricated but it functions
    console.log("[BUTTON CLICKED]");

    // Input Email / Input Password
    const inputEmailX = document.querySelector("#inputEmailX").value;
    console.log(`[FOUND inputEmailX] ${inputEmailX}`);
    const displayInputEmailX = document.createElement("p");
    displayInputEmailX.textContent = inputEmailX;

    const inputPassX = document.querySelector("#inputPassX").value;
    console.log(`[FOUND inputPassX] ${inputPassX}`);
    const displayInputPassX = document.createElement("p");
    displayInputPassX.textContent = inputPassX;

    // ===== COMMENT OUT UNTIL THERE IS ENOUGH CODE FOR IT TO FUNCTION
    // ===== CHECKBOX DOES NOT WORK WITHOUT IF/AND STATEMENTS
    // const inputShowPassX = document.querySelector("#inputShowPassX").value;
    // console.log(`[FOUND inputShowPassX]`);
    //
    // const inputRememberX = document.querySelector("#inputRememberX");
    // console.log(`[FOUND inputRememberX]`);

    // Add to page
    const displayResultX = document.querySelector("#displayResultX");
    console.log(`[FOUND displayResultX]`);

    displayResultX.appendChild(displayInputEmailX);
    displayResultX.appendChild(displayInputPassX);

    const successfulLoginX = document.createElement("p");
    const failedLoginX = document.createElement("p");

    successfulLoginX.textContent = `You have successfully logged into ${inputEmailX}`;
    failedLoginX.textContent = `Email or password is wrong.`;

    if (inputEmailX !== "" && inputPassX !== ""){
        displayResultX.appendChild(successfulLoginX);
    } else {
        displayResultX.appendChild(failedLoginX);
    }

}

// ==================== SEND ====================

logInButtonX.addEventListener("click", logInFormX);