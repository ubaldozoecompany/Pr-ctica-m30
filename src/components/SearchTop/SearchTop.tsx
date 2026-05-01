import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';


interface Top {
  idAlbum: string;
  strAlbum: string;
  strArtist: string;
  strAlbumThumb: string;
}

export const SearchResults = ({ artist }: { artist: string }) => {
  const url = artist ? `https://www.theaudiodb.com/api/v1/json/123/track-top10.php?s=${artist}` : null;
  const { data, loading, error, refetch } = useFetch<{ top: Top[] }>(url);

  if (loading) return <p>Cargando canciones TOP...</p>;
  if (error) return (
    <section>
      <p>Hubo un problema: {error}</p>
      <button onClick={refetch}>Reintentar</button>
    </section>
  );

  return (
    <section>

      {data?.top ? (
        data.top.map((top) => (
          <article key={top.idAlbum}>
            <h3>Album: {top.strAlbum}</h3>
            <p>Artista: <Link to={`/song/${top.idAlbum}`}>{top.strArtist}</Link></p>
            <img alt={`${top.strAlbum} top Poster`}  src={top.strAlbumThumb} width="150"/>
            <br/>
            <Link to={`/song/${top.idAlbum}`}>Ver detalles del álbum</Link>
          </article>
        ))
      ) : (
        artist && <p>No se encontraron resultados.</p>
      )}
    </section>
  );
};
