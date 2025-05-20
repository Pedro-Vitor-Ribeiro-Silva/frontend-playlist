'use client'
import { useState } from 'react';
import {Playlist} from "../_components/_types/types"
import { Trash2, Plus, Send } from 'lucide-react';

type Props = {
  setResposta: React.Dispatch<React.SetStateAction<Playlist | null>>
}

export default function FormTema({ setResposta }: Props) {
  function handleChange(index: number, value: string) {
    setTemas((prev) => {
      const novoTema = [...prev];
      novoTema[index] = value;
      return novoTema;
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const jsonData = JSON.stringify({ temas });
    console.log(jsonData)
    
    try {
      const response = await fetch('https://back-end-gerador-de-playlist.vercel.app/playlist',{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: jsonData
      });

      if (!response.ok) {
        throw new Error(`Erro ao enviar dados: ${response.status}`);
      }
      const resultado = await response.json();
      setResposta(resultado)
      console.log(resultado);

    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(error.message);
      } else {
        throw new Error(`Erro em enviarDados: erro desconhecido`);
      }
    }
  }

  function addTema() {
    setTemas((prev) => [...prev, '']);
  }

  const removeTema = (index: number) => {
    setTemas(prev => prev.length > 3 ? prev.filter((item, posicao) => posicao !== index) : prev);
  }

  const [temas, setTemas] = useState(['', '', '']);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col rounded-lg overflow-hidden bg-[#181818] border border-[#282828] shadow-xl animate-fadeIn">
      <div className="px-6 py-4 bg-gradient-to-r from-[#1DB954]/90 to-[#1DB954]/70">
        <h1 className="text-2xl font-bold text-white tracking-tight">Gerador de Playlist</h1>
      </div>
      
      <div className="p-6 flex flex-col gap-3">
        {temas.map((item, index) => (
          <div key={index} className="flex items-center gap-2 group">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={`Tema ${index + 1}`}
                className="w-full bg-[#282828] text-white border border-[#3E3E3E] rounded-md px-4 py-3 focus:outline-none focus:border-[#1DB954] focus:ring-1 focus:ring-[#1DB954] transition-all"
                value={item}
                onChange={(e) => handleChange(index, e.target.value)}
              />
            </div>
            <button
              type="button"
              aria-label="Remove theme"
              className={`p-3 rounded-full ${temas.length <= 3 ? 'bg-[#282828] text-[#535353] cursor-not-allowed' : 'bg-[#282828] text-white hover:bg-[#3E3E3E] transition-colors'}`}
              onClick={() => removeTema(index)}
              disabled={temas.length <= 3}
            >
              <Trash2 size={18} className="transition-transform group-hover:scale-110" />
            </button>
          </div>
        ))}
      </div>

      <div className="p-6 pt-2 flex flex-col sm:flex-row gap-3 justify-end">
        <button 
          type="button" 
          onClick={addTema} 
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#282828] text-white rounded-full hover:bg-[#3E3E3E] transition-colors"
        >
          <Plus size={18} />
          <span>Add Tema</span>
        </button>
        
        <button 
          type="submit" 
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#1DB954] text-white font-medium rounded-full hover:bg-[#1ED760] hover:scale-[1.02] transition-all"
        >
          <Send size={18} />
          <span>Criar Playlist</span>
        </button>
      </div>
    </form>
    
  );
}


