import { Link } from "react-router-dom";
import styled from "styled-components";

interface AlbumScoreProps{
    score?: number;
}

export const SearchSection = styled.section `
    padding: 19px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(199px, 1fr));
    gap: 19px;

    box-sizing: border-box;

`;

export const AlbumElement = styled.article`
    background-color: rgb(165, 203, 165);
    border-radius: 20px;
    justify-content: center;
    align-items: center;
    padding: 1em;
    box-shadow: -7px 7px 0px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    transition: all 0.25s ease;
    cursor: pointer;
    box-sizing: border-box;

    &:hover {
        transform: scale(1.03);
    }
`; 

export const AlbumNameSearch = styled.h3 `
    text-align: center;
`;

export const AlbumInfoSearch = styled.p`
    margin:  5px 0;
    text-align: center;
`;

export const AlbumScoreSearch = styled.p<AlbumScoreProps>`
    margin:  5px 0;
    text-align: center;
    color: ${props => {
        const score = props.score ?? 0;
        if(score >= 8) return 'green';
        if(score >= 5) return '#E0621F';
        return 'red';
    
    }};
`;

export const AlbumImgSearch = styled.img`
    width: 80%;
    height: auto;
    display: block;
    margin: auto;

`;

export const AlbumLink = styled(Link) `
    text-decoration: none;
`;
