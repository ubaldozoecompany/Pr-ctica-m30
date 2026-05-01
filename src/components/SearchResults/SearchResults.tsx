import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { AlbumLink, SearchSection, AlbumElement, AlbumNameSearch, AlbumInfoSearch, AlbumImgSearch, AlbumScoreSearch } from './styles';


interface Album {
  idAlbum: string;
  strAlbum: string;
  strArtist: string;
  strAlbumThumb: string;
  intScore: number;
}

export const SearchResults = ({ artist }: { artist: string }) => {
  const url = artist ? `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${artist}` : null;
  const { data, loading, error, refetch } = useFetch<{ album: Album[] }>(url);

  if (loading) return <p>Cargando álbumes...</p>;
  if (error) return (
    <section>
      <p>Hubo un problema: {error}</p>
      <button onClick={refetch}>Reintentar</button>
    </section>
  );

  return (
    <SearchSection>

      {data?.album ? (
        data.album.map((album) => (
          <AlbumElement key={album.idAlbum}>
            <AlbumNameSearch>Album: {album.strAlbum}</AlbumNameSearch>
            <AlbumInfoSearch>Artista: {album.strArtist}</AlbumInfoSearch>
            <br/>
            <AlbumImgSearch alt={`${album.strAlbum} Album Poster`}  src={album.strAlbumThumb} width="150"/>
            <AlbumScoreSearch score={Number(album.intScore)}>Score: {album.intScore}</AlbumScoreSearch>
            <br/>
            <AlbumLink to={`/song/${album.idAlbum}`} >Ver detalles del álbum</AlbumLink  >
          </AlbumElement>
        ))
      ) : (
        artist && <p>No se encontraron resultados.</p>
      )}
    </SearchSection>
  );
};
