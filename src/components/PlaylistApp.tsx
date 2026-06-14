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
        <div className="min-h0screen bg-black">
            <div className="border-b border-white/10 px-6 pt-10 pb-8">
                <p>Personal Collection</p>
                <h1>MY PLAYLIST</h1>
                <div>
                    <div />
                    <p>{SongCard.length} TRACKS</p>
                    <div />
            </div>
        </div>



        <div className="px-6">
            {MOODS.map((m) => (
                <button
                key={m}
                onClick={() => setFilter(m)}
                className={`px-4 ${
                    filter === m ? "bg-white text-black" : "bg-transparent text-gray-500"
                }`}
                >
                    {m}
                </button>
            ))}
        </div>

        <main>
            {filtered.length === 0 ?(
                <div>
                    <p>🎸</p>
                    <p>
                        {filter === "All" ? "No tracks tet.": `No ${filter} tracks.`}
                    </p>
                </div>
            ):(
                <div>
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
        className="fix bottom-8"
        >
            + ADD TRACK
        </button>

        {showModal && 
            <AddModal 
            onAdd={handleAdd}
            onClose={() => setShowModal(false)} />
    }
    </div>
    )
}





export default PlaylistApp