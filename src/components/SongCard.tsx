import { SongTypes } from "../types/type";

interface SongCardProps {
    item:SongTypes;
    onDelete:(item: SongTypes) => void;
}

const moodStyles: Record< string, string> = {
    Hype:" border-white text-white",
    Melancholy: "border-gray-500 text-gray-400",
    Chill:"border-gray-400 text-gray-300",
    Rage:"border-white text-white",
    Nostalgic:"border-gray-600 text-gray-500",
    Numb: "border-gray-700 text-gray-600",
}


const moodEmoji: Record<string, string> = {
    Hype:"⚡",
    Melancholy:"🌧",
    Chill:"🩶",
    Rage:"💢",
    Nostalgic:"📼",
    Numb:"🖤",
}

const SongCard = ({ item, onDelete }: SongCardProps) => {
    return(
        <div>
            <div>
                <span className={`text-xs font-black uppercase tracking-widest border px-2 py-0.5 ${moodStyles[item.mood]}`}>
                    {moodEmoji[item.mood]} {item.mood}
                </span>
                <span className="text-gray-700 text-xs font-mono">
                    {item.createdAt}
                </span>
            </div>
            fengexian
            <div className="h-px bg-white/10 mb-4" />
            <h3>
                {item.title}
            </h3>
            <p className="text-gray-500 text-sm mt-1 truncate font-mono">
                {item.artist}
            </p>
            

            <div>
                {[1,2,3,4,5,].map((star) =>(
                    <span key={star} >
                        ★
                    </span>
                ))}
            </div>

            {item.note && (
                <p className="text-gray-600 text-xs italic line-clamp-2 mb-4 border-l border-gray-700 pl-3">
                    "{item.note} "
                </p>
            )}


            <button
            onClick={() => onDelete(item)}
            className="w-full text-xs text-gray-700 hover:text-white py-1.5 border border-transparent hover:border-white/30 transition-all duration-200 cursor-pointer opacity-0 group-hover:opacity-100  uppercase tracking-widest font-bold"
            >
                REMOVE
            </button>
        </div>
    )
}

export default SongCard;

