import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://taskflow-back-vof8.onrender.com/tasks", {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Não foi possível carregar as tarefas.");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Resposta inesperada da API.");
        if (!controller.signal.aborted) setTasks(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });

    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setError(false);
    setAttempt((value) => value + 1);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >
      <h1>TaskFlow v1.0.1</h1>

      <div style={{ marginTop: "20px" }}>
        {error ? (
          <>
            <p role="alert">Não foi possível carregar as tarefas.</p>
            <button type="button" onClick={retry}>Tentar novamente</button>
          </>
        ) : tasks === null ? (
          <p role="status">Carregando tarefas…</p>
        ) : tasks.length === 0 ? (
          <p role="status">Nenhuma tarefa encontrada.</p>
        ) : null}
        {tasks?.map((task) => (
          <div
            key={task.id}
            style={{
              background: "#1e293b",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "10px"
            }}
          >
            {task.title}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
