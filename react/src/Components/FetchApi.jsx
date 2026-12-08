import React, { useState, useEffect } from "react";

function FetchApi() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/todos")
      .then((response) => response.json())
      .then((data) => setData(data.todos));
  }, []);

  return (
    <div>
      <h2>To-Do Component</h2>

      <table>
        <thead>
        <tr>
            <th>Id</th>
            <th>Todo</th>
            <th>Completed</th>
            <th>UserId</th>
            </tr>
        </thead>

    <tbody>
{
    data.map((todos) => {
        return (
        <tr key={todos.id}>
            <td>{todos.id}</td>
            <td>{todos.todo}</td>
            <td>{todos.completed}</td>
            <td>{todos.userId}</td>
        </tr>
     );
 })
}
    </tbody>
</table>       
    </div>
  );
}

export default FetchApi;