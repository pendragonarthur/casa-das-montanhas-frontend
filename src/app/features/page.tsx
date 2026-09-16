import HouseFeatures from "../components/HouseFeatures";

export default function FeaturesSection(){
    return(
         <section className="flex bg-[#EDE6D6] justify-center items-center min-h-screen px-6 py-20" id="features">
          <div className="flex flex-col space-y-12">
                <span className="text-[#A6532A] text-sm">Em resumo</span>
                <h1 className="font-display text-5xl pb-12">O que define a casa</h1>
            <div className="border-1 border-[#A6532A]/30 border-r-0">       
                <HouseFeatures/>
            </div>
          </div>                
        </section>
    )
}