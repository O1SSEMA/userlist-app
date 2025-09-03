import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  // useEffect pour récupérer les données dès le montage du composant
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des utilisateurs :", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Liste des Utilisateurs</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {listOfUser.map((user) => (
          <li
            key={user.id}
            style={{
              border: "1px solid #ddd",
              margin: "10px 0",
              padding: "10px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{user.name}</h3>
            <p>
              <strong>Email :</strong> {user.email}
            </p>
            <p>
              <strong>Téléphone :</strong> {user.phone}
            </p>
            <p>
              <strong>Société :</strong> {user.company.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;

