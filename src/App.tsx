import { EntityCard } from "./components/EntityCard"
import "./App.css"
import {useEffect, useState} from "react"
import {api} from "./api/api"
import type { IPeglinOrbs } from "./types"

export default function App() {
    const [peglinOrbs, setPeglinOrbs] = useState<IPeglinOrbs[]>([])
    const [error, setError] = useState<null | string>(null)
    const [isLoading, setIsLoading] = useState(false)
    useEffect(() => {
        setError(null)
        setIsLoading(true)
        const load = async () => {
        try {
            const res = await api.getPeglinOrbs()
            setPeglinOrbs(res.data)
        } catch (error) {
            console.error(error)
            setError("Что-то пошло не так")
        } finally {
            setIsLoading(false)
        }
    } 
        load()
    }, [])
    return (
        <div className="layout">
            <header className="top">
                <h1>Мои сущности</h1>
                <span className="pill">Количество</span>
            </header>

            <main>
                {error && <p className="error">Ошибка: {error}</p>}
                {isLoading && <p className="hint">Загрузка...</p>}
                {peglinOrbs.length === 0 && <p className="hint">Добавьте сущность</p>}
                <div className="grid">
                    {peglinOrbs.map(() =>(
                    <EntityCard />
                    ))}
                </div>
            </main>
        </div>
    )
}
