import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import Loader from "../common/Loader";
const Sellers = () => {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState("");
  // useEffect(() => {
  //  document.title = `Name is ${name}`;
  //   console.log("Component mount !");
  // }, []);
  useEffect(() => {
    fetchUsers();
    /* setIsLoading(true);
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setIsLoading(false);
      })
      .catch((e) => {
        setErrors(e.message);
        console.log("there is axios error", e);
        setIsLoading(false);
      });*/
  }, []);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      setUsers(res.data);
      setIsLoading(false);
    } catch (err) {
      setErrors(err.message);
      console.log("there is axios error", err);
      setIsLoading(false);
    }
  };
  const addUser = () => {
    const newUser = {
      name,
      id: users.length + 1,
    };
    setUsers([newUser, ...users]); //copy all new user into users
    axios
      .post("https://jsonplaceholder.typicode.com/users", newUser)
      .then((res) => {
        console.log(res);
        setUsers([res.data, ...users]);
      })
      .catch((err) => {
        setErrors(err.message);
        setUsers(users);
      });
  };
  return (
    <>
      <h3>Admin Sellers Page</h3>
      <input
        type="text"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <button onClick={addUser}>Add User</button>
      {isLoading && <Loader />}
      {errors && <em>{errors}</em>}
      {users.map((user) => {
        <p key={user.id}>{user.name}</p>;
      })}
    </>
  );
};

export default Sellers;
