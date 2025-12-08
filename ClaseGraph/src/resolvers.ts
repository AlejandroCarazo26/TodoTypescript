import { IResolvers } from "@graphql-tools/utils";


type Album = {
    id: string,
    title: string,
    artist: string,
    releaseDate: string,
    format?: string
};


const albums: Album[] = [
    {
        id: "1",
        title: "The Dark Side of the Moon",
        artist: "Pink Floyd",
        releaseDate: "1973-03-01",
        format: "Vinyl"
    },

    {
        id: "2",
        title: "Revolver",
        artist: "The Beatles",
        releaseDate: "1966-08-05",
        format: "CD"
    }
];

export const resolvers: IResolvers = {

    Query:{
        getAlbums: () => albums,
        getAlbum: (_, {id}) => albums.find((x) => x.id === id)
    },

    Mutation: {
        addAlbums: (_, {title, artist, releaseDate, format}) => {
            const newAlbum = {
                id: String(albums.length+1),
                title, 
                artist,
                releaseDate,
                format
            };

            albums.push(newAlbum);

            return albums.find((x)=> (x.id === String(albums.length)));
        }
    }
}