import axios from "axios"

export const getPrices = async (symbols) => {
    const response = await axios.get("http://localhost:8080/api/prices", 
        {
            headers: {
                "X-API-KEY": "hola"
            },
            params: {
                symbols
            }
        }
    )

    const data = response.data;

    return data;
} 