import { useState, type MouseEvent } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { Counter } from "./components";
import "./App.css";
import { useUser } from "./context";

function App() {
    const [count, setCount] = useState(0);
    const { user, createUser } = useUser();

    const handleClick = (event: MouseEvent<HTMLDivElement | HTMLButtonElement>) => {
        console.log(event)
        setCount((count) => count + 1);
        createUser({
            name: "John",
            email: "sem123@mail.ru",
            password: "12344321",
            id: "123qwe",
        });
    };

    return (
        <>
            <div>
                <a href="https://vite.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://react.dev" target="_blank">
                    <img
                        src={reactLogo}
                        className="logo react"
                        alt="React logo"
                    />
                </a>
            </div>
            <h1>Vite + React</h1>
            <Counter user={user} name={"vite + react"} id={123} />
            <div className="card">
                <button onClick={handleClick}>count is {count}</button>
                <p>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </p>
            </div>
            <p className="read-the-docs">
                Click on the Vite and React logos to learn more
            </p>
        </>
    );
}

export default App;
