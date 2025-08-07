import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Smile, Frown, Angry, Zap, Coffee, BookOpen, Settings, Lock, Eye, EyeOff, Plus, ArrowLeft, X, Edit } from 'lucide-react';
import { EntryHistory } from '@/components/EntryHistory';

// --- Helper Functions & Constants ---

// SHA-256 Hasher for password security.
const hashPassword = async (password) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

const emotions = [
{ icon: Heart, label: "Loved", color: "text-red-500", bgColor: "bg-red-100" },
{ icon: Smile, label: "Happy", color: "text-blue-500", bgColor: "bg-blue-100" },
{ icon: Coffee, label: "Calm", color: "text-green-500", bgColor: "bg-green-100" },
{ icon: Zap, label: "Excited", color: "text-purple-500", bgColor: "bg-purple-100" },
{ icon: Frown, label: "Sad", color: "text-gray-500", bgColor: "bg-gray-100" },
{ icon: Angry, label: "Angry", color: "text-orange-600", bgColor: "bg-orange-100" },
];

// --- UI Components ---

const Spinner = () => (
    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
);

const Card = ({ children, className = '' }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className={`bg-white rounded-2xl shadow-lg p-6 sm:p-8 ${className}`}
    >
        {children}
    </motion.div>
);

const Button = ({ children, onClick, disabled = false, className = '' }) => (
    <motion.button
        onClick={onClick}
        disabled={disabled}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full flex items-center justify-center px-4 py-3 rounded-xl font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg bg-slate-800 text-white hover:bg-slate-700 focus:ring-slate-800 ${className}`}
    >
        {children}
    </motion.button>
);

const Textarea = (props) => (
    <textarea
        {...props}
        className="w-full p-4 text-slate-700 bg-slate-100 rounded-xl border-2 border-transparent focus:border-slate-400 focus:bg-white focus:ring-0 resize-none transition-all duration-200"
    />
);

const Badge = ({ children, onClick, isSelected }) => (
    <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition-all duration-200 border-2 ${
            isSelected
                ? 'bg-slate-800 text-white border-slate-800 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:shadow-sm'
        }`}
    >
        {children}
    </motion.button>
);


// --- Main Feature Components ---

const JournalEntryForm = ({ onSave, isSaving }) => {
    const [content, setContent] = useState("");
    const [selectedEmotion, setSelectedEmotion] = useState("");

    const handleSave = () => {
        if (content.trim()) {
            onSave({
                id: crypto.randomUUID(),
                content: content.trim(),
                emotion: selectedEmotion,
                date: new Date().toISOString(),
            });
            setContent("");
            setSelectedEmotion("");
        }
    };

    return (
        <Card className="max-w-2xl mx-auto w-full">
            <div className="space-y-6">
                <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-4">How are you feeling?</h3>
                    <div className="flex flex-wrap gap-3">
                        {emotions.map((emotion) => {
                            const Icon = emotion.icon;
                            return (
                                <Badge
                                    key={emotion.label}
                                    isSelected={selectedEmotion === emotion.label}
                                    onClick={() => setSelectedEmotion(prev => prev === emotion.label ? "" : emotion.label)}
                                >
                                    <Icon className={`w-5 h-5 ${selectedEmotion === emotion.label ? 'text-white' : emotion.color}`} />
                                    <span className="font-medium">{emotion.label}</span>
                                </Badge>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <label htmlFor="journal-content" className="text-lg font-bold text-slate-800 block mb-3">
                        Write about your day...
                    </label>
                    <Textarea
                        id="journal-content"
                        placeholder="Dear journal, today I felt..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={8}
                    />
                </div>

                <Button onClick={handleSave} disabled={!content.trim() || isSaving}>
                    {isSaving ? <Spinner /> : 'Save Entry'}
                </Button>
            </div>
        </Card>
    );
};


const Modal = ({ children, onClose }) => (
    <AnimatePresence>
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md relative"
            >
                <motion.button whileHover={{scale: 1.1}} whileTap={{scale: 0.9}} onClick={onClose} className="absolute top-3 right-3 text-slate-500 hover:text-slate-800 p-1 rounded-full"><X/></motion.button>
                {children}
            </motion.div>
        </motion.div>
    </AnimatePresence>
);


const ViewEntryModal = ({ entry, onClose, passwordHash, onUpdate }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editedContent, setEditedContent] = useState(entry.content);

    const handleUnlock = async () => {
        setIsLoading(true);
        setError('');
        const hashed = await hashPassword(password);
        if (hashed === passwordHash) {
            setIsUnlocked(true);
        } else {
            setError('Incorrect password. Please try again.');
        }
        setIsLoading(false);
    };

    const handleSaveChanges = () => {
        onUpdate({ ...entry, content: editedContent });
        setIsEditing(false);
    };

    const getEmotionIcon = (label) => {
        const emotion = emotions.find(e => e.label === label);
        return emotion ? <emotion.icon className={`w-8 h-8 ${emotion.color}`} /> : <BookOpen className="w-8 h-8 text-slate-400" />;
    };

    return (
        <Modal onClose={onClose}>
            {isUnlocked ? (
                <div className="space-y-4">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${entry.emotion ? emotions.find(e => e.label === entry.emotion)?.bgColor : 'bg-slate-100'}`}>
                                {getEmotionIcon(entry.emotion)}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h3>
                                {entry.emotion && <p className="text-lg font-medium text-slate-600">{entry.emotion}</p>}
                            </div>
                        </div>
                        {!isEditing && (
                            <motion.button whileTap={{scale: 0.9}} onClick={() => setIsEditing(true)} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
                                <Edit className="w-5 h-5 text-slate-600" />
                            </motion.button>
                        )}
                    </div>

                    {isEditing ? (
                        <div className="space-y-4">
                            <Textarea
                                value={editedContent}
                                onChange={(e) => setEditedContent(e.target.value)}
                                rows={10}
                            />
                            <Button onClick={handleSaveChanges}>Save Changes</Button>
                        </div>
                    ) : (
                        <div className="bg-slate-100 p-4 rounded-lg max-h-80 overflow-y-auto">
                        <p className="text-slate-700 whitespace-pre-wrap">{entry.content}</p>
                        </div>
                    )}
                </div>
            ) : (
                <div className="space-y-4 text-center">
                    <Lock className="w-12 h-12 mx-auto text-slate-400" />
                    <h3 className="text-xl font-bold text-slate-800">Enter Password</h3>
                    <p className="text-slate-500">This entry is locked. Please enter your password to view it.</p>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleUnlock()}
                        className="w-full text-center p-3 text-slate-700 bg-slate-100 rounded-xl border-2 border-transparent focus:border-slate-400 focus:bg-white focus:ring-0 transition-all duration-200"
                        placeholder="Your password"
                    />
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <Button onClick={handleUnlock} disabled={isLoading || !password}>
                        {isLoading ? <Spinner /> : 'Unlock'}
                    </Button>
                </div>
            )}
        </Modal>
    );
};

const PasswordSetupModal = ({ onSetPassword, onCancel, mode = 'create', onUpdatePassword, oldPasswordHash }) => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [oldPassword, setOldPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const handleCreate = async () => {
        if (password.length < 6) { setError('Password must be at least 6 characters long.'); return; }
        if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
        setError('');
        setIsLoading(true);
        const hashed = await hashPassword(password);
        onSetPassword(hashed);
        setIsLoading(false);
    };

    const handleUpdate = async () => {
        if (!oldPassword || !password) { setError('Please fill all fields.'); return; }
        if (password.length < 6) { setError('New password must be at least 6 characters long.'); return; }
        setError('');
        setIsLoading(true);
        const hashedOld = await hashPassword(oldPassword);
        if(hashedOld !== oldPasswordHash) {
            setError('Incorrect old password.');
            setIsLoading(false);
            return;
        }
        const hashedNew = await hashPassword(password);
        onUpdatePassword(hashedNew);
        setIsLoading(false);
    };

    const PasswordInput = ({value, onChange, placeholder}) => (
        <div className="relative">
            <input
                type={showPass ? 'text' : 'password'}
                value={value}
                onChange={onChange}
                className="w-full p-3 text-slate-700 bg-slate-100 rounded-xl border-2 border-transparent focus:border-slate-400 focus:bg-white focus:ring-0 transition-all duration-200"
                placeholder={placeholder}
            />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-500">
                {showPass ? <EyeOff/> : <Eye />}
            </button>
        </div>
    );

    return (
        <Modal onClose={onCancel}>
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-800 text-center">{mode === 'create' ? 'Create Your Journal Password' : 'Change Your Password'}</h3>
                <p className="text-slate-500 text-center">{mode === 'create' ? 'This will be used to protect your entries.' : 'Enter your old and new password below.'}</p>
                {mode === 'update' && <PasswordInput value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} placeholder="Old Password" />}
                <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} placeholder={mode === 'create' ? "New Password (min. 6 characters)" : "New Password"} />
                {mode === 'create' && <PasswordInput value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm Password" />}
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                <Button onClick={mode === 'create' ? handleCreate : handleUpdate} disabled={isLoading}>
                    {isLoading ? <Spinner /> : (mode === 'create' ? 'Set Password' : 'Update Password')}
                </Button>
            </div>
        </Modal>
    );
};


// --- App Component ---

export default function Journal() {
    // App state
    const [view, setView] = useState('new'); // 'new', 'list'
    const [entries, setEntries] = useState([]);
    const [passwordHash, setPasswordHash] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    
    // Modal state
    const [showPasswordSetup, setShowPasswordSetup] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [selectedEntry, setSelectedEntry] = useState(null);

    // Load data from localStorage on initial render
    useEffect(() => {
        try {
            const storedEntries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
            const storedHash = localStorage.getItem('journalPasswordHash');
            // FIX: Use .getTime() for numeric comparison to sort dates correctly.
            storedEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            setEntries(storedEntries);
            setPasswordHash(storedHash);
            if (!storedHash) {
                setShowPasswordSetup(true);
            }
        } catch (error) {
            console.error("Failed to load from local storage", error);
        }
        setIsLoading(false);
    }, []);

    const handleSetPassword = async (hashedPassword) => {
        setPasswordHash(hashedPassword);
        localStorage.setItem('journalPasswordHash', hashedPassword);
        setShowPasswordSetup(false);
    };

    const handleSaveEntry = (newEntry) => {
        setIsSaving(true);
        const updatedEntries = [newEntry, ...entries];
        // FIX: Use .getTime() for numeric comparison to sort dates correctly.
        updatedEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setEntries(updatedEntries);
        localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));
        setTimeout(() => {
            setIsSaving(false);
            setView('list'); // Switch to list view after saving
        }, 500); 
    };

    const handleUpdateEntry = (updatedEntry) => {
        const updatedEntries = entries.map(entry => 
            entry.id === updatedEntry.id ? updatedEntry : entry
        );
        setEntries(updatedEntries);
        localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));
        setSelectedEntry(null); // Close the modal after updating
    };
    
    const handleViewList = () => {
        if (passwordHash) {
            setView('list');
        } else {
            setShowPasswordSetup(true);
        }
    };

    if (isLoading) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-slate-50">
                <Spinner />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
            <header className="p-4 flex justify-center sticky top-4 z-10">
                <nav className="bg-white/70 backdrop-blur-lg shadow-md rounded-full p-2 flex items-center gap-2">
                    <button onClick={() => setView('new')} className={`px-4 py-2 rounded-full font-semibold transition-colors ${view === 'new' ? 'bg-slate-800 text-white' : 'hover:bg-slate-200'}`}>
                        <Plus className="w-5 h-5 inline-block sm:mr-2" /><span className="hidden sm:inline">New Entry</span>
                    </button>
                    <button onClick={handleViewList} className={`px-4 py-2 rounded-full font-semibold transition-colors ${view === 'list' ? 'bg-slate-800 text-white' : 'hover:bg-slate-200'}`}>
                        <BookOpen className="w-5 h-5 inline-block sm:mr-2" /><span className="hidden sm:inline">My Journal</span>
                    </button>
                    <button onClick={() => setShowSettings(true)} className="px-4 py-2 rounded-full font-semibold transition-colors hover:bg-slate-200">
                        <Settings className="w-5 h-5 inline-block sm:mr-2" /><span className="hidden sm:inline">Settings</span>
                    </button>
                </nav>
            </header>

            <main className="p-4 sm:p-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={view}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {view === 'new' && <JournalEntryForm onSave={handleSaveEntry} isSaving={isSaving} />}
                        {view === 'list' && <EntryHistory entries={entries} onSelectEntry={setSelectedEntry} onBack={() => setView('new')} />}
                    </motion.div>
                </AnimatePresence>
            </main>

            <AnimatePresence>
                {selectedEntry && (
                    <ViewEntryModal
                        entry={selectedEntry}
                        onClose={() => setSelectedEntry(null)}
                        passwordHash={passwordHash}
                        onUpdate={handleUpdateEntry}
                    />
                )}
                
                {(showSettings || showPasswordSetup) && (
                    <PasswordSetupModal
                        mode={showPasswordSetup && !passwordHash ? 'create' : 'update'}
                        onCancel={() => {
                            if(passwordHash) setShowPasswordSetup(false);
                            setShowSettings(false);
                        }}
                        onSetPassword={handleSetPassword}
                        onUpdatePassword={handleSetPassword}
                        oldPasswordHash={passwordHash}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
