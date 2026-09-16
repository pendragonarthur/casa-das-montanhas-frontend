import Link from "next/link"

export default function NavBar(){
    return(
        <nav className="fixed top-0 w-full flex justify-between items-center px-6 py-4 bg-[#14100C] text-[#EDE6D6] font-work-sans">
          <div>
          <Link href={`#hero`} className="font-bold">Casa das Montanhas</Link>
          </div>
          <div className="flex gap-6">
            <Link href={`#about`}>A casa</Link>
            <Link href={`#hospedagemeventos`}>Hospedagem e eventos</Link>
            <Link href={`#features`}>Galeria</Link>
            <Link href="">Faça sua reserva</Link>
          </div>
          <div className="border-1 border-[#EDE6D6] px-4 py-2">
            <Link href="">Consultar datas</Link>
          </div>
        </nav>
    )
}