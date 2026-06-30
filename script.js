let users = JSON.parse(localStorage.getItem("users")) || [];

let count =
    users.length > 0
    ? Math.max(...users.map(user => user.userId)) + 1
    : 1;

let income = 0;
let expense = 0;
let balance = 0;

let existing_ID = null;

document.querySelector("#btnn")
.addEventListener("click", function(e){

    e.preventDefault();

    const Description =
        document.querySelector("#description").value;

    const Amount =
        document.querySelector("#amount").value;

    const Type =
        document.querySelector("#TransactionType").value;

    if(!Description || !Amount){
        alert("Enter all transaction details.");
        return;
    }

    if(existing_ID != null){

        users = users.map(function(user){

            if(user.userId == existing_ID){

                return {
                    ...user,
                    Description,
                    Amount,
                    Type
                };
            }

            return user;
        });

        existing_ID = null;
    }

    else{

        let newUser = {
            userId: count,
            Description,
            Amount,
            Type,
            Date: new Date().toLocaleDateString()
        };

        users.push(newUser);

        count++;
    }

    saveToLocalStorage();

    clearForm();

    render();
});

function render(){

    income = 0;
    expense = 0;
    balance = 0;

    let tbody = document.querySelector("tbody");

    tbody.innerHTML = "";

    let searchText =
        document.querySelector("#searchBox")
        .value
        .toLowerCase();

    let filteredUsers = users;

    if(searchText){

        filteredUsers = users.filter(function(user){

            return user.Description
                .toLowerCase()
                .includes(searchText);
        });
    }

    filteredUsers.forEach(function(user){

        let tr = document.createElement("tr");

        if(user.Type === "Expense"){

            expense += Number(user.Amount);

            tr.innerHTML = `
                <td>${user.Description}</td>

                <td style="color:#ef4444;font-weight:700;">
                    - ₹${user.Amount}
                </td>

                <td>
                    <span class="expense-badge">
                        Expense
                    </span>
                </td>

                <td>${user.Date}</td>

                <td>
                    <button class="btn btn-primary btn-sm"
                    onclick="updateUser(${user.userId})">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button class="btn btn-danger btn-sm"
                    onclick="deleteUser(${user.userId})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            `;
        }

        else{

            income += Number(user.Amount);

            tr.innerHTML = `
                <td>${user.Description}</td>

                <td style="color:#22c55e;font-weight:700;">
                    + ₹${user.Amount}
                </td>

                <td>
                    <span class="income-badge">
                        Income
                    </span>
                </td>

                <td>${user.Date}</td>

                <td>
                    <button class="btn btn-primary btn-sm"
                    onclick="updateUser(${user.userId})">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button class="btn btn-danger btn-sm"
                    onclick="deleteUser(${user.userId})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            `;
        }

        tbody.append(tr);
    });

    balance = income - expense;

    calculating();

    updateTransactionCount();
}

function clearForm(){

    document.querySelector("#description").value = "";

    document.querySelector("#amount").value = "";

    document.querySelector("#TransactionType").selectedIndex = 0;
}

function deleteUser(id){

    users = users.filter(function(user){

        return user.userId != id;
    });

    saveToLocalStorage();

    existing_ID = null;

    render();
}

function updateUser(id){

    let selectedUser = users.find(function(user){

        return user.userId == id;
    });

    document.querySelector("#description").value =
        selectedUser.Description;

    document.querySelector("#amount").value =
        selectedUser.Amount;

    document.querySelector("#TransactionType").value =
        selectedUser.Type;

    existing_ID = id;
}

function calculating(){

    document.querySelector("#income").innerHTML =
        `₹${income}`;

    document.querySelector("#expense").innerHTML =
        `₹${expense}`;

    document.querySelector("#balance").innerHTML =
        `₹${balance}`;
}

function saveToLocalStorage(){

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );
}

function updateTransactionCount(){

    document.querySelector("#transactionCount").innerHTML =
        `Entries : ${users.length}`;
}

document.querySelector("#searchBox")
.addEventListener("input", function(){

    render();
});

render();