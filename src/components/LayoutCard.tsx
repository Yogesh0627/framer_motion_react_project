import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const useOutsideClick = (callback: () => void) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const hanndleClick = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                callback();
            }
        };
        document.addEventListener("mousedown", hanndleClick);

        return () => {
            document.removeEventListener("mousedown", hanndleClick);
        };
    }, [callback]);

    return ref;
};
const LayoutCard = () => {
    const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
    const ref = useOutsideClick(() => {
        setSelectedCard(null);
    });
    return (
        <div className="relative min-h-screen bg-gray-100 py-10">
            {selectedCard && (
                <motion.div
                    initial={{
                        opacity: 0,
                    }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-10 h-full w-full bg-black/50 backdrop-blur-sm"
                ></motion.div>
            )}
            {selectedCard && (
                <motion.div
                    layoutId={`song-card-${selectedCard.title}`}
                    ref={ref}
                    className="fixed inset-0 z-20 m-auto h-[500px] w-72 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4"
                >
                    <motion.img
                        layoutId={`song-image-${selectedCard.title}`}
                        src={selectedCard.src}
                        alt={selectedCard.alt}
                        className="aspect-square w-full rounded-xl"
                    />

                    <div className="flex flex-col items-start justify-between">
                        <div className="flex w-full items-start justify-between gap-2 py-4">
                            <div className="flex flex-col items-start gap-2">
                                <motion.h2
                                    layoutId={`card-title-${selectedCard.title}`}
                                    className="text-xs font-bold tracking-tight text-black"
                                >
                                    {selectedCard.title}
                                </motion.h2>
                                <motion.p
                                    layoutId={`card-description-${selectedCard.description}`}
                                    className="text-[10px] text-neutral-500"
                                >
                                    {selectedCard.description}
                                </motion.p>
                            </div>
                            <motion.div layoutId={`card-cta-${selectedCard.title}`}>
                                <a
                                    href={selectedCard.ctaLink}
                                    className="rounded-full bg-green-500 px-2 py-1 text-xs text-white"
                                >
                                    {selectedCard.ctaText}
                                </a>
                            </motion.div>
                        </div>
                        <motion.div
                            initial={{
                                filter: "blur(10px)",
                                opacity: 0,
                            }}
                            animate={{
                                filter: "blur(0px)",
                                opacity: 1,
                            }}
                            transition={{
                                delay: 0.3,
                            }}
                            className="h-20 overflow-auto pb-40 [mask-image:linear-gradient(to_top,transparent_20%,black_80%)]"
                        >
                            {selectedCard.content()}
                        </motion.div>
                    </div>
                </motion.div>
            )}
            <div className="mx-auto flex max-w-lg flex-col gap-10">
                {bollywoodSongs.map((song) => (
                    <motion.button
                        layoutId={`song-card-${song.title}`}
                        key={song.title}
                        onClick={() => setSelectedCard(song)}
                        className="cursor:pointer flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-4 transition-shadow hover:shadow-lg"
                    >
                        <div className="flex items-center gap-4">
                            <motion.img
                                layoutId={`song-image-${song.title}`}
                                src={song.src}
                                alt={song.alt}
                                className="aspect-square h-14 rounded-lg"
                            />
                            <div className="flex flex-col items-start gap-2">
                                <motion.h2
                                    layoutId={`card-title-${song.title}`}
                                    className="text-xs font-bold tracking-tight text-black"
                                >
                                    {song.title}
                                </motion.h2>
                                <motion.p
                                    layoutId={`card-description-${song.description}`}
                                    className="text-[10px] text-neutral-500"
                                >
                                    {song.description}
                                </motion.p>
                            </div>
                        </div>
                        <motion.div
                            layoutId={`card-cta-${song.title}`}
                            className="rounded-full bg-green-500 px-2 py-1 text-xs text-white"
                        >
                            {song.ctaText}
                        </motion.div>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};

export default LayoutCard;

interface CardType {
    description: string;
    title: string;
    src: string;
    alt: string;
    ctaText: string;
    ctaLink: string;
    content: () => React.ReactNode;
}

const bollywoodSongs: CardType[] = [
    {
        title: "Tum Hi Ho – Aashiqui 2",
        description:
            "A soulful romantic ballad sung by Arijit Singh that redefined modern Bollywood love songs.",
        src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
        alt: "Arijit Singh performing live",
        ctaText: "Play",
        ctaLink: "/songs/tum-hi-ho",
        content: () => (
            <div>
                <p>
                    🎧 <strong>Artist:</strong> Arijit Singh
                    <br />
                    💿 <strong>Album:</strong> Aashiqui 2 (2013)
                    <br />
                    ❤️ “Tere bina guzara ae dil hai mushkil...”
                </p>
            </div>
        ),
    },
    {
        title: "Kabira – Yeh Jawaani Hai Deewani",
        description:
            "A soulful track blending emotions of love, separation, and self-discovery with a Sufi touch.",
        src: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
        alt: "Bollywood couple scene still",
        ctaText: "Play",
        ctaLink: "/songs/kabira",
        content: () => (
            <div>
                <p>
                    🎤 <strong>Artists:</strong> Rekha Bhardwaj, Tochi Raina
                    <br />
                    🎬 <strong>Movie:</strong> Yeh Jawaani Hai Deewani (2013)
                    <br />✨ “Ae kabira maan jaa, ae fakira maan jaa...”
                </p>
            </div>
        ),
    },
    {
        title: "Kalank Title Track – Kalank",
        description:
            "A powerful orchestral composition filled with grandeur and heartbreak sung by Arijit Singh.",
        src: "https://images.unsplash.com/photo-1518976024611-28bf2b64a2a3?w=800&q=80",
        alt: "Vintage Bollywood poster style",
        ctaText: "Play",
        ctaLink: "/songs/kalank-title-track",
        content: () => (
            <div>
                <p>
                    🎶 <strong>Artist:</strong> Arijit Singh
                    <br />
                    🎬 <strong>Movie:</strong> Kalank (2019)
                    <br />
                    💔 “Tera naam dil rakh diya...”
                </p>
            </div>
        ),
    },
    {
        title: "Kesariya – Brahmāstra",
        description:
            "A modern romantic anthem featuring soulful vocals and beautiful lyrics by Arijit Singh.",
        src: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&q=80",
        alt: "Romantic Bollywood scene",
        ctaText: "Play",
        ctaLink: "/songs/kesariya",
        content: () => (
            <div>
                <p>
                    🎵 <strong>Artist:</strong> Arijit Singh
                    <br />
                    🎬 <strong>Movie:</strong> Brahmāstra (2022)
                    <br />
                    🌸 “Kesariya tera ishq hai pyaara...”
                </p>
            </div>
        ),
    },
    {
        title: "Channa Mereya – Ae Dil Hai Mushkil",
        description:
            "An emotional masterpiece that captures the pain of unrequited love with Arijit Singh’s magic voice.",
        src: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=800&q=80",
        alt: "Heartbroken Bollywood hero scene",
        ctaText: "Play",
        ctaLink: "/songs/channa-mereya",
        content: () => (
            <div>
                <p>
                    🎤 <strong>Artist:</strong> Arijit Singh
                    <br />
                    🎬 <strong>Movie:</strong> Ae Dil Hai Mushkil (2016)
                    <br />
                    💔 “Channa mereya mereya, beliya o piya...”
                </p>
            </div>
        ),
    },
];
