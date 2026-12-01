import { useEffect, useState } from "react";
import axios from 'axios'

export default function useRecipes (query) {

    const [data,setData] = useState([])
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState(null)
     
    
    useEffect (()=>{
        async function fetchData() {
            try {
                const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
                setData(response.data.meals || [])
                
            }
            catch (error){
                  setError(error.message)
            } 
            finally {
                setLoading(false)
            }
        } 
        fetchData()
    },[query])

    return {data,loading, error}
} 