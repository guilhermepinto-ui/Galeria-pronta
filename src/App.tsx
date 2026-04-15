import { useEffect, useState } from "react";
import { ImageCard } from "./ImageCard";

type Imagem = {
  src: string;
  legenda: string;
  likes: number;
  liked: boolean;
};

export default function App() {
  const [imagens, setImagens] = useState<Imagem[]>([]);
  const [url, setUrl] = useState("");
  const [legenda, setLegenda] = useState("");

  useEffect(() => {
    const dados = localStorage.getItem("imagens");
    if (dados) setImagens(JSON.parse(dados));
  }, []);

  useEffect(() => {
    localStorage.setItem("imagens", JSON.stringify(imagens));
  }, [imagens]);

  function adicionarImagem() {
    if (!url || !legenda) return;
    setImagens([
      ...imagens,
      { src: url, legenda, likes: 0, liked: false },
    ]);
    setUrl("");
    setLegenda("");
  }

  function removerImagem(index: number) {
    setImagens(imagens.filter((_, i) => i !== index));
  }

  function toggleLike(index: number) {
    setImagens((current) =>
      current.map((imagem, i) =>
        i === index
          ? {
              ...imagem,
              liked: !imagem.liked,
              likes: imagem.liked ? imagem.likes - 1 : imagem.likes + 1,
            }
          : imagem
      )
    );
  }

  return (
    <div className="app-shell">
      <header className="header-bar">
        <div>
          <h1>Galeria</h1>
          <p>Carregue suas imagens com estilo Instagram, curta e remova com animações suaves.</p>
        </div>
      </header>

      <section className="upload-panel">
        <div className="upload-card">
          <label htmlFor="image-url">URL da imagem</label>
          <input
            id="image-url"
            type="text"
            placeholder="Cole o link da imagem aqui"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <label htmlFor="caption">Legenda</label>
          <input
            id="caption"
            type="text"
            placeholder="Digite uma legenda inspiradora"
            value={legenda}
            onChange={(e) => setLegenda(e.target.value)}
          />

          <div className="upload-actions">
            <button onClick={adicionarImagem}>Adicionar à galeria</button>
          </div>
        </div>
      </section>

      {imagens.length === 0 ? (
        <div className="empty-state">Sua galeria está vazia. Adicione uma imagem usando URL.</div>
      ) : (
        <div className="gallery-grid">
          {imagens.map((img, index) => (
            <ImageCard
              key={index}
              src={img.src}
              legenda={img.legenda}
              likes={img.likes}
              liked={img.liked}
              onDelete={() => removerImagem(index)}
              onToggleLike={() => toggleLike(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
