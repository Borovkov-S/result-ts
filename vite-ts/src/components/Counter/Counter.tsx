//Пример типизации React-компонентов

import type { JSX, ReactNode } from "react";
import type { User } from "../../types";

interface CounterProps {
    name: string;
    user: User | null
    id: number| string
    children?: ReactNode
    attributes?: string
}

export function Counter({ name, id, attributes, user, children}: CounterProps): JSX.Element {
    return (
        <div>
            <h1>Counter {id}</h1>
            <p>{user?.name}</p>
            <p data-id={attributes} >{name}</p>
            {children}
        </div>
    );
}
