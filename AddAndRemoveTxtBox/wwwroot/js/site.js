
function checkRow(button) {
    const row = button.closest('.row');
    const input = row.querySelector('input');
    const value = input.value.trim();

    if (value === "") {
        alert("Please enter your user name");
        input.focus();
        return;
    }

    alert("Hello Mr/Ms " + value);
}

function addRow(button) {
    const row = button.closest('.row');
    const clone = row.cloneNode(true);

    const input = clone.querySelector('input');
    if (input) input.value = "";

    const oldDelete = clone.querySelector('.deleteColor');
    if (oldDelete) oldDelete.remove();

    const deleteDiv = document.createElement('div');
    deleteDiv.classList.add('col-1');
    deleteDiv.innerHTML = `
        <button type="button" class="btn btn-danger button deleteColor" onclick="deleteRow(this)">
            <i class="fa-solid fa-circle-xmark"></i>
        </button>
    `;

    const addCol = clone.querySelector('.addColor').closest('.col-1');
    addCol.insertAdjacentElement('afterend', deleteDiv);

    const buttons = clone.querySelectorAll('button');
    buttons.forEach(btn => {
        if (btn.classList.contains('tickColor')) {
            btn.onclick = function () { checkRow(this); };
        } else if (btn.classList.contains('addColor')) {
            btn.onclick = function () { addRow(this); };
        } else if (btn.classList.contains('deleteColor')) {
            btn.onclick = function () { deleteRow(this); };
        }
    });

    document.getElementById('rowsContainer').appendChild(clone);
}

function deleteRow(button) {
    const row = button.closest('.row');
    const container = document.getElementById('rowsContainer');
    container.removeChild(row);
  
}