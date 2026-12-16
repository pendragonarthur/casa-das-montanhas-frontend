import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BedDouble, PartyPopper } from "lucide-react"

export default function FeaturesSection(){
    return(
         <section className="md:grid md:grid-cols-2 bg-[#F3ECE0] gap-6 px-6 py-20">
            <div className="bg-[#FFFFFF] border-[#D2C6B2] border-1 rounded px-6 py-8 space-y-4">
                <div className="flex justify-between items-center">
                    <Badge className="bg-[#DDE8AF] text-[#2B340B] flex items-center gap-2 rounded-sm "><BedDouble className="size-4"/> Airbnb - Casa inteira</Badge>
                    <p className="text-sm font-spline-mono">R$ 1.820 / noite</p>
                </div>
                <h1 className="text-2xl font-slabo">Hospedagem</h1>
                <p>
                    Fique na casa inteira, com dois andares, piscina e churrasqueira. Escolha as datas, veja a disponibilidade e reserve para sua família ou grupo de amigos.
                </p>
                <Button className="bg-[#9E442A]">Ver datas</Button>
            </div>  
            <div className="bg-[#FFFFFF] border-[#D2C6B2] border-1 rounded px-6 py-8 space-y-4">
                <div className="flex justify-between items-center">
                    <Badge className="bg-[#9E442A] text-[#FFF9F6] flex items-center gap-2 rounded-sm "><PartyPopper className="size-4"/>Área externa e salão</Badge>
                    <p className="text-sm font-spline-mono">Orçamento sob consulta</p>
                </div>
                <h1 className="text-2xl font-slabo">Eventos</h1>
                <p>
                    Aniversários, confraternizações e encontros com área externa ampla. Envie a data e o número de convidados e receba um orçamento.
                </p>
                <Button className="bg-[#9E442A]">Fazer orçamento</Button>
            </div>          
        </section>
    )
}