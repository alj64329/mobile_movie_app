export const TMDB_CONFIG={
    BASE_URL:'https://api.themoviedb.org/3',
    API_KEY:process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers:{
        accept:'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

export const fetchMovie = async({query}:{query:string})=>{
    const endpoint = 
    `${TMDB_CONFIG.BASE_URL}${query?
        `/search/movie?query=${encodeURIComponent(query)}`
        :"/discover/movie?sort_by=popularity.desc"}`

    const res = await fetch(endpoint,{
        method:"GET",
        headers:TMDB_CONFIG.headers
    })

    if(!res.ok){
        console.error("Error fetching movies")
    }

    const data = await res.json()

    return data.results
}

export const fetchMovieDetails = async(movieId:string):Promise<MovieDetails>=>{
    try{
        const res = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,{
            method:"GET",
            headers:TMDB_CONFIG.headers
        })
        if(!res.ok){

            throw new Error("Error fetching movie detail")
        }
        const data = await res.json()

        return data

    }catch(err){
        console.log(err)
        throw err
    }
}