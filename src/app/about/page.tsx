export default function AboutSection(){
return(
    <section className="flex items-center justify-center w-full px-6 py-20 min-h-screen bg-[#EDE6D6]" id="about">
        <div className="md:grid md:grid-cols-2 md:gap-20">
          <div className="flex flex-col gap-4 max-w-xl py-12">
                <span className="text-[#A6532A] text-sm">A casa</span>
                <h1 className="text-5xl font-display text-[#14100C]">Construída para durar o inverno e abrir as janelas no verão</h1>
                <p>
                    A Casa das Montanhas foi pensada com os materiais da própria região: madeira escura entalhada à mão e tijolo aparente, dispostos em dois andares que se abrem para a piscina e para a mata que cerca o terreno.
                    <br /> <br/>
                    No térreo, a sala principal e a cozinha se conectam diretamente à área externa e à piscina, criando um espaço contínuo entre dentro e fora — ideal tanto para uma manhã tranquila em família quanto para receber convidados em um evento.
                    <br /> <br/>
                    No andar de cima, os quartos ficam voltados para a mata aberta que envolve a propriedade, garantindo vista verde e silêncio, mesmo estando a poucos minutos do centro de Joinville.
                </p>
            </div>
            <div className="flex rounded-sm bg-[#2B2118] text-white flex-col gap-4 px-6 max-w-md py-12"  >
                <div className="text-[#EDE6D6]">
                    <h1 className="font-display text-lg">Dois andares</h1>
                    <p >
                        Área social no térreo, quartos no andar superior
                    </p>
                    <span className="w-full text-[#EDE6D6] flex border-b border-[#EDE6D6]/30 pt-4"></span>
                </div>
                <div className="text-[#EDE6D6]">
                    <h1 className="font-display text-lg">Piscina</h1>
                    <p >
                        Voltada para a área externa, de uso livre para hóspedes e eventos.
                    </p>
                    <span className="w-full text-[#EDE6D6] flex border-b border-[#EDE6D6]/30 pt-4"></span>
                </div>
                <div className="text-[#EDE6D6]">
                    <h1 className="font-display text-lg">Mata aberta ao redor</h1>
                    <p >
                        Terreno cercado por vegetação nativa, sem vizinhos próximos.
                    </p>
                    <span className="w-full text-[#EDE6D6] flex border-b border-[#EDE6D6]/30 pt-4"></span>
                </div>
                <div className="text-[#EDE6D6]">
                    <h1 className="font-display text-lg">Madeira escura e tijolo</h1>
                    <p >
                        Fachada rústica, construída com materiais que envelhecem bem.
                    </p>
                    <span className="w-full text-[#EDE6D6] flex border-b border-[#EDE6D6]/30 pt-4"></span>
                </div>
          </div>
        </div>
    </section>
)
}