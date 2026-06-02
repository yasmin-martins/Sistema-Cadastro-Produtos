import { useState } from "react";
function App() {

  const [products, setProducts] = useState([
    { nome_do_produto: "Camisa Harry Potter", preco: "89,90",  descricao: "Camiseta Pedra Filosofal"},
    { nome_do_produto: "Camiseta Homem-Aranha", preco: "79,90",  descricao: "Com grandes poderes vem um grande estilo."},
    { nome_do_produto: "Camisa Sauron", preco: "95,00",  descricao: "Um estilo para governar todos"},
    { nome_do_produto: "Camisa Dragon Ball Z", preco: "79,90",  descricao: "Camisa Dragon Ball Z"},
    { nome_do_produto: "Camisa Crash Bandicoot", preco: "69,90",  descricao: "Camiseta Uka Uka"},
    { nome_do_produto: "Caneca do Harry Potter",  preco: "59,90", descricao: "Caneca do Harry Potter"  },
    { nome_do_produto: "Caneca Senhor dos Anéis", preco: "59,90",  descricao: "Caneca Senhor dos Anéis"},
    ]);
  const [nome_do_produto, setnome_do_produto] = useState("");
  const [preco, setpreco] = useState("");
  const [descricao, setdescricao] = useState(""); 
  const [editarIndex, setEditarIndex] = useState(null);

function Cadastrar(){
  const newProduct = { nome_do_produto, preco, descricao};

    if(nome_do_produto.trim() === "" || preco.trim() === "" || descricao.trim() === "") 
      {alert("Preencha todos os campos!");
      return;
      }

    if (editarIndex !== null) {
      const novaLista = [...products];
      novaLista[editarIndex] = newProduct;
      setProducts(novaLista);
      setEditarIndex(null);
      } 
    else {
      setProducts([...products, newProduct]);
      }

    setnome_do_produto("");
    setpreco("");
    setdescricao("");
  }

function Editar(index) {
  const productToEdit = products[index];
    setnome_do_produto(productToEdit.nome_do_produto);
    setpreco(productToEdit.preco);
    setdescricao(productToEdit.descricao);
    setEditarIndex(index);
  }

function Delete(index) {
  const novaLista = products.filter(
    (produto, i) => i !== index
  );
  setProducts(novaLista);
  }

return (
    <>
<div>
      <h1>Sisyphus</h1>

      <input type="text" placeholder="Nome do produto" value={nome_do_produto} onChange={(e) => setnome_do_produto(e.target.value)} />

      <input type="text" placeholder="Preço" value={preco} onChange={(e) => setpreco(e.target.value)} />

      <input type="text" placeholder="Descrição" value={descricao} onChange={(e) => setdescricao(e.target.value)} />

      <button onClick={Cadastrar}> {editarIndex !== null ? "Salvar Alterações" : "Cadastrar"}</button>
</div>

<h2>Produtos cadastrados</h2>

<table border="1">
  <thead>
    <tr>
      <th>Produto</th>
      <th>Preço</th>
      <th>Descrição</th>
      <th>Ações</th>
    </tr>
  </thead>
  <tbody>
    {products.map((produto, index) => (
      <tr key={index}>
        <td>{produto.nome_do_produto}</td>
        <td>R$ {produto.preco}</td>
        <td>{produto.descricao}</td>
        <td>
          <button onClick={() => Editar(index)}>Editar</button>
          <button onClick={() => Delete(index)}>Excluir</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
    </>
    );
}

export default App;