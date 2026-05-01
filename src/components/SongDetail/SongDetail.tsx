import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { AlbumImage, AppButton , AlbumSection, AlbumInfo, AlbumName } from './styles';


export const SongDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch<{ album: any[] }>(
    `https://www.theaudiodb.com/api/v1/json/2/album.php?m=${id}`
  );

  if (loading) return <p>Cargando detalles...</p>;
  if (error) return <p>Error al cargar el detalle.</p>;

  const info = data?.album?.[0];

  return (
    <AlbumSection>
      <AppButton onClick={() => navigate(-1)}>Volver</AppButton>
      {info ? (
        <>
          <AlbumName>{info.strAlbum}</AlbumName>
          <AlbumImage 
            alt={`${info.strAlbum} Album Poster`}
            src={info.strAlbumThumb}/>
          <AlbumInfo><strong>Artista:</strong> {info.strArtist}</AlbumInfo>
          <AlbumInfo><strong>Año:</strong> {info.intYearReleased}</AlbumInfo>
          <AlbumInfo><strong>Género:</strong> {info.strGenre}</AlbumInfo>
        </>
      ) : <p>No se encontró información.</p>}
    </AlbumSection>
  );
};
