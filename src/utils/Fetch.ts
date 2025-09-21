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

export { getFetch }