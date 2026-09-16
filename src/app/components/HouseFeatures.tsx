import {House, WavesHorizontal, TreePine, Houses} from 'lucide-react'

interface FeatureCard { 
    icon: React.ReactElement,
    title: string, 
    text: string
}

const HouseFeaturesCard: FeatureCard[] = [
    {
        icon: <House />,
        title: "Estilo rústico",
        text: "Acabamentos que valorizam a textura natural da madeira e do tijolo."
    },
     {
        icon: <WavesHorizontal />,
        title: "Piscina externa",
        text: "Integrada à área social, com vista para o jardim e a mata."
    },
     {
        icon: <TreePine  />,
        title: "Mata aberta",
        text: "Terreno arborizado ao redor de toda a propriedade."
    },
     {
        icon: <Houses  />,
        title: "Dois andares",
        text: "Área social térrea e quartos no andar de cima."
    }
]

export default function HouseFeatures(){
    return (
    <div className='flex'>
        {HouseFeaturesCard.map((i: FeatureCard)=> (
            <div key={i.title} className='max-w-xs border-r border-[#A6532A]/30 px-6 py-12 gap-4 flex flex-col' >
                <span className='text-[#A6532A]'>{i.icon}</span>
                <h1 className='text-[#2B2118] font-display font-semibold'>{i.title}</h1>
                <p className='text-[#2B2118]/60'>{i.text}</p>
            </div>
            ))}
    </div>
           
    )
}