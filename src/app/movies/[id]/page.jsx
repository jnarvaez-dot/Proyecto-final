export default function MovieDetail({ params }) {
    const { id } = params;

    return (
        <div>
            <h1>Detalle de la película</h1>
            <p>ID: {id}</p>
        </div>
    );
}