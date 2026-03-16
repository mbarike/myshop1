import React, { useEffect, useState } from 'react'

const Utilisateurs = () => {

    const url = "https://jsonplaceholder.typicode.com/users"

    const [utilisateurs, setUtilisateurs] = useState([])

    useEffect(() => {
        fetch(url)
        .then(response => response.json())
        .then(data => setUtilisateurs(data))
    }, [])

    return(
        <div>
            <h2>Liste des utilisateurs</h2>

            {utilisateurs.map((user) => (
                <div key={user.id}>
                    <p>{user.name}</p>
                    <p>{user.email}</p>
                </div>
            ))}

        </div>
    )
}

export default Utilisateurs