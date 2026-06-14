'use client'

import{ useState } from "react"
import { SongTypes, MoodType } from "../types/type";

interface AddModalProps {
    onAdd: (song: SongTypes) => void;
    onClose:() => void;
}

const MOODS: MoodType[] = ["Hype", "Melancholy", "Chill", "Rage", "Nostalgic", "Numb"];


const moodEmoji: Record<MoodType, string> ={
    Hype:"⚡",
    Melancholy:"🌧",
    Chill:"🩶",
    Rage:"💢",
    Nostalgic:"📼",
    Numb:"🖤",
}

const AddModal = ({ onAdd, onClose }: AddModalProps) => {
    const[title,setTitle] = useState("");
    const[artist,setArtist] = useState("");
    const[mood,setMood]= useState<MoodType>("Hype");
    const[rating,setRating] = useState(5);
    const [note,setNote] = useState("");


    const handleSubmit = () => {
        if(!title.trim()) return;

        const newSong: SongTypes ={
        id: Date.now().toString(),
        title: title.trim(),
        artist:artist.trim(),
        mood,
        rating,
        note: note.trim(),
        createdAt: new Date().toLocaleDateString("en-US", {
            year:"numeric",
            month:"short",
            day:"numeric",
           })
        }

        onAdd(newSong);
        onClose();
    }

    const inputClass = "w-full bg-black border-white/20 px-4 py-2.5 text-sm text-white outline-none focus:border-white transition-colors duration-200 placeholder-gray-700 font-mono";

    return(
        <div className="fixed inset-0">
            <div className="bg-[#111111]">
                <div>
                    <h2 className="text-xl font-black">
                        Add Track
                    </h2>

                    <button 
                    onClick={onClose} className="text-gray-600 hover:text-white text-xl font-bold cursor-pointer transition-colors">
                        ✕
                    </button>
                </div>

                
                <div className="h-px bg-white/10 mb-6" />
                {/* 表格 */}
                <div className="flex flex-col gap-5">
                     <div>
                        <label className="block text-xs font-black text-gray-500 mb-1.5 uppercase tracking-widest">
                            Track Name
                        </label> 
                        <input
                        type="text"
                        value={artist}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Song Title"
                        className={inputClass}
                        />                       
                    </div>                   
            
                    {/* geshou */}
                    <div>
                        <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-wideat">
                            Artist
                        </label>
                        <input
                            type="text"
                            value={artist}
                            onChange={(e) => setArtist(e.target.value)}
                            placeholder="Artist / Band"
                            className={inputClass}
                        />       
                    </div>

                    <div>
                        <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-wideat">
                            Mood
                        </label>
                        <div>
                            {MOODS.map((m) => (
                                <button
                                key={m}
                                onClick={() => setMood(m)}
                                className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider border transition-all duration-200 cursor-ponter ${
                                    mood === m ? "bg-white text-black border-white" : "bg-transparent text-gray-600 border-gray-700 hover:border-white hover:text-white"
                                }`}
                                >
                                    {moodEmoji[m]} {m}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-widest">
                            Rating
                        </label>
                        <div className="flex gap-1">
                            {[1,2,3,4,5].map((star) => (
                                <button
                                key={star}
                                onClick={() => setRating(star)}
                                className={`text-2xl transition-all duration-150 cursor-pointer ${star <= rating ? "text-white" : "text-gray-800"}`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-widest">
                            Lyrics / Notes
                        </label>
                        <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="A lyric, a memory, anything..."
                        rows={3}
                        className={`${inputClass} resize-none`}
                         />
                    </div>
                </div>

                <div>
                    <button
                    onClick={onClose} 
                    className="flex-1 py-2.5 bg-transparent border border-white/20 text-gray-500 text-xs font-black uppercase tracking-whidest hover:border-white hover:text-white transition-all duration-200 cursor-pointer">
                        Cancel
                    </button>

                    <button
                    onClick={handleSubmit} 
                    className="flex-1 py-2.5 bg-white text-black text-xs font-black uppercase tracking-whidest hover:bg-gray-200 transition-all duration-200 cursor-pointer">
                        Add Track
                    </button>
                </div>
            </div>
        </div>
    )


}

export default AddModal 