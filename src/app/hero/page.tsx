export default function HeroSection(){
return (
    <section className="flex bg-[#2B2118] justify-center items-center min-h-screen px-6 py-20" id="hero">
        <div className="md:grid md:grid-cols-2 items-center gap-32">
            <div className="max-w-lg gap-6 flex flex-col">
                <span className="text-[#D9A237] font-work-sans">Joinville, Santa Catarina</span>
                <h1 className="font-bold text-5xl font-display text-[#EDE6D6]">
                    Casa das Montanhas
                </h1>
                <p className="text-[#EDE6D6]">
                No alto da rua Otto Eduardo Lepper, uma casa de dois andares em madeira escura e tijolo aparente, com piscina e mata aberta ao redor — para hospedar sua estadia ou receber seu evento.
                </p>
            </div>
            <div className="flex gap-6 flex-col max-w-md border-l pl-6 text-[#EDE6D6]">
                <span>Um só endereço, dois propósitos</span>
                <p>
                Alugamos a casa inteira para hospedagem por temporada e também para eventos particulares — casamentos pequenos, aniversários, retiros. Role a página para ver as duas formas de usar o espaço. 
                </p>
            </div>
        </div>
    </section>
)

}