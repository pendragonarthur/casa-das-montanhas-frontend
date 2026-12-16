import Link from "next/link";

export default function AddressSection(){
    return (
        <section className="flex items-center justify-center px-6 py-12 bg-[#5F7052]">
            <div className="md:grid md:grid-cols-2 gap-12">
                <div className="max-w-lg text-[#EDE6D6] py-6">
                        <div className="pb-6">
                            <span className="text-[#D9A237] text-sm">Localização</span>
                            <h1 className="font-display text-3xl pt-4">
                                No topo da rua, acima da cidade
                            </h1>
                            <p className="text-[#EDE6D6]/70">
                            A casa fica na parte mais alta da rua Otto Eduardo Lepper, em Joinville — próxima o suficiente do centro para chegar em poucos minutos, mas alta o bastante para deixar a rotina da cidade para trás.</p>   
                        </div>
                        <div className="flex flex-col border-t border-[#EDE6D6]/20 pt-6">
                            <p className="text-[#EDE6D6]/70">Endereço</p>
                            <h1 className="font-display pb-6 text-xl font-semibold">Rua Otto Eduardo Lepper - Joinville, SC.</h1>
                            <Link href="" className="max-w-fit cursor-pointer px-6 py-4 rounded-md bg-[#2B2118]">Veja nossa galeria</Link>
                        </div>
                </div>
                <div className="rounded-md">
                    <h1 className="h-full rounded-md bg-[#2B2118] text-[#EDE6D6] text-5xl flex items-center justify-center">placeholder</h1>
                </div>
            </div>
        </section>

    )
}