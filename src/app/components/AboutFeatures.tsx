interface FeatureCard { 
    title: string, 
    text: string
}

const AboutFeaturesCard: FeatureCard[] = [{
    title: "Dois andares",
    text: "Área social no térreo, quartos no andar superior"
},
{
    title: "Piscina",
    text: "Voltada para a área externa, de uso livre para hóspedes e eventos."
},{
    title: "Mata aberta ao redor",
    text: "Terreno cercado por vegetação nativa, sem vizinhos próximos"
},{
    title: "Madeira escura e tijolo",
    text: "Fachada rústica, construída com materiais que envelhecem bem"
},
]
export default function AboutFeatures(){
    return (
        <div className="rounded-sm bg-[#2B2118] flex h-full gap-8 flex-col justify-center px-6 max-w-md"  >
            {AboutFeaturesCard.map((i: FeatureCard)=>(
                <div key={i.title} className="text-[#EDE6D6] flex flex-col">
                    <h1 className="font-display text-lg">{i.title}</h1>
                    <p>
                        {i.text}
                    </p>
                    <span className="h-1 text-[#EDE6D6]/30 w-full flex border-b px-4"></span>
                </div>
            ))}
          </div>
    )
}