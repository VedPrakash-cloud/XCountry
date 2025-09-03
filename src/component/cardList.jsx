


export default function CardList({cards}){
    return(
        <div>
            <div className="border border-gray-300 rounded-xl h-64 w-64">
                <div>
                    <div className="p-5 flex justify-center">
                        <img src={cards.flag} alt={cards.name} className=" shadow-2xl h-40 w-40 rounded-md" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">{cards.name}</h2>
                    </div>
                </div>
            </div>
        </div>
    )
}