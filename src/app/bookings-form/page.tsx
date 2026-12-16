import BookingsFormComponent from "../components/BookingsFormComponent"


export default function BookingsForm(){
    return (
    <section className="bg-[#2B2118] flex items-center justify-evenly h-screen px-6 py-12" id="bookings">
        <div className="flex w-full justify-center gap-12">
            <div className="flex flex-col text-[#EDE6D6] max-w-md gap-4">
                <h1 className="font-display text-3xl">Pronto para conhecer a casa pessoalmente?</h1>
                <p>
                Conte se é para uma estadia ou para um evento, e retornamos com disponibilidade e valores.
                </p>
            </div>
            <div className="rounded-md bg-[#EDE6D6] px-6 py-12">
                <BookingsFormComponent/>
            </div>
        </div>
    </section>)
}