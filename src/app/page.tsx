'use client'

import { useState } from "react";
import { Playlist } from "./_components/_types/types"
import FormTema from "./_components/formTema";
import PlaylistMusicas from "./_components/playlistMusicas";

export default function Home() {

  const [resposta, setResposta] = useState<Playlist | null>(null)
  return (
    <>
      <main className="min-h-screen bg-[#121212] flex flex-col gap-10 items-center justify-center p-4">

        <div className="w-full max-w-lg flex flex-col gap-10">
          <FormTema setResposta={setResposta} />
        </div>
        <div className="w-full max-w-4/6 flex flex-col gap-10">
          <PlaylistMusicas resposta={resposta} />
        </div>

      </main>
    </>
  );
}
