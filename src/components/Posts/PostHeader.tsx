import React from "react";
import { MoreHorizontal } from "lucide-react";
import { Avatar } from "../ui/Avatar";

interface PostHeaderProps {
    authorName: string;
    timeAgo: string;
    showMenu: boolean;
}

export const PostHeader: React.FC<PostHeaderProps> = ({ authorName, timeAgo, showMenu }) => (
    <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
            <Avatar name={authorName} size="md" />
            <div>
                <h3 className="font-semibold text-gray-900">{authorName}</h3>
                <p className="text-sm text-gray-500">{timeAgo}</p>
            </div>
        </div>
        {showMenu && (
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <MoreHorizontal size={20} />
            </button>
        )}
    </div>
);