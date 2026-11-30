"use strict";
/*    JavaScript 7th Edition
      Chapter 9
      Chapter case
      
      Eating Well in Season Retrieving Data from Local Storage
      Author: 
      Date:   
      
      Filename: js09c.js
 */

// Eating Well Preference Keys
const keys = ["name", "email", "phone", "address", "city", "state", "zip", "allergies", "frequency", "size"];

for (let value of keys) {
      const newRow = document.createElement("tr");

      // Display the storage key
      const keyCell = document.createElement("td");
      keyCell.textContent = `${value[0].toUpperCase()}${value.slice(1)}:`;
      newRow.appendChild(keyCell);

      // Display the key value
      const keyValue = document.createElement("td");
      keyValue.textContent = localStorage.getItem(value);
      newRow.appendChild(keyValue);

      // Append each key=name pair as a table row
      document.getElementById("prefTable").appendChild(newRow);
}

// Remove Eating Well keys when the Remove Preference button is clicked
document.getElementById("removePrefBtn").onclick = function () {
      for (let item of keys) {
            localStorage.removeItem(item);
      }
}