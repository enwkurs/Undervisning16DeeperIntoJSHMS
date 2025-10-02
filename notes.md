# Login Form Plan
Login Form:
1. Make in HTML
    - Label and Input for email/username
    - Label and Input for password
    - Checkbox for view password
    - Checkbox for 'remember me'
    - Send button for 'log in'
    - Div element that confirms login or fail message
2. GET button in JS
3. Set up an event listening for button
4. GET all elements and values into JS
    - Make variable to GET email input
    - Make variable to GET password input
    - Make variable to GET checkboxes
5. Make an element in JS that confirms or denies login success
    - Make a p element that displays the correct text for confirmation or login 
6. Process variables we made
    - GET values for input and checkbox elements
    - Use the textContent to send values to the site

---

# ID / Names / Mine
If it has a name with X, it is not native to JS. It is a name I have assigned.

**inputEmailX** - Email input box

**inputPassX** - Password input box

**inputShowPassX** - Show password

**inputRememberX** - Remember login

**logInButtonX** - Button in HTML

**displayResultX** - Empty div, login confirmation or failure

**logInFormX** - JS function for sending the login request

**displayInputEmailX displayInputPassX** - These send the ifnormation values of email and password to be displayed on the page

**successfulLoginX**

**failedLoginX**

---

# Checkboxes

```javascript
<label for="inputShowPassX inputRememberX">
    <input type="checkbox" name="inputShowPassX" id="inputShowPassX">
    <input type="checkbox" name="inputRememberX" id="inputRememberX">
</label>
```
You can add multiple names in `for=""` separated by spaces

- Form + Event Listener + Send usually means sending information and then being sent to a new page
- For the example, disable this with
    ```javascript
    event.preventDefault();
    ```
    - event is depricated but it still works?
    - Putting it in the () tells the script to accept event as a word even though it is depricated and it wants us to write 'e'

- Checkbox `.value` is a true/false that works with if/and statements

# If / And Statements

```javascript
    if (inputEmailX == " " && inputPassX == " "){
    displayResultX.appendChild(successfulLoginX);
}
    else {
    displayResultX.appendChild(failedLoginX);
}
```
- This tells the script that IF email or password is empty, THEN display the success or failed messages
    - These were defined as:
    ```javascript
    successfulLoginX.textContent = `You have successfully logged into ${inputEmailX}`;
    failedLoginX.textContent = `Email or password is wrong.`;
    ```
- For `inputEmailX == " "` remember that there needs to be a space between `" "`. `""` will not function.
