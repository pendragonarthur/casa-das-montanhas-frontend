import Link from "next/link";

export type Uso =  'hospedagem' | 'eventos';

export type HospedagemEventosSectionProps = { 
    uso: Uso,
    setUso: React.Dispatch<React.SetStateAction<Uso>>,
}

export default function HospedagemEventosSection({uso, setUso} : HospedagemEventosSectionProps){
    return (
        <section className="min-h-screen px-6 py-20 bg-[#2B2118] flex items-center" id="hospedagemeventos">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-20">
            <div className="flex max-w-lg flex-col gap-8 text-[#EDE6D6]">
              <div className="flex flex-col gap-6">
                <span className="text-[#D9A237] text-sm">Como usar a casa</span>
                <p>
                  Escolha abaixo se você quer se hospedar por alguns dias ou reservar o espaço inteiro para um evento — as condições e o que está incluso mudam entre as duas opções.
                </p>
                <div className="flex w-fit rounded-full border text-[#EDE6D6]">
                  <button onClick={()=> setUso('hospedagem')} className="cursor-pointer rounded-full px-6 py-4 hover:bg-[#D9A237] hover:text-[#2B2118]">Hospedagem</button>
                  <button onClick={()=> setUso('eventos')} className="cursor-pointer rounded-full px-6 py-4 hover:bg-[#D9A237] hover:text-[#2B2118]">Eventos</button>
                </div>
              </div>
              <div>
              {uso === 'hospedagem' ? ( 
                <>
                  <div className="flex flex-col space-y-4">
                  <h1 className="text-3xl font-display">Fique alguns dias na montanha</h1>
                  <p>A casa inteira é sua durante a estadia. Dois andares, piscina e a mata ao redor.</p>
                  <Link href="" className="rounded-sm bg-[#D9A237] px-6 py-4 font-medium max-w-fit text-[#2B2118]">Consultar disponibilidade</Link>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col space-y-4">
                  <h1 className="text-3xl font-display">Faça seu evento</h1>
                  <p>Aniversários, retiros e festas encontram na casa um cenário rústico pronto, sem precisar de decoração pesada .</p>
                  <Link href="" className="rounded-sm bg-[#D9A237] px-6 py-4 font-medium max-w-fit text-[#2B2118]">Pedir orçamento</Link>
                  </div>
                </>
              )}
              </div>
            </div>
            <div className="text-[#EDE6D6]">
              <ul className="flex flex-col gap-4">
                {uso === 'hospedagem' ? (
                  <>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Capacidade</span> Casa completa, ideal para famílias ou grupos de amigos</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Inclui</span> Piscina, cozinha equipada e área externa de uso livre</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Estadia mínima</span> Definida conforme a época do ano</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Ambiente</span> Silencioso, cercado por mata, longe do centro da cidade</li>
                  </>
                ) : (
                  <>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Espaços</span> Área social térrea integrada à piscina e ao jardim</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Formato</span> Reserva exclusiva da casa pelo período do evento</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Cenário</span> Madeira escura, tijolo aparente e mata como pano de fundo</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Planejamento</span> Visita prévia para alinhar montagem e horários</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </section>
    )
}