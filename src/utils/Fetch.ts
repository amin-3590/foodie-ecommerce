async function getFetch(url: string, headers = {}) {
    const res = await fetch(`${process.env.API_URL}${url}`, {
        cache: 'no-store',
        headers: {
            "Content-Type": "application/json",
            'Accept': 'application/json',
            ...headers
        }
    })

    if (res.ok) {
        const data = await res.json()
        return data.data
    }
}


async function postFetch(url: string, body: object, headers = {}) {
    const res = await fetch(`${process.env.API_URL}${url}`, {
        cache: 'no-store',
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            'Accept': 'application/json',
            ...headers
        },
        body: JSON.stringify(body)
    })

    const data = await res.json()
    return data

}

export { getFetch, postFetch }