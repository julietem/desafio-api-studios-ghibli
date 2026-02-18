import { Link } from "react-router-dom"

export const Header = () => {
    return (
        <header className=" flex flex-col items-center justify-center p-4">
            <Link to="/" className="text-2xl font-bold text-black hover:text-black mb-5 mt-5"> Studio Ghibli</Link>
        </header>
    )
}