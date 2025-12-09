"use strict";

/* JavaScript Practice Challenge - Dynamic Booking Form
    Your Name: [Insert Your Name]
    Date: [Insert Date]
*/

window.addEventListener("load", function () {
  // **YOUR TASK 10:** Call the 'updateSummary' function when the page loads to initialize the cart display.
    updateSummary();
  // **YOUR TASK 11:** Attach an event listener to the ticketType select element. 
  // The event should be 'change', and it should call the 'ticketTypeTest' function for validation.
    document.getElementById("ticketType").addEventListener("change", ticketTypeTest);
  // **YOUR TASK 12:** Attach 'blur' event listeners to the following elements, making each one call the 'updateSummary' function:
  // - Full Name input ('nameBox')
  // - Email input ('emailBox')
  // - Promo Code input ('promoBox')
  // - Quantity input ('qtyBox')
   document.getElementById("nameBox").addEventListener("blur", updateSummary);
   document.getElementById("emailBox").addEventListener("blur", updateSummary);
   document.getElementById("promoBox").addEventListener("blur", updateSummary);
   document.getElementById("qtyBox").addEventListener("blur", updateSummary);
  // **YOUR TASK 13:** Attach a 'change' event listener to the Lunch Package checkbox ('lunchCB'), 
  // making it call the 'updateSummary' function.
  document.getElementById("lunchCB").addEventListener("change", updateSummary);
}); 

// **YOUR TASK 14:** Define the 'ticketTypeTest' function to perform custom validation on the ticket selection.
function ticketTypeTest() {
  var ticketSelect = document.getElementById("ticketType");

  // Check if the selected index is 0 (the default "Select a Package" option).
  // If true, use setCustomValidity() to display a message.
  // If false, clear the custom validity message.
  if (ticketSelect.selectedIndex === 0){
    ticketSelect.setCustomValidity("Please select a Package");
  } else {
    ticketSelect.setCustomValidity("");
  }
}

// **YOUR TASK 15:** Define the 'updateSummary' function to read form values, calculate the total, and update the summary table.
function updateSummary() {
  // --- 1. Get Ticket Cost and Name ---
  let ticketCost = 0; 
  let ticketChoice = "No selection"; 
  let ticketSelect = document.getElementById("ticketType");
  let selectedIndex = ticketSelect.selectedIndex;

  // Retrieve the selected option's value (cost) and text (name) only if a valid index is selected (index > 0).
    if (selectedIndex > 0) {
        ticketChoice = ticketSelect.options[selectedIndex].text;
        ticketCost = parseFloat(ticketSelect.options[selectedIndex].value);
    }
  // --- 2. Get Quantity and Lunch Cost ---
  // Retrieve the ticket quantity from the input box.
  let quantity = parseFloat(document.ticketForm.ticketQuantity.value) || 0; // Initialize quantity
  
  let lunchCost = 0; 
  let lunchChoice = "No"; 

  // Check if the lunch checkbox is checked (using .checked property). If it is, update lunchChoice and set lunchCost to 25.
    var lunchb = document.getElementById("lunchCB");
    if(lunchb.checked) {
        lunchChoice = "Yes";
        lunchCost = 25;
    }
  // --- 3. Calculate Total Cost ---
  // Total cost = (Ticket Cost * Quantity) + (Lunch Cost * Quantity)
  let totalCost = 0; // Calculate total cost
  totalCost = (ticketCost * quantity) + (lunchCost * quantity);
  lunchCost = lunchCost * quantity;
  // --- 4. Update Summary Table ---
  // Update the Name and Email fields from the form using .textContent.
    document.getElementById("sumName").textContent = document.ticketForm.fullName.value;
    document.getElementById("sumEmail").textContent = document.ticketForm.email.value
  // Update Ticket Type, Quantity, and Lunch Package fields.
    document.getElementById("sumTicketType").textContent = ticketChoice;
    document.getElementById("sumQuantity").textContent = quantity;
    document.getElementById("sumLunch").textContent = lunchChoice + "($" + lunchCost + ")";
  // Update the Total cost, formatted as currency (e.g., using 'en-US' locale for dollars).
  document.getElementById("sumTotal").textContent = totalCost.toLocaleString("en-US" , 
    {style: "currency", currency: "BZD"}
  );
}