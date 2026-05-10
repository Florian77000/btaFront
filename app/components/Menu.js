import Link from "next/link"

export default function Menu() {
    return (
        <div className='flex flex-col justify-between w-70 text-center border-r-1'>
            <div className="flex flex-col">
                <Link href='/test'>Dashboard</Link>
                <Link href='/test'>Ajout sortie</Link>
                <Link href='/test'>Historique</Link>
                <Link href='/test'>Statistiques</Link>
                <Link href='/test'>Objectif</Link>
            </div>
            <div>
                <h2>Profil</h2>
            </div>
      </div>
    )
}