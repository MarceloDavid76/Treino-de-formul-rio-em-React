import "./MyForm.css";

import { useState } from 'react'

const MyForm = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");
    const [escolha, setEscolha] = useState("");

    const xxxName = (e) => {
        setName(e.target.value);
    }

    const YYYSubmit =(e) => {
        e.preventDefault()
        console.log(name, email);


        // limpando o formulário
        setName("");
        setEmail("");
        setBio("");
        setEscolha("");
    }

    console.log (name, email, bio, escolha)

    

  return (
    <form onSubmit={YYYSubmit}>
        <div>
            <label htmlFor="name">Nome</label>
            <input 
            type="text" 
            name="name" 
            placeholder="Digite o seu nome"
            onChange= {xxxName}
            value={name}
            />
            
        </div>
        <label>
            <span>E-mail</span>
            <input type="text" 
            name="email" 
            placeholder="Digite seu e-mail" 
            onChange={(e)=> setEmail(e.target.value)}
            value={email}
            />
        </label>
        <label>
            <span>Bio:</span>
            <textarea 
                name="bio" 
                placeholder="Descrição do usuário"
                onChange={(e) => setBio(e.target.value)}
                value={bio}
                >
            </textarea>
        </label>
        <label>
            <span>Teste de select</span>
            <select name="escolha" 
            onChange={(e) => setEscolha(e.target.value)}
            value={escolha}>
                <option value="escolha1"> escolha 1</option>
                <option value="escolha2"> escolha 2</option>
                <option value="escolha3"> escolha 3</option>
            </select>
        </label>
        <input type="submit" value= "Enviar"/>
    </form>
  )
}

export default MyForm