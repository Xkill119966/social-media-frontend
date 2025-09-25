interface PostContentProps {
  title?: string;
  content: string;
  image?: string | null;
}

export const PostContent: React.FC<PostContentProps> = ({
  title,
  content,
  image,
}) => (
  <div className="mb-4">
    {title && (
      <h2 className="text-lg font-semibold text-gray-900 mb-2">{title}</h2>
    )}
    <p className="text-gray-900 leading-relaxed">{content}</p>
    {image && (
      <div className="mt-4 rounded-lg overflow-hidden">
        <img
          src={`${
            import.meta.env.VITE_API_URL || "http://localhost:3000"
          }${image}`}
          alt="Post content"
          className="w-full h-auto object-cover"
          loading="lazy"
        />
      </div>
    )}
  </div>
);
