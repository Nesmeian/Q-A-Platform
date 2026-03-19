import Link from "next/link"

export const Navigation=()=>{
    return(
        <div className="w-full h-16 text-white flex items-center justify-center">   
            <nav className="flex space-x-4">
                <Link href="/" className="hover:text-gray-300">Home</Link>
                <Link href="/questions" className="hover:text-gray-300">Questions</Link>
                <Link href="/tags" className="hover:text-gray-300">Tags</Link>
                <Link href="/users" className="hover:text-gray-300">Users</Link>
            </nav>      
        </div>
    )
}