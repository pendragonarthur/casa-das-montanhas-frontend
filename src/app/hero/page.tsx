import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";

export default function HeroSection(){
return (
    <section className="flex bg-[#2B2118] justify-center items-center min-h-screen px-6 py-20" id="hero">
        <div className="w-full flex justify-between items-center ">
            <div className="space-y-8">
                <Badge className="flex items-center font-spline-mono bg-[#444E23] rounded-md text-sm">Topo do morro • Perto do Mirante de Joinville </Badge>
                <h1 className="text-5xl font-slabo text-[#FFFFFF]">
                    Casa das Montanhas
                </h1>
                <p className="text-[#FFFFFF] text-xl">
                Madeira, tijolo e mata aberta no alto de um morro em Joinville, a poucos minutos do mirante. Dois andares amplos, piscina e churrasqueira para a sua família ou seu evento. 
                </p>
                <div className="flex gap-2">
                <Button className="p-6 font-bold bg-[#9E442A]">Reservar estadia</Button>
                <Button className="p-6 font-bold bg-transparent border-1 border-white ">Orçar um evento</Button>
                </div>
            </div>
            <div className="flex w-[50%] flex-col gap-6 rounded-lg border border-[#D2C6B2] px-6 py-12 text-[#EDE6D6] bg-[#FFFFFF]">
                <div className="bg-[#E8DEC9] p-1 flex items-center rounded border-1 border-[#D2C6B2] w-full">
                    <Button className="p-4 font-bold bg-[#444E23] w-[50%]">Airbnb</Button> {/* TODO: isSelected ? bg-[green] : bg-transparent */}
                    <Button className="p-4 font-bold w-[50%] bg-transparent text-[#52463A]">Eventos</Button>
                </div>
                <div className="flex w-full flex-col gap-3 sm:flex-row">
                    <div className="min-w-0 flex-1">
                        <span className="text-xs text-[#231A12] font-pt-sans">Check-in</span>
                        <DatePicker/>
                    </div>
                    <div className="min-w-0 flex-1">
                        <span className="text-xs text-[#231A12] font-pt-sans ">Check-out</span>
                        <DatePicker/>
                    </div>
                </div>
            <span className="border-b border-[#D2C6B2]"></span>
            <div className="flex items-center justify-end">
            <Button className="bg-[#9E442A] p-6 font-bold bg-[#9E442A]">Reservar</Button>
            </div>
            </div>
        </div>
    </section>
)

}