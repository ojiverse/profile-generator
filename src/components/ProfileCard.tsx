import React, { useRef } from 'react';
import { toPng } from 'html-to-image';

interface ProfileCardProps {
    avatarUrl: string;
    username: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ avatarUrl, username }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    const downloadImage = async () => {
        if (!cardRef.current) return;

        try {
            const dataUrl = await toPng(cardRef.current, { quality: 1.0 });
            const link = document.createElement('a');
            link.download = `${username}-discord-profile.png`;
            link.href = dataUrl;
            link.click();
        } catch (error) {
            console.error('Failed to download image:', error);
            alert('Failed to download image. Please try again.');
        }
    };

    return (
        <div className="flex flex-col items-center">
            <div
                ref={cardRef}
                className="w-96 h-56 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 relative overflow-hidden"
            >
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -ml-16 -mb-16"></div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl mb-4">
                        <img
                            src={avatarUrl}
                            alt={`${username}'s avatar`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <h3 className="text-2xl font-bold text-white text-center drop-shadow-lg">
                        {username}
                    </h3>
                    <p className="text-white text-opacity-90 text-sm mt-1">Discord User</p>
                </div>
            </div>

            <button
                onClick={downloadImage}
                className="mt-6 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
                Download as PNG
            </button>
        </div>
    );
};

export default ProfileCard;
