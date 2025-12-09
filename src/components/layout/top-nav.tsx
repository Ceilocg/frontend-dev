import { MenuIcon } from "lucide-react"


interface TopNavProps {
    isSidebarOpen: boolean;
    setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}


const TopNav: React.FC <TopNavProps> = ({isSidebarOpen,setIsSidebarOpen }) => {
    return (
        <header className="p-4 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-3">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                className="flex items-center justify-center w-10 h-10 hover:bg-gray-200">
                    <MenuIcon size={24} />
                </button>

                <h1 className="text-xl font-bold"> Welcome, Admin</h1>
            </div>
        </header>

    );
}

export default TopNav;