import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface Product {
    title: string,
    description: string,
}

export default function ProductDetail() {
    const { id } = useParams();
    const [data, setData] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const ac = new AbortController();
        (async () => {
            try {
                setLoading(true);
                const res = await fetch(`https://fakestoreapi.com/products/${id}`, { signal: ac.signal });
                const json = await res.json();
                setData(json);
            } catch (e: any) {
                if (e.name !== "AbortError") console.error(e);
            } finally {
                setLoading(false);
            }
        })();
        return () => ac.abort();
    }, [id]);

    if (loading) return <p>Caricamento…</p>;
    if (!data)   return <p>Prodotto non trovato</p>;

    return (
        <>
            <h2>Dettaglio prodotto {id}</h2>
            <h3>Titolo: {data.title}</h3>
            <h3>Descrizione: {data.description}</h3>
        </>
    )
}