export const login = async (email, password) => {
    const response = await fetch('http://localhost:3001/api/v1/user/login', {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email: email,
            password: password
        })
    })

    if (!response.ok){
        throw new Error("Identifiants incorrects")
    }

    const data = await response.json()

    return data.body.token
}

export const getProfile = async (token) => {
    const response = await fetch('http://localhost:3001/api/v1/user/profile', {
        method: "GET",
        headers: { Authorization: `Bearer ${token}`}
    })

    if (!response.ok) {
        throw new Error("Impossible de recuperer le profil")
    }

    const data = await response.json()
    console.log(data);
    
    return data.body
}