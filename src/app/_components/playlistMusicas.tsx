import { Music, Play } from 'lucide-react';
import { Playlist } from '../_components/_types/types'

type Props = {
    resposta: Playlist | null
}

export default function PlaylistMusicas({ resposta }: Props) {
    if (!resposta) return null

    return (
        <div className="bg-[#121212] text-white rounded-xl overflow-hidden shadow-xl w-full">
            <div className="p-6 bg-gradient-to-b from-[#535353] to-[#121212]">
                <div className="flex gap-6 items-end">
                    <div className="w-48 h-48 flex-shrink-0 bg-[#282828] shadow-xl rounded-md overflow-hidden">
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#404040] to-[#282828]">
                            <Music size={64} className="text-[#b3b3b3]" />
                        </div>
                    </div>
                    <div className="flex-1">
                        <p className="text-xs uppercase font-bold mb-2">Playlist</p>
                        <h2 className="text-4xl md:text-6xl font-bold mb-4 line-clamp-2">{resposta.titulo}</h2>
                        <p className="text-gray-400 text-sm line-clamp-2">{resposta.descricao}</p>
                    </div>
                </div>
            </div>
            
            <div className="px-4 pb-4 mt-4">
                <div className="border-b border-[#2a2a2a] py-2 px-4 grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_1fr] gap-4 text-sm text-gray-400">
                    <div>#</div>
                    <div>TÍTULO</div>
                    <div className="hidden md:block">ARTISTA</div>
                </div>
                
                <div className="divide-y divide-[#2a2a2a]">
                    {resposta.musicas.map((musica, index) => (
                        <div 
                            key={index} 
                            className="py-3 px-4 grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_1fr] gap-4 items-center hover:bg-[#2a2a2a] transition-colors duration-200 group rounded cursor-pointer"
                        >
                            <div className="text-gray-400 w-4 text-sm">{index + 1}</div>
                            <div className="truncate">
                                <h3 className="text-white font-medium truncate">{musica.titulo}</h3>
                                <p className="text-gray-400 text-sm truncate md:hidden">{musica.artista}</p>
                            </div>
                            <p className="text-gray-400 text-sm truncate hidden md:block">{musica.artista}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="px-6 py-4 bg-[#181818] flex items-center justify-between">
                <div className="text-xs text-gray-400">
                    {resposta.musicas.length} músicas
                </div>
                <button 
                    className="h-12 w-12 rounded-full bg-[#1DB954] flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                    aria-label="Play playlist"
                >
                    <Play size={24} className="text-black ml-1" />
                </button>
            </div>
        </div>
    )
}