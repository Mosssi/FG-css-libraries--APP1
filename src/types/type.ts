export type MoodType = "Hype" | "Melancholy" | "Chill" | "Rage" | "Nostalgic" | "Numb";


export type SongTypes = {
    id:string;
    title:string;
    artist:string;
    mood:MoodType;
    rating:number;
    note:string;
    createdAt:string;
}