export const EmptyPostsState: React.FC = () => (
    <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
            No posts yet
        </h3>
        <p className="text-gray-600">
            Be the first to share something with the community!
        </p>
    </div>
);