import './styles.css'

const currentYear = new Date().getFullYear()
export default function Rodape(){
    return (
        <footer className="footer">
            <p> Doces Maria</p>
            <p>&copy;{currentYear} - Todos os direitos</p>
        </footer>
    )
}