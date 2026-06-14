'use client'

import { useState, useEffect } from "react";
import { SongTypes, MoodType } from "../types/type";
import  SongCard from "./SongCard";
import AddModal from "./AddModal";


const MOODS: (MoodType | "All")[] =[
    "All",
    "Hype",
    "Melancholy",
    "Chill",
    "Rage",
    "Nostalgic",
    "Numb",
]

const moodEmoji: Record<string, string> ={
    All:"🎧",
    Hype:"⚡",
    Melancholy:"🌧",
    Chill:"🩶",
    Rage:"💢",
    Nostalgic:"📼",
    Numb:"🖤",
}

const PlaylistApp = () => {
    const [songs,setSongs] = useState<SongTypes[]>([])
    const [showModal,setShowModal] = useState(false);
    const [filter,setFilter] = useState<MoodType | "All">("All");
    const [isLoaded, setIsLoaded ] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("mySongs");
        if(saved) setSongs(JSON.parse(saved));
        setIsLoaded(true);
    },[]);

    useEffect(() => {
        if(isLoaded){
            localStorage.setItem("mySongs",JSON.stringify(songs));
        }
    },[songs,isLoaded]);

    const handleAdd = (song: SongTypes) => {
        setSongs((prev) => [song, ...prev])
    }

    const handleDelete = (song: SongTypes) => {
        setSongs(songs.filter((s) => s.id !== song.id))
    }

    const filtered = filter === "All" ? songs : songs.filter((s) => s.mood === filter);
    if(!isLoaded) return null;

    return (
        <div className="min-h-screen bg-rockbg max-w-5xl mx-auto">
            <div className="border-b border-white/10 px-6 pt-10 pb-6">
                <p className="text-sm text-gray-500 font-bold uppercase tracking-[0.3em] mb-2">My Collection</p>
                <h1 className="text-5xl font-black text-white tracking-tight mb-2">
                    My PlayList
                </h1>

                <div className="flex items-center  gap-3">
                    <div className="h-px flex-1 bg-white/20" />
                        <p>{songs.length} Track</p>
                    <div className="h-px flex-1 bg-white/20" />
                </div>
            </div>

            <div className="px-6 py-5 flex gap-2 flex-wrap border-b border-white/10">
                {MOODS.map((m) => (
                        <button
                        key={m}
                        onClick={() => setFilter(m)}
                        className={`px-4 py-1.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                            filter === m 
                            ? "bg-white text-black font-bold "
                            : "bg-transparent border border-white/20 text-gray-400 hover:text-white hover:border-white/60"
                        }`}
                        >
                            {moodEmoji[m]} {m} 
                        </button>
                ))}
            </div>
                    
            <main className="px-6 pt-8 pb-32">
                {filtered.length === 0 ?(
                    <div className="flex flex-col items-center justify-center pt-20 gap-4">
                        <p className="text-7xl">🎸</p>
                        <p className="text-gray-600 text-lg font-black uppercase tracking-widest">
                                {filter === "All" ? "No tracks yet.": `No ${filter} tracks.`}
                        </p>
                        </div>
                        ):(           
                            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {filtered.map((song) => (
                                    <SongCard 
                                    key={song.id}
                                    item={song}
                                    onDelete={handleDelete}
                                    />
                                ))}
                            </div>
                        )}
            </main>

            <button
            onClick={() => setShowModal (true)}
            className="fixed bottom-8 right-8 hidden md:flex items-center gap-2 bg-white hover:bg-gray-200 text-black font-bold text-sm uppercase tracking-widest px-6 py-3 transition-all duration-200 cursor-pointer border-white"
            >
                + Add track
            </button>

            <div className="fixed bottom-0 left-0 right-0 md:hidden bg-black border-t border-white/20 p-4">
                <button
                onClick={() => setShowModal (true)}
                className="w-full bg-white text-black hover:bg-gray-200 font-bold rounded-md py-3 tracking-widest text-sm transition-all duration-200 cursor-pointer"
                >
                    + Add songs
                </button>
            </div>
            
        {showModal && (
            <AddModal 
            onAdd={handleAdd}
            onClose={() => setShowModal(false)} />
        )}
    </div>
    )
}

export default PlaylistApp