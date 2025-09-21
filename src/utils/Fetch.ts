async function getFetch(url: string,) {
    const res = await fetch(`${process.env.API_URL}${url}`, {
        cache: 'no-store',
        headers: {
            "Content-Type": "application/json",
            'Accept': 'application/json',
        }
    })

    if (res.ok) {
        const data = await res.json()
        return data.data
    }
}


async function postFetch(url: string, body: object) {
    const res = await fetch(`${process.env.API_URL}${url}`, {
        cache: 'no-store',
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            'Accept': 'application/json',
        },
        body: JSON.stringify(body)
    })

    const data = await res.json()
    return data

}

export { getFetch, postFetch }