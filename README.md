# 📦 Inventory Control System (DOM Master Challenge)

This is a practical project developed to consolidate fundamental concepts of DOM (Document Object Model) manipulation and programming logic using pure JavaScript.

## 🚀 Project Objective
The main goal was to build an interactive list application that simulates a simple inventory control, allowing users to add products dynamically to the screen while enforcing strict data validation rules.

## 🛠️ Technologies Used
* **HTML5:** Page structure and input elements.
* **JavaScript (ES6):** Dynamic element manipulation and validation logic.

## 🧠 Logic & Key Learnings Applied
During the development of this challenge, the logic was broken down and implemented across four main stages:

1. **Dynamic Data Capture:** Utilizing `querySelector` to monitor click events (`addEventListener`) and capture values typed into the input field.
2. **Empty Field Validation:** Applying the `.trim()` method to strip involuntary whitespace, combined with conditional structures (`if` statements with `return`) to prevent inserting empty items.
3. **Duplicate Item Prevention:** Creating an internal "memory list" (Array) combined with the `.includes()` method to check if a product already exists in the inventory before rendering it.
4. **Adaptive DOM Manipulation:** Generating HTML elements from scratch using `document.createElement('li')` and embedding them structurally via `appendChild`.

## ⚙️ How to Run the Project
1. Clone or download the files from this repository.
2. Open the `index.html` file directly in any web browser.
3. Type an item name and click the add button to test the validations!
