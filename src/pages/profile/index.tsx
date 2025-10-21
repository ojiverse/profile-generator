import { useRouter } from 'next/router';
import ProfileCard from '@/components/ProfileCard';

const Profile: React.FC = () => {
    const router = useRouter();
    const { avatarUrl, username } = router.query;

    // Wait for router to be ready
    if (!router.isReady) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
                <p className="text-white text-xl">Loading...</p>
            </div>
        );
    }

    if (!avatarUrl || !username || typeof avatarUrl !== 'string' || typeof username !== 'string') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
                    <h1 className="text-2xl font-bold text-red-600 mb-4">Invalid User Data</h1>
                    <p className="text-gray-600 mb-6">Unable to load profile information</p>
                    <button
                        onClick={() => router.push('/')}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
                    >
                        Go Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-4">
            <h1 className="text-4xl font-bold text-white mb-8 text-center">Your Profile Card</h1>
            <ProfileCard avatarUrl={avatarUrl} username={username} />
            <button
                onClick={() => router.push('/')}
                className="mt-8 bg-white hover:bg-gray-100 text-indigo-600 font-semibold py-2 px-6 rounded-lg transition duration-200 shadow-lg"
            >
                Back to Home
            </button>
        </div>
    );
};

export default Profile;
