import { useState, useEffect } from "react"
import './UserGit.css'

export default function GitUsers() {
    const [usuarios, setUsuarios] = useState([]);

    async function buscarUsuarios() {
        const resposta = await fetch ("https://api.github.com/users");
        const dados = await resposta.json();
        setUsuarios(dados);
    }
    useEffect(() => {
        buscarUsuarios()
    }, []);
    
    return (
        <div style={{padding: "20px"}}>
            <h2>Lista de Usários do Git Hub (API)</h2>
            <ul>
                {usuarios.map(usuario => (
                    <li className="profile_users" key={usuario.id}>{usuario.login} <img className="image_avatar" src={usuario.avatar_url}/></li>
                ))}
            </ul>
        </div>
    );

}