Personal Income and Expenses Tracker
A simple web-based application for recording income and expenses, calculating the available balance, and reviewing spending by category.
Project Overview
The Personal Income and Expenses Tracker helps users maintain a record of money received and money spent. Users can add transactions, view transaction history, delete entries, and check an automatically updated financial summary.
Features
- Add income and expense transactions.
- Enter the transaction amount, date, and category.
- View transactions in a transaction history table.
- Delete transactions when needed.
- Automatically calculate total income, total expenses, and available balance.
- View a category-wise summary.
- Load sample expense data from a JSON file.
Technologies Used
- HTML – Structures the web page, form, summary cards, and tables.
- CSS – Styles the layout, colours, forms, buttons, and tables.
- JavaScript – Handles form events, input validation, transaction operations, and calculations.
- JSON and Fetch API – Used to load sample transaction data.
Project Files
Personal-Income-Expense-Tracker/
├── index.html
├── style.css
├── script.js
└── sample-expenses.json
Keep any additional files used by your project in the repository as well.
How to Run the Project
1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open index.html using the Live Server extension.
4. Add an income or expense transaction using the form.
5. View the updated transaction history and summary.
Note: Use Live Server when loading sample data with the Fetch API. Opening the HTML file directly may prevent the browser from loading the JSON file.
Calculation
Available Balance = Total Income − Total Expenses
Sample Output
The application displays:
- Total Income
- Total Expenses
- Available Balance
- Transaction History
- Category-wise Summary
Future Enhancements
- Monthly and yearly reports.
- Charts to visualize spending.
- Export reports to PDF or CSV.
- Search and filter transactions.
Author
Name: M. DEEKSHITHA
Branch: CSE
Project: Personal Income and Expenses Tracker
