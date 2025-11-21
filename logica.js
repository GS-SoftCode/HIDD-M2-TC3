function generateAlias(name, lastName) {
    let alias = (name.substring(0, 2) + lastName.substring(0, 2)).toLowerCase();

    aliasDB.push({
        nombre: name,
        apellido: lastName,
        alias: alias
    });

    return alias
}

function showAll() {
    let lista = "";
    for (let i = 0; i < aliasDB.length; i++) {
        lista += aliasDB[i].alias + "<br>";
    }
    document.getElementById("listaBD").innerHTML = lista;
}

function showAlias() {
    let name = document.getElementById("nombre").value;
    let lastName = document.getElementById("apellido").value;
    document.getElementById("resultado").textContent = "Tu alias es: " + generateAlias(name, lastName);
    showAll();
}