import { Client, Account, ID, Models, Query, TablesDB } from 'react-native-appwrite';

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!
const TABLE_ID =process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!

const client = new Client()
.setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
.setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)

const tableDB = new TablesDB(client)

export const updateSearchCount = async (query:string, movie:Movie)=>{
   if(!query) return
   console.log(query)
    try{
    const res = await tableDB.listRows({
        databaseId:DATABASE_ID, 
        tableId:TABLE_ID,
        queries:[
        Query.equal('searchTerm', query)
    ]
    })
    if(res.rows.length>0){
        const existingMovie = res.rows[0]

        await tableDB.updateRow({
            databaseId:DATABASE_ID,
            tableId:TABLE_ID,
            rowId:existingMovie.$id,
            data:{
                count: existingMovie.count+1
            }
        })
    }else{
        await tableDB.createRow({
            databaseId:DATABASE_ID,
            tableId:TABLE_ID,
            rowId:ID.unique(),
            data:{
                searchTerm:query,
                movie_id:movie.id,
                count:1,
                poster_url:`https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                title:movie.title
            }
        })
    }

    }catch(err){
        console.log(err)
    }
}

export const getTrendingMovies = async():Promise<TrendingMovie[]| undefined>=>{
    try{
    const res = await tableDB.listRows({
        databaseId:DATABASE_ID, 
        tableId:TABLE_ID,
        queries:[
        Query.limit(5),
        Query.orderDesc('count')
    ]
    })

    return res.rows as unknown as TrendingMovie[]

    }catch(error){
        console.log(error)
    }
}