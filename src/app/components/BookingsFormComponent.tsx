
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { InputGroup } from "@/components/ui/input-group"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"


export default function BookingsFormComponent(){
    return (
        <div className="flex h-full w-full items-center bg-[#EDE6D6] px-6 py-12">
            <form action="submit" className="flex w-full flex-col justify-center gap-8">
            <Label className="font-display text-3xl text-[#2B2118]">Faça sua reserva!</Label>
            <InputGroup className="h-auto flex-col gap-5 border-0">
                <Field>
                    <FieldLabel>Nome</FieldLabel>
                    <Input placeholder="Ana" className="cursor-pointer border rounded-md border-[#2B2118]/40"/>
                </Field>
                <Field>
                    <FieldLabel>Sobrenome</FieldLabel>
                    <Input placeholder="Maria" className="cursor-pointer border rounded-md border-[#2B2118]/40"/>
                </Field>
                <Field>
                    <FieldLabel>Telefone</FieldLabel>
                    <Input placeholder="(99) 99999-9999" required  className="cursor-pointer border rounded-md border-[#2B2118]/40"/>
                </Field>
            </InputGroup>
            <InputGroup className="h-auto border-0">
                <RadioGroup default-value="option-one" className="flex flex-col gap-4">
                    <div className="flex h-full w-fit items-center justify-center gap-2">
                    <RadioGroupItem value="hospedagem" id="hospedagem"/>
                    <Label htmlFor="hospedagem">Hospedagem</Label>
                    </div>
                    <div className="flex h-full w-fit items-center justify-center gap-2">
                    <RadioGroupItem value="eventos" id="eventos"/>
                    <Label htmlFor="eventos">Eventos</Label>   
                    </div>
                </RadioGroup>
            </InputGroup>
            <InputGroup>
                <Textarea placeholder="Descreva detalhes sobre o evento ou hospedagem. Quantas pessoas são, qual o tema, ou quantos quartos quer alugar."/>
            </InputGroup>
            <div className="w-full items-center justify-end flex">
            <Button type="submit" className="bg-[#2B2118] text-[#EDE6D6]">Enviar</Button>
            </div>
            </form>
        </div>
    )
}