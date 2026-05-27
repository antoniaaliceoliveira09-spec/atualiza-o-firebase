const ref = db.ref("fornecedores");

let idcapturado = null;

$("#cancelar").hide();

$("#salvar").click(function () {

    let nome = $("#nome").val().toUpperCase();

    let cnpj = $("#cnpj").val();

    let email = $("#email").val().toLowerCase();

    let estado = $("#estado").val();

    if (nome === "" || cnpj === "" || email === "" || estado === "") {

        alert("Preencha todos os campos");

        return;
    }

    if (idcapturado) {

        ref.child(idcapturado).update({
            nome,
            cnpj,
            email,
            estado
        });

        idcapturado = null;

        $("#salvar")
            .text("Salvar")
            .attr("class", "btn btn-primary");

        $("#cancelar").hide();

        $("#status").text("");

    } else {

        ref.push({
            nome,
            cnpj,
            email,
            estado
        });
    }

    limpar();
});

ref.on("value", dados_tabela => {

    $("#lista").empty();

    $("#lista").append(`
        <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>CNPJ</th>
            <th>E-mail</th>
            <th>Estado</th>
            <th colspan="2">Opções</th>
        </tr>
    `);

    dados_tabela.forEach(registro => {

        let reg = registro.val();

        let id = registro.key;

        $("#lista").append(`
            <tr>

                <td>${id}</td>

                <td>${reg.nome}</td>

                <td>${reg.cnpj}</td>

                <td>${reg.email}</td>

                <td>${reg.estado}</td>

                <td>
                    <button class="btn btn-outline-danger btn-sm">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>

                <td>
                    <button 
                        class="btn btn-outline-warning btn-sm"
                        onclick="editar('${id}','${reg.nome}','${reg.cnpj}','${reg.email}','${reg.estado}')">

                        <i class="bi bi-pencil"></i>

                    </button>
                </td>

            </tr>
        `);
    });
});

function limpar() {

    $("#nome").val("");

    $("#cnpj").val("");

    $("#email").val("");

    $("#estado").val("SP");

    $("#nome").focus();
}

function editar(id, nome, cnpj, email, estado) {

    $("#nome").val(nome);

    $("#cnpj").val(cnpj);

    $("#email").val(email);

    $("#estado").val(estado);

    idcapturado = id;

    $("#cancelar").show();

    $("#salvar")
        .text("Atualizar")
        .attr("class", "btn btn-success");

    $("#status").text("Editando registro...");
}

$("#cancelar").click(function () {

    limpar();

    idcapturado = null;

    $("#cancelar").hide();

    $("#salvar")
        .text("Salvar")
        .attr("class", "btn btn-primary");

    $("#status").text("");
});