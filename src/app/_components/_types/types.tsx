export type Musica = {
    artista: string
    titulo: string
    url: string
  }
  
  export type Playlist = {
    titulo: string
    descricao: string
    musicas: Musica[]
  }