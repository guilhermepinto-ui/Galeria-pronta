type Props = {
  src: string;
  legenda: string;
  likes: number;
  liked: boolean;
  onDelete: () => void;
  onToggleLike: () => void;
};

export function ImageCard({ src, legenda, likes, liked, onDelete, onToggleLike }: Props) {
  return (
    <div className="image-card">
      <div className="card-top">
        <button
          className="delete-btn"
          aria-label="Remover imagem"
          onClick={onDelete}
          title="Remover"
        >
          🗑️
        </button>
      </div>

      <img src={src} alt={legenda} />

      <div className="card-details">
        <p>{legenda}</p>
        <div className="card-footer">
          <button
            type="button"
            className={`like-btn${liked ? " liked" : ""}`}
            onClick={onToggleLike}
            aria-label="Curtir imagem"
          >
            <span className="heart">{liked ? "❤️" : "🤍"}</span>
            {likes}
          </button>
        </div>
      </div>
    </div>
  );
}
