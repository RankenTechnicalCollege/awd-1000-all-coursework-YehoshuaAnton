"use strict";
/*    JavaScript 7th Edition
      Chapter 9
      Chapter case
      
      Eating Well in Season 
      Author: Yehoshua Anton
      Date:   11/25/2026
      
      Filename: js09b.js
 */
const contactInfoBox = document.getElementById("contactInfo");

// Retrieve the text of the query string
let queryString = location.search.slice(1);

// Replace the encoded characters in the query string
queryString = queryString.replace(/\+/g, " ");
queryString = decodeURIComponent(queryString);

// Split the field=name pairs into separate array items
const formData = queryString.split(/&/g);
for (let items of formData) {
      // Extract the field names and values
      const fieldValuePair = items.split(/=/);
      const fieldName = fieldValuePair[0];
      const fieldValue = fieldValuePair[1];

      // Create a label containing the field name
      const fieldLabel = document.createElement("label");
      // Instead of setting the textContent of fieldLabel to fieldName, which is all lowercase, call the toUpperCase function on the first element of the string fieldName and then slice the fieldName variable, returning everything except the first element
      fieldLabel.textContent = `${fieldName[0].toUpperCase()}${fieldName.slice(1)}:`;
      contactInfoBox.appendChild(fieldLabel);

      // Create a disabled input box with the field value
      const inputBox = document.createElement("input");
      inputBox.id = fieldName;
      inputBox.name = fieldName;
      inputBox.value = fieldValue;
      inputBox.disabled = true;

      contactInfoBox.appendChild(inputBox);
}

// Store data to local storage when the user signs up
document.getElementById("signupBtn").onclick = function() {
      // Data fields to be saved to local storage
      const formFields = document.querySelectorAll("#contactInfo input, input[type=radio], textarea");

      // Write each field name and vale to local storage
      for (let fields of formFields) {
            localStorage.setItem(fields.name, fields.value);
      }
}