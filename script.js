function addLeave() {

    let name = document.getElementById("employeeName").value;
    let status = document.getElementById("leaveStatus").value;

    if(name === ""){
        alert("Please enter employee name");
        return;
    }

    let table = document.getElementById("leaveList");

    let row = table.insertRow();

    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);

    cell1.innerHTML = name;
    cell2.innerHTML = status;

    document.getElementById("employeeName").value = "";
}

function filterEmployee() {

    let filter = document.getElementById("filterName").value.toUpperCase();

    let table = document.getElementById("leaveList");
    let rows = table.getElementsByTagName("tr");

    for(let i=0; i<rows.length; i++) {
        let firstCell = rows[i].getElementsByTagName("td")[0];

        if(firstCell){
            let text = firstCell.textContent || firstCell.innerText;

            if(text.toUpperCase().indexOf(filter) > -1){
                rows[i].style.display = "";
            } else {
                rows[i].style.display = "none";
            }
        }
    }
}