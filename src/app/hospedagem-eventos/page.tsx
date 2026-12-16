"use client"

import Link from "next/link";

export type Uso =  'hospedagem' | 'eventos';

export type HospedagemEventosSectionProps = { 
    uso: Uso,
    setUso: React.Dispatch<React.SetStateAction<Uso>>,
}

export default function HospedagemEventosSection({uso, setUso} : HospedagemEventosSectionProps){
    return (
        <section className="min-h-screen px-6 py-20 bg-[#14100C] flex items-center" id="hospedagemeventos">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-20">
            <div className="flex max-w-lg flex-col gap-8 text-[#EDE6D6]">
              <div className="flex flex-col gap-6">
                <span className="text-[#D9A237] text-sm">Como usar a casa</span>
                <p>
                  Escolha abaixo se você quer se hospedar por alguns dias ou reservar o espaço inteiro para um evento — as condições e o que está incluso mudam entre as duas opções.
                </p>
                <div className="relative isolate flex w-full max-w-sm overflow-hidden rounded-full border border-[#EDE6D6]/40 p-2 text-[#EDE6D6]">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-2 left-2 w-[calc(50%-0.5rem)] rounded-full bg-[#D9A237] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${uso === 'eventos' ? 'translate-x-full' : 'translate-x-0'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setUso('hospedagem')}
                    aria-pressed={uso === 'hospedagem'}
                    className={`relative z-10 flex-1 cursor-pointer rounded-full px-6 py-2 text-center text-sm transition-colors duration-300 ${uso === 'hospedagem' ? 'text-[#2B2118]' : 'text-[#EDE6D6]/70 hover:text-[#EDE6D6]'}`}
                  >
                    <span className={`inline-block transition-opacity duration-300 ${uso === 'hospedagem' ? 'opacity-100' : 'opacity-70'}`}>
                      Hospedagem
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUso('eventos')}
                    aria-pressed={uso === 'eventos'}
                    className={`relative z-10 flex-1 cursor-pointer rounded-full px-6 py-2 text-center text-sm transition-colors duration-300 ${uso === 'eventos' ? 'text-[#2B2118]' : 'text-[#EDE6D6]/70 hover:text-[#EDE6D6]'}`}
                  >
                    <span className={`inline-block transition-opacity duration-300 ${uso === 'eventos' ? 'opacity-100' : 'opacity-70'}`}>
                      Eventos
                    </span>
                  </button>
                </div>
              </div>
              <div className="grid">
                <div
                  aria-hidden={uso !== 'hospedagem'}
                  className={`col-start-1 row-start-1 flex flex-col space-y-4 transition-all duration-500 ease-out ${uso === 'hospedagem' ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'}`}
                >
                  <h1 className="text-3xl font-display">Fique alguns dias na montanha</h1>
                  <p>A casa inteira é sua durante a estadia. Dois andares, piscina e a mata ao redor.</p>
                  <Link href="" className="max-w-fit rounded-sm bg-[#D9A237] px-6 py-4 font-medium text-[#2B2118]">Consultar disponibilidade</Link>
                </div>
                <div
                  aria-hidden={uso !== 'eventos'}
                  className={`col-start-1 row-start-1 flex flex-col space-y-4 transition-all duration-500 ease-out ${uso === 'eventos' ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
                >
                  <h1 className="text-3xl font-display">Faça seu evento</h1>
                  <p>Aniversários, retiros e festas encontram na casa um cenário rústico pronto, sem precisar de decoração pesada.</p>
                  <Link href="" className="max-w-fit rounded-sm bg-[#D9A237] px-6 py-4 font-medium text-[#2B2118]">Pedir orçamento</Link>
                </div>
              </div>
            </div>
            <div className="text-[#EDE6D6]">
              <ul className="grid">
                <li
                  aria-hidden={uso !== 'hospedagem'}
                  className={`col-start-1 row-start-1 transition-all duration-500 ease-out ${uso === 'hospedagem' ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'}`}
                >
                  <ul className="flex flex-col gap-4">
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Capacidade</span> Casa completa, ideal para famílias ou grupos de amigos</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Inclui</span> Piscina, cozinha equipada e área externa de uso livre</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Estadia mínima</span> Definida conforme a época do ano</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Ambiente</span> Silencioso, cercado por mata, longe do centro da cidade</li>
                  </ul>
                </li>
                <li
                  aria-hidden={uso !== 'eventos'}
                  className={`col-start-1 row-start-1 transition-all duration-500 ease-out ${uso === 'eventos' ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
                >
                  <ul className="flex flex-col gap-4">
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Espaços</span> Área social térrea integrada à piscina e ao jardim</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Formato</span> Reserva exclusiva da casa pelo período do evento</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Cenário</span> Madeira escura, tijolo aparente e mata como pano de fundo</li>
                    <li className="border-b border-[#EDE6D6]/50 py-2"><span className="font-semibold">Planejamento</span> Visita prévia para alinhar montagem e horários</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </section>
    )
}