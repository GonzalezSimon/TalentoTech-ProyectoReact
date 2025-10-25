const Gallery = () => {
    const images = [
        "https://images.unsplash.com/photo-1558788353-f76d92427f16",
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
        "https://images.unsplash.com/photo-1518717758536-85ae29035b6d"
    ];
    return (
        <section style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "20px" }}>

            {images.map((src, index) => (
                <img key={index} src={src} alt={'Imagen ${index+1}'} style={{ width: "150px", height: "150px" }} />
            )

            )}

        </section>
    )
}
export default Gallery;