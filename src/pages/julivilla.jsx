const julivilla = () => {
    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}> 
            <h1>Julivilla</h1>
            <p>Julivilla es un lugar mágico lleno de aventuras y diversión. Aquí puedes explorar bosques encantados, descubrir tesoros escondidos y conocer a criaturas fantásticas. ¡Ven y únete a la diversión en Julivilla!</p>
            
            <div style={{ marginTop: '40px', display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                    <h2>Sobre Juliana</h2>
                    <p>
                        Aquí puedes agregar el texto sobre Juliana. Edita este párrafo con la información que desees mostrar.
                        Puedes escribir una descripción, historia o cualquier contenido relevante.
                    </p>
                </div>
                
                <div style={{ flex: 1 }}>
                    <img 
                        src="https://via.placeholder.com/400x300?text=Imagen+de+Juliana" 
                        alt="Juliana" 
                        style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                    />
                </div>
            </div>
        </div>
    )
}   

export default julivilla